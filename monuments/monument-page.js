/* ==========================================================================
   Islamic Architecture in Cairo — Shared Bilingual Monument Guide Engine
   Powers monuments/*.html pages for Chapters IV–IX of Behrens-Abouseif (1989).
   ========================================================================== */

(function () {
  const CHAPTER_DATA = window.MONUMENT_CHAPTER;
  if (!CHAPTER_DATA) return;

  const CHAPTERS = [
    {
      id: "early-islamic",
      href: "early-islamic.html",
      color: "#B4532A",
      count: 3,
      available: true,
      en: { num: "Ch. IV", title: "Early Islamic" },
      ar: { num: "الفصل 4", title: "صدر الإسلام" }
    },
    {
      id: "fatimid",
      href: "fatimid.html",
      color: "#245A85",
      count: 8,
      available: false,
      en: { num: "Ch. V", title: "Fatimid" },
      ar: { num: "الفصل 5", title: "الفاطميون" }
    },
    {
      id: "ayyubid",
      href: "ayyubid.html",
      color: "#2F7A57",
      count: 5,
      available: false,
      en: { num: "Ch. VI", title: "Ayyubid" },
      ar: { num: "الفصل 6", title: "الأيوبيون" }
    },
    {
      id: "bahri-mamluk",
      href: "bahri-mamluk.html",
      color: "#9E2F2F",
      count: 17,
      available: false,
      en: { num: "Ch. VII", title: "Bahri Mamluk" },
      ar: { num: "الفصل 7", title: "المماليك البحرية" }
    },
    {
      id: "circassian-mamluk",
      href: "circassian-mamluk.html",
      color: "#734270",
      count: 15,
      available: false,
      en: { num: "Ch. VIII", title: "Circassian Mamluk" },
      ar: { num: "الفصل 8", title: "المماليك الجراكسة" }
    },
    {
      id: "ottoman",
      href: "ottoman.html",
      color: "#365F73",
      count: 12,
      available: false,
      en: { num: "Ch. IX", title: "Ottoman" },
      ar: { num: "الفصل 9", title: "العثمانيون" }
    }
  ];

  const UI = {
    en: {
      brandName: "Cairo",
      brandSpan: "632–1805",
      navTimeline: "Timeline",
      navPlates: "Plates",
      navMonuments: "Monuments",
      searchPlaceholder: "Search monument, index [319], feature…",
      searchAria: "Search monuments in this chapter",
      clearSearchAria: "Clear search",
      langSwitchLabel: "العربية",
      langSwitchAria: "Switch language to Arabic",
      soon: "Soon",
      soonTip: "Planned chapter",
      allTypes: "All Types",
      typeAria: "Filter by building type",
      reset: "Reset",
      showing: (n, total) => `Showing <strong>${n}</strong> of ${total} monuments`,
      specPatron: "Patron / Builder",
      specDistrict: "District",
      specType: "Typology",
      specMaterials: "Materials",
      featuresHeading: "Key Architectural Features",
      creditPrefix: "Photo:",
      drawingHeading: "Architectural Drawing",
      drawingSourcePrefix: "Survey source:",
      inspectBtn: "Inspect photo →",
      inspectDrawingBtn: "Inspect drawing →",
      photoTab: "Photo",
      drawingTab: "Drawing",
      emptyTitle: "No matching monuments",
      emptyDesc: "Try clearing your search or selecting All Types.",
      emptyReset: "Show all monuments",
      modalPrev: "← Previous",
      modalNext: "Next →",
      modalCloseAria: "Close detail view",
      modalPos: (i, n) => `${i} of ${n}`,
      sourcePrefix: "Primary Source: Behrens-Abouseif, <em>Islamic Architecture in Cairo</em> (1989),",
      imageRefPrefix: "Image reference:",
      backTimeline: "← Back to Timeline",
      nextChapterLabel: (title) => `Next: ${title} →`,
      prevChapterLabel: (title) => `← Previous: ${title}`,
      comingSoonNote: (title) => `${title} (coming soon)`,
      topBtnAria: "Back to top",
      indexPrefix: "Index",
      footerHtml:
        '<strong>Primary Source:</strong> Behrens-Abouseif, Doris. <em>Islamic Architecture in Cairo: An Introduction</em>. Studies in Islamic Art and Architecture, Supplements to <em>Muqarnas</em>, Vol. 3. Leiden &amp; New York: E.J. Brill, 1989 (ISBN 90-04-08677-3); Cairo: The American University in Cairo Press, 1989 (ISBN 977-424-203-3). Survey numbers in <code>[ ]</code> refer to the Index of Islamic Monuments in Cairo.<br />' +
        '<strong>Credits:</strong> Verified photographs from Wikimedia Commons; real-scale vector traces and monochrome-restored architectural plates from public-domain historical surveys (Britannica 1883, Pococke 1743, Banister Fletcher).'
    },
    ar: {
      brandName: "القاهرة",
      brandSpan: "\u2066632–1805\u2069",
      navTimeline: "الخط الزمني",
      navPlates: "اللوحات",
      navMonuments: "الآثار",
      searchPlaceholder: "ابحث بالأثر أو رقم المسح [319] أو العنصر…",
      searchAria: "ابحث في آثار هذا الفصل",
      clearSearchAria: "مسح البحث",
      langSwitchLabel: "EN",
      langSwitchAria: "Switch language to English",
      soon: "قريبًا",
      soonTip: "فصل مخطط إضافته",
      allTypes: "كل الأنواع",
      typeAria: "تصفية حسب نوع المبنى",
      reset: "إعادة ضبط",
      showing: (n, total) => `عرض <strong>${n}</strong> من ${total} آثار`,
      specPatron: "المؤسس / البنّاء",
      specDistrict: "الموقع / الحي",
      specType: "النمط المعماري",
      specMaterials: "مواد البناء",
      featuresHeading: "أبرز الخصائص المعمارية",
      creditPrefix: "الصورة:",
      drawingHeading: "مخطط معماري",
      drawingSourcePrefix: "مصدر الرفع:",
      inspectBtn: "عرض الصورة ←",
      inspectDrawingBtn: "عرض المخطط ←",
      photoTab: "الصورة",
      drawingTab: "المخطط",
      emptyTitle: "لا توجد آثار مطابقة",
      emptyDesc: "جرّب مسح البحث أو اختيار «كل الأنواع».",
      emptyReset: "عرض جميع الآثار",
      modalPrev: "السابق →",
      modalNext: "← التالي",
      modalCloseAria: "إغلاق نافذة التفاصيل",
      modalPos: (i, n) => `${i} من ${n}`,
      sourcePrefix: "المصدر الأساسي: بهرنس-أبو سيف، <em>العمارة الإسلامية في القاهرة</em> (1989)،",
      imageRefPrefix: "مرجع الصورة:",
      backTimeline: "العودة إلى الخط الزمني ←",
      nextChapterLabel: (title) => `التالي: ${title} ←`,
      prevChapterLabel: (title) => `السابق: ${title} →`,
      comingSoonNote: (title) => `${title} (قريبًا)`,
      topBtnAria: "العودة إلى الأعلى",
      indexPrefix: "رقم المسح",
      footerHtml:
        '<strong>المصدر الأساسي:</strong> بهرنس-أبو سيف، دوريس. <em>العمارة الإسلامية في القاهرة: مقدمة</em> (<em>Islamic Architecture in Cairo: An Introduction</em>). دراسات في الفن والعمارة الإسلامية، ملاحق مجلة <em>مقرنصات</em>، المجلد 3. لايدن ونيويورك: بريل، 1989 (ISBN 90-04-08677-3)؛ القاهرة: دار نشر الجامعة الأمريكية بالقاهرة، 1989 (ISBN 977-424-203-3). الأرقام داخل <code>[ ]</code> تشير إلى فهرس الآثار الإسلامية في القاهرة (هيئة المساحة).<br />' +
        '<strong>الحقوق:</strong> صور فوتوغرافية موثّقة من ويكيميديا كومنز؛ وتتبّعات متجهة حقيقية بمقياس الرسم ولوحات معمارية مرمّمة بالأبيض والأسود عن المسوح التاريخية العامة (بريتانيكا 1883، بوكوك 1743، وبانيستر فليتشر).'
    }
  };

  function detectInitialLang() {
    try {
      const q = new URLSearchParams(window.location.search).get("lang");
      if (q === "ar" || q === "en") return q;
      const saved = localStorage.getItem("cairo_lang_v1");
      if (saved === "ar" || saved === "en") return saved;
    } catch (e) {}
    return "en";
  }

  const state = {
    lang: detectInitialLang(),
    type: "all",
    query: "",
    modalIndex: null,
    modalMode: "photo"
  };

  function t() {
    return UI[state.lang] || UI.en;
  }

  function loc(obj) {
    if (!obj) return "";
    return obj[state.lang] || obj.en;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeText(s) {
    return String(s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[ʿʾ’‘`[\]]/g, "")
      .toLowerCase();
  }

  function getFiltered() {
    const q = normalizeText(state.query.trim());
    return CHAPTER_DATA.monuments.filter(m => {
      if (state.type !== "all" && m.typeId !== state.type) return false;
      if (q) {
        const pageText = typeof m.pageRef === "object" ? `${m.pageRef.en} ${m.pageRef.ar}` : m.pageRef;
        const drawingParts = m.drawing ? [
          m.drawing.type.en, m.drawing.type.ar,
          m.drawing.title.en, m.drawing.title.ar,
          m.drawing.caption.en, m.drawing.caption.ar,
          m.drawing.legend.map(item => `${item.en} ${item.ar}`).join(" ")
        ] : [];
        const parts = [
          m.index,
          m.date,
          pageText,
          m.en.title, m.en.subtitle || "", m.en.summary,
          m.en.patron, m.en.district, m.en.typology, m.en.materials,
          m.en.features.map(f => `${f.title} ${f.text}`).join(" "),
          m.ar.title, m.ar.subtitle || "", m.ar.summary,
          m.ar.patron, m.ar.district, m.ar.typology, m.ar.materials,
          m.ar.features.map(f => `${f.title} ${f.text}`).join(" "),
          ...drawingParts
        ];
        if (!normalizeText(parts.join(" ")).includes(q)) return false;
      }
      return true;
    });
  }

  function renderChapters() {
    const strip = document.getElementById("chapter-strip");
    const ui = t();
    strip.innerHTML = CHAPTERS.map(ch => {
      const chLoc = ch[state.lang] || ch.en;
      const isActive = ch.id === CHAPTER_DATA.id;
      const meta = ch.available ? `${ch.count}` : ui.soon;
      const inner = `
        <span class="chapter-tab-top">
          <span class="chapter-tab-num">${escapeHtml(chLoc.num)}</span>
          <span class="chapter-tab-meta">${escapeHtml(meta)}</span>
        </span>
        <span class="chapter-tab-title">${escapeHtml(chLoc.title)}</span>`;

      if (isActive) {
        return `<span class="chapter-tab active" style="--tab-color:${ch.color};" aria-current="page">${inner}</span>`;
      }
      if (ch.available) {
        return `<a class="chapter-tab" href="${ch.href}" style="--tab-color:${ch.color};">${inner}</a>`;
      }
      return `<span class="chapter-tab upcoming" style="--tab-color:${ch.color};" title="${escapeHtml(ui.soonTip)}" aria-disabled="true">${inner}</span>`;
    }).join("");
  }

  function renderTypeSelect() {
    const select = document.getElementById("type-select");
    const ui = t();
    const opts = [
      `<option value="all">${escapeHtml(ui.allTypes)}</option>`,
      ...CHAPTER_DATA.types.map(tp =>
        `<option value="${escapeHtml(tp.id)}">${escapeHtml(loc(tp.label))}</option>`
      )
    ];
    select.innerHTML = opts.join("");
    select.value = state.type;
    select.setAttribute("aria-label", ui.typeAria);
  }

  function renderPager() {
    const pager = document.getElementById("chapter-pager");
    const ui = t();
    const idx = CHAPTERS.findIndex(c => c.id === CHAPTER_DATA.id);
    const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
    const next = idx >= 0 && idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;

    let leftHtml = `<a class="nav-btn" href="../index.html" style="text-decoration:none;">${escapeHtml(ui.backTimeline)}</a>`;
    if (prev && prev.available) {
      const pLoc = prev[state.lang] || prev.en;
      leftHtml = `<a class="nav-btn" href="${prev.href}" style="text-decoration:none;">${escapeHtml(ui.prevChapterLabel(pLoc.title))}</a>`;
    }

    let rightHtml = "";
    if (next) {
      const nLoc = next[state.lang] || next.en;
      if (next.available) {
        rightHtml = `<a class="nav-btn" href="${next.href}" style="text-decoration:none;">${escapeHtml(ui.nextChapterLabel(nLoc.title))}</a>`;
      } else {
        rightHtml = `<span style="font-size:0.78rem;color:var(--ink-muted);font-weight:500;">${escapeHtml(ui.comingSoonNote(`${nLoc.num} — ${nLoc.title}`))}</span>`;
      }
    }

    pager.innerHTML = leftHtml + rightHtml;
  }

  function applyLanguage() {
    const ui = t();
    const isAr = state.lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.title = loc(CHAPTER_DATA.pageTitle);

    document.getElementById("brand-name").textContent = ui.brandName;
    document.getElementById("brand-span").textContent = ui.brandSpan;
    document.getElementById("nav-timeline").textContent = ui.navTimeline;
    document.getElementById("nav-plates").textContent = ui.navPlates;
    document.getElementById("nav-monuments").textContent = ui.navMonuments;

    const searchEl = document.getElementById("search-input");
    searchEl.placeholder = ui.searchPlaceholder;
    searchEl.setAttribute("aria-label", ui.searchAria);
    document.getElementById("search-clear").setAttribute("aria-label", ui.clearSearchAria);

    const langBtn = document.getElementById("lang-toggle");
    langBtn.textContent = ui.langSwitchLabel;
    langBtn.setAttribute("aria-label", ui.langSwitchAria);

    document.getElementById("hero-eyebrow").textContent = loc(CHAPTER_DATA.eyebrow);
    document.getElementById("hero-title").textContent = loc(CHAPTER_DATA.title);
    document.getElementById("hero-subtitle").innerHTML = loc(CHAPTER_DATA.subtitleHtml);

    document.getElementById("reset-btn").textContent = ui.reset;
    document.getElementById("empty-title").textContent = ui.emptyTitle;
    document.getElementById("empty-desc").textContent = ui.emptyDesc;
    document.getElementById("empty-reset").textContent = ui.emptyReset;

    document.getElementById("modal-close").setAttribute("aria-label", ui.modalCloseAria);
    document.getElementById("modal-prev").textContent = ui.modalPrev;
    document.getElementById("modal-next").textContent = ui.modalNext;
    document.getElementById("top-btn").setAttribute("aria-label", ui.topBtnAria);
    document.getElementById("footer-content").innerHTML = ui.footerHtml;

    renderChapters();
    renderTypeSelect();
    renderPager();
  }

  function renderMonuments(list) {
    const container = document.getElementById("monument-list");
    const ui = t();

    container.innerHTML = list.map((m, idx) => {
      const d = m[state.lang] || m.en;
      const dateStr = typeof m.date === "object" ? loc(m.date) : m.date;
      const pageStr = typeof m.pageRef === "object" ? loc(m.pageRef) : m.pageRef;
      const delay = Math.min(idx * 35, 220);

      const drawingHtml = m.drawing ? `
          <div class="monument-drawing">
            <button type="button" class="drawing-frame" data-open-id="${escapeHtml(m.id)}" data-open-mode="drawing" aria-label="${escapeHtml(ui.inspectDrawingBtn)} — ${escapeHtml(loc(m.drawing.title))}">
              <img src="${m.drawing.src}" alt="${escapeHtml(loc(m.drawing.title))}" loading="lazy" />
            </button>
            <div class="drawing-info">
              <div class="drawing-eyebrow">${escapeHtml(loc(m.drawing.type) || ui.drawingHeading)}</div>
              <h3 class="drawing-title">${escapeHtml(loc(m.drawing.title))}</h3>
              <p class="drawing-caption">${escapeHtml(loc(m.drawing.caption))}</p>
              <ol class="drawing-legend">
                ${m.drawing.legend.map(item => `
                  <li>
                    <span class="legend-num ${item.accent ? "is-accent" : ""}" aria-hidden="true">${escapeHtml(item.n)}</span>
                    <span>${escapeHtml(loc(item))}</span>
                  </li>`).join("")}
              </ol>
              <a class="drawing-credit" href="${m.drawing.creditUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.drawingSourcePrefix)} ${escapeHtml(loc(m.drawing.credit))} &nearr;</a>
            </div>
          </div>` : "";

      return `
        <article class="monument-card" id="monument-${escapeHtml(m.id)}" style="--era-color:${m.eraColor};animation-delay:${delay}ms;">
          <div class="monument-top">
            <div class="monument-header">
              <div class="monument-index-row">
                <span class="monument-index" title="${escapeHtml(ui.indexPrefix)} ${escapeHtml(m.index)}">[${escapeHtml(m.index)}]</span>
                <span class="monument-date">${escapeHtml(dateStr)}</span>
                <span class="monument-page-ref">${escapeHtml(pageStr)}</span>
              </div>
              <h2 class="monument-title">${escapeHtml(d.title)}</h2>
              ${d.subtitle ? `<p class="monument-subtitle">${escapeHtml(d.subtitle)}</p>` : ""}
              <p class="monument-summary">${escapeHtml(d.summary)}</p>
            </div>
            <button type="button" class="monument-media" data-open-id="${escapeHtml(m.id)}" data-open-mode="photo" aria-label="${escapeHtml(ui.inspectBtn)} — ${escapeHtml(d.title)}">
              <img src="${m.photo.src}" alt="${escapeHtml(d.title)}" loading="lazy" referrerpolicy="no-referrer" />
            </button>
          </div>

          <div class="monument-specs">
            <div class="spec-cell">
              <div class="spec-label">${escapeHtml(ui.specPatron)}</div>
              <div class="spec-value">${escapeHtml(d.patron)}</div>
            </div>
            <div class="spec-cell">
              <div class="spec-label">${escapeHtml(ui.specDistrict)}</div>
              <div class="spec-value">${escapeHtml(d.district)}</div>
            </div>
            <div class="spec-cell">
              <div class="spec-label">${escapeHtml(ui.specType)}</div>
              <div class="spec-value">${escapeHtml(d.typology)}</div>
            </div>
            <div class="spec-cell">
              <div class="spec-label">${escapeHtml(ui.specMaterials)}</div>
              <div class="spec-value">${escapeHtml(d.materials)}</div>
            </div>
          </div>

          ${drawingHtml}

          <div class="monument-features">
            <div class="monument-features-heading">${escapeHtml(ui.featuresHeading)}</div>
            <div class="feature-grid">
              ${d.features.map(f => `
                <div class="feature-item">
                  <h3 class="feature-title">${escapeHtml(f.title)}</h3>
                  <p class="feature-text">${escapeHtml(f.text)}</p>
                </div>`).join("")}
            </div>
          </div>

          <div class="monument-foot">
            <a class="monument-credit" href="${m.photo.creditUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.creditPrefix)} ${escapeHtml(loc(m.photo.credit))} &nearr;</a>
            <div class="monument-foot-actions">
              ${m.drawing ? `<button type="button" class="monument-inspect-btn is-secondary" data-open-id="${escapeHtml(m.id)}" data-open-mode="drawing">${escapeHtml(ui.inspectDrawingBtn)}</button>` : ""}
              <button type="button" class="monument-inspect-btn" data-open-id="${escapeHtml(m.id)}" data-open-mode="photo">${escapeHtml(ui.inspectBtn)}</button>
            </div>
          </div>
        </article>`;
    }).join("");

    container.querySelectorAll("[data-open-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-open-id");
        const mode = btn.getAttribute("data-open-mode") || "photo";
        const mIdx = CHAPTER_DATA.monuments.findIndex(item => item.id === targetId);
        if (mIdx >= 0) openModal(mIdx, mode);
      });
    });
  }

  function hasActiveFilters() {
    return state.type !== "all" || state.query.trim().length > 0;
  }

  function render() {
    const ui = t();
    const list = getFiltered();
    const total = CHAPTER_DATA.monuments.length;
    const listEl = document.getElementById("monument-list");
    const emptyEl = document.getElementById("empty-state");

    document.getElementById("results-count").innerHTML = ui.showing(list.length, total);

    const notes = [];
    if (state.type !== "all") {
      const tp = CHAPTER_DATA.types.find(item => item.id === state.type);
      if (tp) notes.push(loc(tp.label));
    }
    if (state.query.trim()) notes.push(`“${state.query.trim()}”`);
    document.getElementById("active-filter-note").textContent = notes.length ? ` · ${notes.join(" · ")}` : "";

    document.getElementById("reset-btn").classList.toggle("hidden", !hasActiveFilters());
    document.getElementById("search-clear").classList.toggle("visible", state.query.length > 0);
    document.getElementById("type-select").value = state.type;

    if (list.length === 0) {
      listEl.classList.add("hidden");
      emptyEl.classList.remove("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    listEl.classList.remove("hidden");
    renderMonuments(list);
  }

  function openModal(index, mode) {
    const m = CHAPTER_DATA.monuments[index];
    if (!m) return;
    state.modalIndex = index;
    const hasDrawing = Boolean(m.drawing);
    const activeMode = (mode === "drawing" && hasDrawing) ? "drawing" : "photo";
    state.modalMode = activeMode;

    const ui = t();
    const d = m[state.lang] || m.en;
    const dateStr = typeof m.date === "object" ? loc(m.date) : m.date;
    const pageStr = typeof m.pageRef === "object" ? loc(m.pageRef) : m.pageRef;

    document.getElementById("modal").style.setProperty("--era-color", m.eraColor);

    const mediaEl = document.querySelector(".modal-media");
    const imgEl = document.getElementById("modal-img");
    mediaEl.classList.toggle("is-drawing", activeMode === "drawing");

    if (activeMode === "drawing") {
      imgEl.src = m.drawing.src;
      imgEl.alt = loc(m.drawing.title);
      document.getElementById("modal-caption").textContent = loc(m.drawing.caption);
      document.getElementById("modal-source").innerHTML =
        `${ui.sourcePrefix} ${escapeHtml(pageStr)} — “[${escapeHtml(m.index)}] ${escapeHtml(m.en.title)}”<br />` +
        `${escapeHtml(ui.drawingSourcePrefix)} <a href="${m.drawing.creditUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(loc(m.drawing.credit))}</a>`;
    } else {
      imgEl.src = m.photo.src;
      imgEl.alt = d.title;
      document.getElementById("modal-caption").textContent = loc(m.photo.caption);
      document.getElementById("modal-source").innerHTML =
        `${ui.sourcePrefix} ${escapeHtml(pageStr)} — “[${escapeHtml(m.index)}] ${escapeHtml(m.en.title)}”<br />` +
        `${escapeHtml(ui.imageRefPrefix)} <a href="${m.photo.creditUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(loc(m.photo.credit))}</a>`;
    }

    document.getElementById("modal-plate-label").textContent = `[${m.index}] ${d.title}`;

    const eraLabelEl = document.getElementById("modal-era-label");
    if (hasDrawing) {
      eraLabelEl.innerHTML =
        `<span class="modal-mode-switch" role="group">` +
        `<button type="button" class="modal-mode-btn ${activeMode === "photo" ? "active" : ""}" data-modal-mode="photo">${escapeHtml(ui.photoTab)}</button>` +
        `<button type="button" class="modal-mode-btn ${activeMode === "drawing" ? "active" : ""}" data-modal-mode="drawing">${escapeHtml(ui.drawingTab)}</button>` +
        `</span>`;
      eraLabelEl.querySelectorAll("[data-modal-mode]").forEach(btn => {
        btn.addEventListener("click", () => openModal(index, btn.getAttribute("data-modal-mode")));
      });
    } else {
      eraLabelEl.textContent = d.typology;
    }

    const dateEl = document.getElementById("modal-date");
    dateEl.textContent = dateStr;
    dateEl.style.color = m.eraColor;

    document.getElementById("modal-title").textContent = d.title;
    document.getElementById("modal-text").textContent = d.summary;
    document.getElementById("modal-pos").textContent = ui.modalPos(index + 1, CHAPTER_DATA.monuments.length);

    document.getElementById("modal-prev").disabled = index === 0;
    document.getElementById("modal-next").disabled = index === CHAPTER_DATA.monuments.length - 1;

    document.getElementById("modal-backdrop").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    state.modalIndex = null;
    document.getElementById("modal-backdrop").classList.remove("open");
    document.body.style.overflow = "";
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "ar") return;
    state.lang = lang;
    try {
      localStorage.setItem("cairo_lang_v1", lang);
    } catch (e) {}
    applyLanguage();
    render();
    if (state.modalIndex != null) openModal(state.modalIndex, state.modalMode);
  }

  function resetFilters() {
    state.type = "all";
    state.query = "";
    document.getElementById("search-input").value = "";
    render();
  }

  // Wire controls
  document.getElementById("lang-toggle").addEventListener("click", () => {
    setLang(state.lang === "en" ? "ar" : "en");
  });
  document.getElementById("search-input").addEventListener("input", e => {
    state.query = e.target.value;
    render();
  });
  document.getElementById("search-clear").addEventListener("click", () => {
    state.query = "";
    document.getElementById("search-input").value = "";
    render();
    document.getElementById("search-input").focus();
  });
  document.getElementById("type-select").addEventListener("change", e => {
    state.type = e.target.value;
    render();
  });
  document.getElementById("reset-btn").addEventListener("click", resetFilters);
  document.getElementById("empty-reset").addEventListener("click", resetFilters);

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-backdrop").addEventListener("click", e => {
    if (e.target.id === "modal-backdrop") closeModal();
  });
  document.getElementById("modal-prev").addEventListener("click", () => {
    if (state.modalIndex != null && state.modalIndex > 0) openModal(state.modalIndex - 1, state.modalMode);
  });
  document.getElementById("modal-next").addEventListener("click", () => {
    if (state.modalIndex != null && state.modalIndex < CHAPTER_DATA.monuments.length - 1) openModal(state.modalIndex + 1, state.modalMode);
  });

  document.addEventListener("keydown", e => {
    if (state.modalIndex == null) return;
    const isRtl = state.lang === "ar";
    if (e.key === "Escape") closeModal();
    else if (e.key === "ArrowLeft") {
      const nextIdx = isRtl ? state.modalIndex + 1 : state.modalIndex - 1;
      if (nextIdx >= 0 && nextIdx < CHAPTER_DATA.monuments.length) openModal(nextIdx, state.modalMode);
    } else if (e.key === "ArrowRight") {
      const nextIdx = isRtl ? state.modalIndex - 1 : state.modalIndex + 1;
      if (nextIdx >= 0 && nextIdx < CHAPTER_DATA.monuments.length) openModal(nextIdx, state.modalMode);
    }
  });

  const topBtn = document.getElementById("top-btn");
  const progressBar = document.getElementById("progress-bar");
  window.addEventListener("scroll", () => {
    const sc = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.width = `${Math.min(100, (sc / max) * 100).toFixed(1)}%`;
    topBtn.classList.toggle("visible", sc > 420);
  }, { passive: true });
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  applyLanguage();
  render();
})();
