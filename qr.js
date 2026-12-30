/* ==========================================================================
   Zero-dependency ISO/IEC 18004 QR Code Generator (Byte mode, EC Level M)
   Supports Versions 1–10 (up to 213 UTF-8 bytes).
   Exposes window.CAIRO_QR (and module.exports for Node verification).
   ========================================================================== */
(function (root) {
  "use strict";

  // ISO/IEC 18004 Table 9 & Annex E — Version 1..10, Error Correction Level M
  // [ecPerBlock, [[blockCount, dataCodewordsPerBlock], ...], alignmentCenters]
  const VERSION_SPECS = [
    null,
    [10, [[1, 16]], []],                         // V1  (21x21, 16 data bytes -> max 14 byte payload)
    [16, [[1, 28]], [6, 18]],                    // V2  (25x25, 28 data bytes -> max 26)
    [26, [[1, 44]], [6, 22]],                    // V3  (29x29, 44 data bytes -> max 42)
    [18, [[2, 32]], [6, 26]],                    // V4  (33x33, 64 data bytes -> max 62)
    [24, [[2, 43]], [6, 30]],                    // V5  (37x37, 86 data bytes -> max 84)
    [16, [[4, 27]], [6, 34]],                    // V6  (41x41, 108 data bytes -> max 106)
    [18, [[4, 31]], [6, 22, 38]],                // V7  (45x45, 124 data bytes -> max 122)
    [22, [[2, 38], [2, 39]], [6, 24, 42]],       // V8  (49x49, 154 data bytes -> max 152)
    [22, [[3, 36], [2, 37]], [6, 26, 46]],       // V9  (53x53, 182 data bytes -> max 180)
    [26, [[4, 43], [1, 44]], [6, 28, 50]]        // V10 (57x57, 216 data bytes -> max 213)
  ];

  // GF(256) exp/log tables with primitive polynomial 0x11D
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeEC(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const buf = new Uint8Array(data.length + ecLen);
    buf.set(data, 0);
    for (let i = 0; i < data.length; i++) {
      const coef = buf[i];
      if (coef !== 0) {
        for (let j = 1; j < gen.length; j++) {
          buf[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return buf.slice(data.length);
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str);
    }
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) {
        out.push(c);
      } else if (c < 0x800) {
        out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        const c2 = str.charCodeAt(++i);
        const cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        out.push(
          0xf0 | (cp >> 18),
          0x80 | ((cp >> 12) & 0x3f),
          0x80 | ((cp >> 6) & 0x3f),
          0x80 | (cp & 0x3f)
        );
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return new Uint8Array(out);
  }

  function totalDataCodewords(spec) {
    return spec[1].reduce((sum, [count, size]) => sum + count * size, 0);
  }

  function selectVersion(byteLen) {
    for (let v = 1; v < VERSION_SPECS.length; v++) {
      const countBits = v <= 9 ? 8 : 16;
      const totalBits = totalDataCodewords(VERSION_SPECS[v]) * 8;
      if (4 + countBits + byteLen * 8 <= totalBits) {
        return v;
      }
    }
    throw new Error("QR input exceeds maximum supported length (213 UTF-8 bytes for Version 10-M).");
  }

  function pushBits(arr, value, length) {
    for (let i = length - 1; i >= 0; i--) {
      arr.push((value >>> i) & 1);
    }
  }

  function buildCodewords(bytes, version) {
    const spec = VERSION_SPECS[version];
    const ecLen = spec[0];
    const groups = spec[1];
    const totalData = totalDataCodewords(spec);
    const totalDataBits = totalData * 8;
    const countBits = version <= 9 ? 8 : 16;

    const bits = [];
    // Byte mode indicator: 0100
    pushBits(bits, 0b0100, 4);
    pushBits(bits, bytes.length, countBits);
    for (let i = 0; i < bytes.length; i++) {
      pushBits(bits, bytes[i], 8);
    }

    // Terminator (up to 4 zero bits)
    const termLen = Math.min(4, totalDataBits - bits.length);
    for (let i = 0; i < termLen; i++) bits.push(0);

    // Pad to byte boundary
    while (bits.length % 8 !== 0) bits.push(0);

    const data = new Uint8Array(totalData);
    for (let i = 0; i < bits.length / 8; i++) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
      data[i] = b;
    }

    // Alternating pad bytes 0xEC, 0x11
    let idx = bits.length / 8;
    let toggle = 0;
    while (idx < totalData) {
      data[idx++] = toggle === 0 ? 0xec : 0x11;
      toggle ^= 1;
    }

    // Split into blocks and compute Reed-Solomon EC codewords
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (const [count, blockLen] of groups) {
      for (let i = 0; i < count; i++) {
        const block = data.slice(offset, offset + blockLen);
        offset += blockLen;
        dataBlocks.push(block);
        ecBlocks.push(rsComputeEC(block, ecLen));
      }
    }

    // Interleave data codewords, then EC codewords
    const out = [];
    const maxDataLen = Math.max(...dataBlocks.map(b => b.length));
    for (let i = 0; i < maxDataLen; i++) {
      for (const block of dataBlocks) {
        if (i < block.length) out.push(block[i]);
      }
    }
    for (let i = 0; i < ecLen; i++) {
      for (const block of ecBlocks) {
        out.push(block[i]);
      }
    }
    return new Uint8Array(out);
  }

  function bchFormatInfo(ecBits, mask) {
    const data = (ecBits << 3) | mask;
    let rem = data << 10;
    const gen = 0x537;
    for (let i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) {
        rem ^= gen << (i - 10);
      }
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function bchVersionInfo(version) {
    let rem = version << 12;
    const gen = 0x1f25;
    for (let i = 17; i >= 12; i--) {
      if ((rem >>> i) & 1) {
        rem ^= gen << (i - 12);
      }
    }
    return (version << 12) | rem;
  }

  function makeMatrix(size, fill) {
    return Array.from({ length: size }, () => new Array(size).fill(fill));
  }

  function placeFinder(modules, isFunc, top, left) {
    const size = modules.length;
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = top + dr;
        const c = left + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        let dark = false;
        if (inOuter) {
          const border = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const center = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          dark = border || center;
        }
        modules[r][c] = dark ? 1 : 0;
        isFunc[r][c] = true;
      }
    }
  }

  function placeAlignment(modules, isFunc, centerR, centerC) {
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const dist = Math.max(Math.abs(dr), Math.abs(dc));
        modules[centerR + dr][centerC + dc] = dist === 1 ? 0 : 1;
        isFunc[centerR + dr][centerC + dc] = true;
      }
    }
  }

  function writeFormatBits(modules, mask) {
    const size = modules.length;
    // Error correction level M indicator bits = 00
    const bits = bchFormatInfo(0b00, mask);

    // Copy 1: around top-left finder (bit 14 MSB at (8,0) -> bit 0 LSB at (0,8))
    for (let i = 0; i <= 5; i++) modules[8][i] = (bits >>> (14 - i)) & 1;
    modules[8][7] = (bits >>> 8) & 1;
    modules[8][8] = (bits >>> 7) & 1;
    modules[7][8] = (bits >>> 6) & 1;
    for (let i = 0; i <= 5; i++) modules[5 - i][8] = (bits >>> (5 - i)) & 1;

    // Copy 2: bottom-left vertical (bits 14..8) & top-right horizontal (bits 7..0)
    for (let i = 0; i < 7; i++) modules[size - 1 - i][8] = (bits >>> (14 - i)) & 1;
    for (let i = 0; i < 8; i++) modules[8][size - 8 + i] = (bits >>> (7 - i)) & 1;

    // Dark module (always dark)
    modules[size - 8][8] = 1;
  }

  function writeVersionBits(modules, isFunc, version) {
    if (version < 7) return;
    const size = modules.length;
    const bits = bchVersionInfo(version);
    for (let i = 0; i < 18; i++) {
      const bit = (bits >>> i) & 1;
      const a = Math.floor(i / 3);
      const b = (i % 3) + size - 11;
      modules[a][b] = bit;
      isFunc[a][b] = true;
      modules[b][a] = bit;
      isFunc[b][a] = true;
    }
  }

  function maskBit(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function penaltyScore(modules) {
    const size = modules.length;
    let score = 0;

    // Rule 1: runs of 5+ same-color modules in rows & columns
    for (let r = 0; r < size; r++) {
      let runColor = modules[r][0];
      let runLen = 1;
      for (let c = 1; c < size; c++) {
        if (modules[r][c] === runColor) {
          runLen++;
        } else {
          if (runLen >= 5) score += 3 + (runLen - 5);
          runColor = modules[r][c];
          runLen = 1;
        }
      }
      if (runLen >= 5) score += 3 + (runLen - 5);
    }
    for (let c = 0; c < size; c++) {
      let runColor = modules[0][c];
      let runLen = 1;
      for (let r = 1; r < size; r++) {
        if (modules[r][c] === runColor) {
          runLen++;
        } else {
          if (runLen >= 5) score += 3 + (runLen - 5);
          runColor = modules[r][c];
          runLen = 1;
        }
      }
      if (runLen >= 5) score += 3 + (runLen - 5);
    }

    // Rule 2: 2x2 blocks of same color
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = modules[r][c];
        if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
          score += 3;
        }
      }
    }

    // Rule 3: finder-like pattern 1011101 with 4 light modules on either side
    const checkPattern = (line) => {
      let hits = 0;
      for (let i = 0; i <= line.length - 11; i++) {
        const p1 =
          line[i] === 1 && line[i + 1] === 0 && line[i + 2] === 1 &&
          line[i + 3] === 1 && line[i + 4] === 1 && line[i + 5] === 0 &&
          line[i + 6] === 1 && line[i + 7] === 0 && line[i + 8] === 0 &&
          line[i + 9] === 0 && line[i + 10] === 0;
        const p2 =
          line[i] === 0 && line[i + 1] === 0 && line[i + 2] === 0 &&
          line[i + 3] === 0 && line[i + 4] === 1 && line[i + 5] === 0 &&
          line[i + 6] === 1 && line[i + 7] === 1 && line[i + 8] === 1 &&
          line[i + 9] === 0 && line[i + 10] === 1;
        if (p1 || p2) hits++;
      }
      return hits * 40;
    };

    for (let r = 0; r < size; r++) score += checkPattern(modules[r]);
    for (let c = 0; c < size; c++) {
      const col = new Array(size);
      for (let r = 0; r < size; r++) col[r] = modules[r][c];
      score += checkPattern(col);
    }

    // Rule 4: balance of dark modules
    let darkCount = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (modules[r][c]) darkCount++;
      }
    }
    const total = size * size;
    const k = Math.floor(Math.abs(darkCount * 20 - total * 10) / total);
    score += k * 10;

    return score;
  }

  function encode(text) {
    const bytes = utf8Bytes(String(text));
    const version = selectVersion(bytes.length);
    const size = 17 + version * 4;
    const codewords = buildCodewords(bytes, version);
    const alignCenters = VERSION_SPECS[version][2];

    const base = makeMatrix(size, 0);
    const isFunc = makeMatrix(size, false);

    // Finder patterns + separators
    placeFinder(base, isFunc, 0, 0);
    placeFinder(base, isFunc, 0, size - 7);
    placeFinder(base, isFunc, size - 7, 0);

    // Alignment patterns (placed before timing so middle patterns on row/col 6 are not skipped)
    for (const r of alignCenters) {
      for (const c of alignCenters) {
        if (isFunc[r][c]) continue;
        placeAlignment(base, isFunc, r, c);
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      const val = i % 2 === 0 ? 1 : 0;
      if (!isFunc[6][i]) {
        base[6][i] = val;
        isFunc[6][i] = true;
      }
      if (!isFunc[i][6]) {
        base[i][6] = val;
        isFunc[i][6] = true;
      }
    }

    // Reserve format info areas & dark module
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        isFunc[8][i] = true;
        isFunc[i][8] = true;
      }
    }
    for (let i = 0; i < 8; i++) {
      isFunc[size - 1 - i][8] = true;
      isFunc[8][size - 1 - i] = true;
    }
    base[size - 8][8] = 1;
    isFunc[size - 8][8] = true;

    // Version info (V7–V10)
    writeVersionBits(base, isFunc, version);

    // Place data + EC bits in zig-zag order from bottom-right
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let upward = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < size; i++) {
        const r = upward ? size - 1 - i : i;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!isFunc[r][c]) {
            let bit = 0;
            if (bitIdx < totalBits) {
              bit = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            base[r][c] = bit;
          }
        }
      }
      upward = !upward;
    }

    // Pick lowest-penalty mask pattern
    let bestMask = 0;
    let bestScore = Infinity;
    let bestMatrix = null;
    for (let mask = 0; mask < 8; mask++) {
      const m = base.map((row) => row.slice());
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!isFunc[r][c] && maskBit(mask, r, c)) {
            m[r][c] ^= 1;
          }
        }
      }
      writeFormatBits(m, mask);
      const s = penaltyScore(m);
      if (s < bestScore) {
        bestScore = s;
        bestMask = mask;
        bestMatrix = m;
      }
    }

    return {
      version,
      size,
      mask: bestMask,
      modules: bestMatrix
    };
  }

  function escapeAttr(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function toSvg(text, opts) {
    const o = opts || {};
    const fg = o.fg || "#111315";
    const bg = o.bg || "#FFFFFF";
    const quiet = typeof o.quiet === "number" ? o.quiet : 4;
    const label = o.label || `QR code for ${text}`;
    const qr = encode(text);
    const dim = qr.size + quiet * 2;

    const parts = [];
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          parts.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
        }
      }
    }

    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" ` +
      `role="img" aria-label="${escapeAttr(label)}" shape-rendering="crispEdges">` +
      `<rect width="${dim}" height="${dim}" fill="${escapeAttr(bg)}"/>` +
      `<path d="${parts.join("")}" fill="${escapeAttr(fg)}"/>` +
      `</svg>`
    );
  }

  function toDataUrl(text, pixelSize) {
    const qr = encode(text);
    const quiet = 4;
    const modulesTotal = qr.size + quiet * 2;
    const target = typeof pixelSize === "number" && pixelSize > 0 ? pixelSize : 1024;
    const scale = Math.max(1, Math.floor(target / modulesTotal));
    const dim = modulesTotal * scale;

    const canvas = document.createElement("canvas");
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, dim, dim);
    ctx.fillStyle = "#111315";
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
    return canvas.toDataURL("image/png");
  }

  const api = { encode, toSvg, toDataUrl };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.CAIRO_QR = api;
  }
})(typeof window !== "undefined" ? window : null);
