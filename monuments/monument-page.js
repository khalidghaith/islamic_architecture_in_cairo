/* ==========================================================================
   Islamic Architecture in Cairo — Modular Monument Guide Controller
   Powers the in-page Monuments view inside index.html with on-demand
   script-based chapter loading (works on both file:// and GitHub Pages).
   ========================================================================== */

(function () {
  const CHAPTERS = [
    {
      id: "early-islamic",
      color: "#3E5A43",
      ink: "#FFFFFF",
      inkSoft: "rgba(255, 255, 255, 0.84)",
      text: "#3E5A43",
      count: 3,
      en: { num: "Ch. IV", title: "Early Islamic" },
      ar: { num: "الفصل 4", title: "صدر الإسلام" }
    },
    {
      id: "fatimid",
      color: "#849271",
      ink: "#111315",
      inkSoft: "rgba(17, 19, 21, 0.74)",
      text: "#4F5B40",
      count: 8,
      en: { num: "Ch. V", title: "Fatimid" },
      ar: { num: "الفصل 5", title: "الفاطميون" }
    },
    {
      id: "ayyubid",
      color: "#CFCEA2",
      ink: "#111315",
      inkSoft: "rgba(17, 19, 21, 0.74)",
      text: "#686740",
      count: 5,
      en: { num: "Ch. VI", title: "Ayyubid" },
      ar: { num: "الفصل 6", title: "الأيوبيون" }
    },
    {
      id: "bahri-mamluk",
      color: "#F1CF9F",
      ink: "#111315",
      inkSoft: "rgba(17, 19, 21, 0.74)",
      text: "#84602E",
      count: 17,
      en: { num: "Ch. VII", title: "Bahri Mamluk" },
      ar: { num: "الفصل 7", title: "المماليك البحرية" }
    },
    {
      id: "circassian-mamluk",
      color: "#E39565",
      ink: "#111315",
      inkSoft: "rgba(17, 19, 21, 0.76)",
      text: "#965127",
      count: 17,
      en: { num: "Ch. VIII", title: "Circassian Mamluk" },
      ar: { num: "الفصل 8", title: "المماليك الجراكسة" }
    },
    {
      id: "ottoman",
      color: "#CA572B",
      ink: "#FFFFFF",
      inkSoft: "rgba(255, 255, 255, 0.86)",
      text: "#A8431D",
      count: 15,
      en: { num: "Ch. IX", title: "Ottoman" },
      ar: { num: "الفصل 9", title: "العثمانيون" }
    }
  ];

  const CHAPTER_IDS = new Set(CHAPTERS.map(c => c.id));

  const UI = {
    en: {
      searchPlaceholder: "Search monument, index [319], feature…",
      searchAria: "Search monuments in this chapter",
      allTypes: "All Types",
      typeAria: "Filter by building type",
      reset: "Reset",
      showing: (n, total) => `Showing <strong>${n}</strong> of ${total} monuments`,
      specPatron: "Patron / Builder",
      specDistrict: "District",
      specType: "Typology",
      specMaterials: "Materials",
      featuresHeading: "Key Architectural Features",
      drawingHeading: "Architectural Drawing",
      drawingSourcePrefix: "Survey source:",
      noPhotosNote: "Archival note: No open-licensed Wikimedia Commons photographs are currently verified for this monument.",
      enlargePhotoAria: "Enlarge photograph",
      enlargeDrawingAria: "Enlarge architectural drawing",
      lightboxCloseAria: "Close enlarged view",
      lightboxPrevAria: "Previous photograph",
      lightboxNextAria: "Next photograph",
      lightboxLabel: "Enlarged view",
      emptyTitle: "No matching monuments",
      emptyDesc: "Try clearing your search or selecting All Types.",
      emptyReset: "Show all monuments",
      backTimeline: "Back to Timeline",
      nextChapterLabel: (title) => `Next: ${title}`,
      prevChapterLabel: (title) => `Previous: ${title}`,
      indexPrefix: "Index",
      locateOnMap: "Map",
      locateOnMapAria: "Locate this monument on the interactive map",
      loadingTitle: "Loading chapter…",
      footerHtml:
        '<strong>Primary Source:</strong> Behrens-Abouseif, Doris. <em>Islamic Architecture in Cairo: An Introduction</em>. Studies in Islamic Art and Architecture, Supplements to <em>Muqarnas</em>, Vol. 3. Leiden &amp; New York: E.J. Brill, 1989 (ISBN 90-04-08677-3); Cairo: The American University in Cairo Press, 1989 (ISBN 977-424-203-3). Survey numbers in <code>[ ]</code> refer to the Index of Islamic Monuments in Cairo.<br />' +
        '<strong>Credits:</strong> Verified photographs from Wikimedia Commons, CULTNAT (Bibliotheca Alexandrina), and archival heritage documentation; real-scale vector traces, restyled maps, and monochrome-restored architectural plates from public-domain and open-licensed surveys (Britannica 1883, Pococke 1743, Banister Fletcher, Baedeker 1914, and Wikimedia Commons).'
    },
    ar: {
      searchPlaceholder: "ابحث بالأثر أو رقم المسح [319] أو العنصر…",
      searchAria: "ابحث في آثار هذا الفصل",
      allTypes: "كل الأنواع",
      typeAria: "تصفية حسب نوع المبنى",
      reset: "إعادة ضبط",
      showing: (n, total) => `عرض <strong>${n}</strong> من ${total} آثار`,
      specPatron: "المؤسس / البنّاء",
      specDistrict: "الموقع / الحي",
      specType: "النمط المعماري",
      specMaterials: "مواد البناء",
      featuresHeading: "أبرز الخصائص المعمارية",
      drawingHeading: "مخطط معماري",
      drawingSourcePrefix: "مصدر الرفع:",
      noPhotosNote: "ملاحظة أرشيفية: لا تتوفر حاليًا صور موثّقة مفتوحة الترخيص لهذا الأثر على ويكيميديا كومنز.",
      enlargePhotoAria: "تكبير الصورة",
      enlargeDrawingAria: "تكبير المخطط المعماري",
      lightboxCloseAria: "إغلاق العرض المكبّر",
      lightboxPrevAria: "الصورة السابقة",
      lightboxNextAria: "الصورة التالية",
      lightboxLabel: "عرض مكبّر",
      emptyTitle: "لا توجد آثار مطابقة",
      emptyDesc: "جرّب مسح البحث أو اختيار «كل الأنواع».",
      emptyReset: "عرض جميع الآثار",
      backTimeline: "العودة إلى الخط الزمني",
      nextChapterLabel: (title) => `التالي: ${title}`,
      prevChapterLabel: (title) => `السابق: ${title}`,
      indexPrefix: "رقم المسح",
      locateOnMap: "الخريطة",
      locateOnMapAria: "تحديد موقع هذا الأثر على الخريطة التفاعلية",
      loadingTitle: "جارٍ تحميل الفصل…",
      footerHtml:
        '<strong>المصدر الأساسي:</strong> بهرنس-أبو سيف، دوريس. <em>العمارة الإسلامية في القاهرة: مقدمة</em> (<em>Islamic Architecture in Cairo: An Introduction</em>). دراسات في الفن والعمارة الإسلامية، ملاحق مجلة <em>مقرنصات</em>، المجلد 3. لايدن ونيويورك: بريل، 1989 (ISBN 90-04-08677-3)؛ القاهرة: دار نشر الجامعة الأمريكية بالقاهرة، 1989 (ISBN 977-424-203-3). الأرقام داخل <code>[ ]</code> تشير إلى فهرس الآثار الإسلامية في القاهرة (هيئة المساحة).<br />' +
        '<strong>الحقوق:</strong> صور فوتوغرافية موثّقة من ويكيميديا كومنز ومركز توثيق التراث الحضاري والطبيعي (مكتبة الإسكندرية) وأرشيفات التوثيق التراثي؛ وتتبّعات متجهة حقيقية بمقياس الرسم وخرائط منسّقة ولوحات معمارية مرمّمة بالأبيض والأسود عن المسوح التاريخية والمصادر المفتوحة (بريتانيكا 1883، بوكوك 1743، بانيستر فليتشر، بيديكر 1914، وويكيميديا كومنز).'
    }
  };

  const CHEV_PREV = '<svg class="icon-sm icon-dir" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>';
  const CHEV_NEXT = '<svg class="icon-sm icon-dir" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';
  const PIN_SVG = '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"></path><circle cx="12" cy="10.5" r="2.2"></circle></svg>';

  window.MONUMENT_CHAPTERS = window.MONUMENT_CHAPTERS || {};
  const inflight = {};

  const state = {
    lang: "en",
    chapterId: "early-islamic",
    chapter: null,
    type: "all",
    query: "",
    lightbox: null,
    initialized: false,
    callbacks: {
      onSelectChapter: () => {},
      onGoTimeline: () => {},
      onLocateOnMap: () => {},
      onQueryChange: () => {}
    }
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

  function wikimediaThumb(url, width) {
    const m = String(url).match(/^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons)\/([0-9a-f]\/[0-9a-f]{2})\/([^/?#]+)$/);
    if (!m) return url;
    return `${m[1]}/thumb/${m[2]}/${m[3]}/${width}px-${m[3]}`;
  }

  function wireImgFallback(img) {
    img.addEventListener("error", () => {
      const orig = img.dataset.orig;
      if (orig && img.src !== orig) {
        delete img.dataset.orig;
        img.src = orig;
      }
    });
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

  function loadChapter(chapterId) {
    const id = CHAPTER_IDS.has(chapterId) ? chapterId : "early-islamic";
    if (window.MONUMENT_CHAPTERS[id]) {
      return Promise.resolve(window.MONUMENT_CHAPTERS[id]);
    }
    if (inflight[id]) return inflight[id];

    inflight[id] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `./monuments/data/${id}.js?v=12`;
      s.async = true;
      s.onload = () => {
        delete inflight[id];
        if (window.MONUMENT_CHAPTERS[id]) resolve(window.MONUMENT_CHAPTERS[id]);
        else reject(new Error(`Chapter data missing after loading ${id}`));
      };
      s.onerror = () => {
        delete inflight[id];
        reject(new Error(`Failed to load chapter script: ${id}`));
      };
      document.head.appendChild(s);
    });
    return inflight[id];
  }

  function preload(chapterId) {
    loadChapter(chapterId).catch(() => {});
  }

  function renderChapters() {
    const strip = document.getElementById("chapter-strip");
    if (!strip) return;
    strip.innerHTML = CHAPTERS.map(ch => {
      const chLoc = ch[state.lang] || ch.en;
      const isActive = ch.id === state.chapterId;
      return `
        <button type="button" class="chapter-tab ${isActive ? "active" : ""}" data-chapter="${ch.id}" style="--tab-color:${ch.color};--tab-ink:${ch.ink};--tab-ink-soft:${ch.inkSoft};" ${isActive ? 'aria-current="page"' : ""}>
          <span class="chapter-tab-top">
            <span class="chapter-tab-num">${escapeHtml(chLoc.num)}</span>
            <span class="chapter-tab-meta">${ch.count}</span>
          </span>
          <span class="chapter-tab-title">${escapeHtml(chLoc.title)}</span>
        </button>`;
    }).join("");

    strip.querySelectorAll(".chapter-tab").forEach(btn => {
      const id = btn.getAttribute("data-chapter");
      btn.addEventListener("pointerenter", () => preload(id), { once: true });
      btn.addEventListener("focus", () => preload(id), { once: true });
      btn.addEventListener("click", () => {
        state.callbacks.onSelectChapter(id);
      });
    });
  }

  function renderTypeSelect() {
    const select = document.getElementById("m-type-select");
    if (!select) return;
    const ui = t();
    const types = state.chapter ? state.chapter.types : [];
    select.innerHTML = [
      `<option value="all">${escapeHtml(ui.allTypes)}</option>`,
      ...types.map(tp => `<option value="${escapeHtml(tp.id)}">${escapeHtml(loc(tp.label))}</option>`)
    ].join("");
    select.value = state.type;
    select.setAttribute("aria-label", ui.typeAria);
    if (window.CAIRO_DROPDOWN) window.CAIRO_DROPDOWN.sync(select);
  }

  function renderPager() {
    const pager = document.getElementById("chapter-pager");
    if (!pager) return;
    const ui = t();
    const idx = CHAPTERS.findIndex(c => c.id === state.chapterId);
    const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
    const next = idx >= 0 && idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;

    let leftHtml = `<button type="button" class="nav-btn" data-pager-timeline>${CHEV_PREV}<span>${escapeHtml(ui.backTimeline)}</span></button>`;
    if (prev) {
      const pLoc = prev[state.lang] || prev.en;
      leftHtml = `<button type="button" class="nav-btn" data-pager-chapter="${prev.id}">${CHEV_PREV}<span>${escapeHtml(ui.prevChapterLabel(pLoc.title))}</span></button>`;
    }

    let rightHtml = "";
    if (next) {
      const nLoc = next[state.lang] || next.en;
      rightHtml = `<button type="button" class="nav-btn" data-pager-chapter="${next.id}"><span>${escapeHtml(ui.nextChapterLabel(nLoc.title))}</span>${CHEV_NEXT}</button>`;
    }

    pager.innerHTML = leftHtml + rightHtml;

    const tlBtn = pager.querySelector("[data-pager-timeline]");
    if (tlBtn) tlBtn.addEventListener("click", () => state.callbacks.onGoTimeline());

    pager.querySelectorAll("[data-pager-chapter]").forEach(btn => {
      const id = btn.getAttribute("data-pager-chapter");
      btn.addEventListener("pointerenter", () => preload(id), { once: true });
      btn.addEventListener("click", () => state.callbacks.onSelectChapter(id));
    });
  }

  function applyStaticUi() {
    const ui = t();
    const resetBtn = document.getElementById("m-reset-btn");
    if (resetBtn) resetBtn.textContent = ui.reset;
    const emptyTitle = document.getElementById("m-empty-title");
    if (emptyTitle) emptyTitle.textContent = ui.emptyTitle;
    const emptyDesc = document.getElementById("m-empty-desc");
    if (emptyDesc) emptyDesc.textContent = ui.emptyDesc;
    const emptyReset = document.getElementById("m-empty-reset");
    if (emptyReset) emptyReset.textContent = ui.emptyReset;

    const lbBackdrop = document.getElementById("lightbox-backdrop");
    if (lbBackdrop) lbBackdrop.setAttribute("aria-label", ui.lightboxLabel);
    const lbClose = document.getElementById("lightbox-close");
    if (lbClose) lbClose.setAttribute("aria-label", ui.lightboxCloseAria);
    const lbPrev = document.getElementById("lightbox-prev");
    if (lbPrev) lbPrev.setAttribute("aria-label", ui.lightboxPrevAria);
    const lbNext = document.getElementById("lightbox-next");
    if (lbNext) lbNext.setAttribute("aria-label", ui.lightboxNextAria);

    if (state.chapter) {
      document.getElementById("m-hero-eyebrow").textContent = loc(state.chapter.eyebrow);
      document.getElementById("m-hero-title").textContent = loc(state.chapter.title);
      document.getElementById("m-hero-subtitle").innerHTML = loc(state.chapter.subtitleHtml);
    }

    renderChapters();
    renderTypeSelect();
    renderPager();
  }

  function getPhotos(m) {
    if (Array.isArray(m.photos) && m.photos.length) return m.photos;
    if (m.photo) return [m.photo];
    return [];
  }

  function getDrawings(m) {
    if (Array.isArray(m.drawings) && m.drawings.length) return m.drawings;
    if (m.drawing) return [m.drawing];
    return [];
  }

  function galleryCols(n) {
    if (n <= 1) return 1;
    if (n === 2) return 2;
    if (n === 3 || n === 6) return 3;
    if (n === 5) return 5;
    return 4;
  }

  function getFiltered() {
    if (!state.chapter) return [];
    const q = normalizeText(state.query.trim());
    return state.chapter.monuments.filter(m => {
      if (state.type !== "all" && m.typeId !== state.type) return false;
      if (q) {
        const pageText = typeof m.pageRef === "object" ? `${m.pageRef.en} ${m.pageRef.ar}` : m.pageRef;
        const drawingParts = getDrawings(m).flatMap(dr => [
          dr.type.en, dr.type.ar,
          dr.title.en, dr.title.ar,
          dr.caption.en, dr.caption.ar,
          dr.legend.map(item => `${item.en} ${item.ar}`).join(" ")
        ]);
        const parts = [
          m.index, m.date, pageText,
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

  function renderMonuments(list) {
    const container = document.getElementById("monument-list");
    const ui = t();
    const activeChapter = CHAPTERS.find(c => c.id === state.chapterId) || CHAPTERS[0];

    container.innerHTML = list.map((m, idx) => {
      const d = m[state.lang] || m.en;
      const dateStr = typeof m.date === "object" ? loc(m.date) : m.date;
      const pageStr = typeof m.pageRef === "object" ? loc(m.pageRef) : m.pageRef;
      const delay = Math.min(idx * 28, 180);
      const photos = getPhotos(m);
      const drawings = getDrawings(m);

      const galleryHtml = photos.length ? `
          <div class="monument-gallery">
            <div class="gallery-grid cols-${galleryCols(photos.length)}">
              ${photos.map((p, pIdx) => {
                const loadAttr = idx === 0
                  ? (pIdx < 4 ? 'fetchpriority="high"' : "")
                  : 'loading="lazy"';
                return `
                <button type="button" class="gallery-tile" data-lb-monument="${escapeHtml(m.id)}" data-lb-type="photo" data-lb-index="${pIdx}" aria-label="${escapeHtml(ui.enlargePhotoAria)} — ${escapeHtml(loc(p.caption) || d.title)}">
                  <img src="${wikimediaThumb(p.src, 500)}" data-orig="${p.src}" alt="${escapeHtml(loc(p.caption) || d.title)}" ${loadAttr} decoding="async" referrerpolicy="no-referrer" />
                </button>`;
              }).join("")}
            </div>
          </div>` : "";

      const drawingHtml = drawings.map((dr, dIdx) => `
          <div class="monument-drawing-stage">
            <button type="button" class="drawing-canvas" data-lb-monument="${escapeHtml(m.id)}" data-lb-type="drawing" data-lb-index="${dIdx}" aria-label="${escapeHtml(ui.enlargeDrawingAria)} — ${escapeHtml(loc(dr.title))}">
              <img src="${dr.src}" alt="${escapeHtml(loc(dr.title))}" ${idx === 0 && dIdx === 0 ? "" : 'loading="lazy"'} decoding="async" />
            </button>
            <div class="drawing-meta">
              <div class="drawing-meta-head">
                <div class="drawing-title-group">
                  <div class="drawing-eyebrow">${escapeHtml(loc(dr.type) || ui.drawingHeading)}</div>
                  <h3 class="drawing-title">${escapeHtml(loc(dr.title))}</h3>
                </div>
                <a class="drawing-credit" href="${dr.creditUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.drawingSourcePrefix)} ${escapeHtml(loc(dr.credit))} &nearr;</a>
              </div>
              <ol class="drawing-legend">
                ${dr.legend.map(item => `
                  <li>
                    <span class="legend-num ${item.accent ? "is-accent" : ""}" aria-hidden="true">${escapeHtml(item.n)}</span>
                    <span>${escapeHtml(loc(item))}</span>
                  </li>`).join("")}
              </ol>
            </div>
          </div>`).join("");

      return `
        <article class="monument-card" id="monument-${escapeHtml(m.id)}" style="--era-color:${activeChapter.color};--era-ink:${activeChapter.ink};--era-text:${activeChapter.text};animation-delay:${delay}ms;">
          <div class="monument-header">
            <div class="monument-index-row">
              <span class="monument-index" title="${escapeHtml(ui.indexPrefix)} ${escapeHtml(m.index)}">[${escapeHtml(m.index)}]</span>
              <span class="monument-date">${escapeHtml(dateStr)}</span>
              <button type="button" class="monument-map-btn" data-locate-map="${escapeHtml(m.id)}" aria-label="${escapeHtml(ui.locateOnMapAria)} — ${escapeHtml(d.title)}" title="${escapeHtml(ui.locateOnMapAria)}">${PIN_SVG}<span>${escapeHtml(ui.locateOnMap)}</span></button>
              <span class="monument-page-ref">${escapeHtml(pageStr)}</span>
            </div>
            <h2 class="monument-title">${escapeHtml(d.title)}</h2>
            ${d.subtitle ? `<p class="monument-subtitle">${escapeHtml(d.subtitle)}</p>` : ""}
            <p class="monument-summary">${escapeHtml(d.summary)}</p>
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

          ${galleryHtml}
          ${drawingHtml}
          ${photos.length === 0 && drawings.length === 0 ? `<div class="monument-archival-note">${escapeHtml(ui.noPhotosNote)}</div>` : ""}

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
        </article>`;
    }).join("");

    container.querySelectorAll("img[data-orig]").forEach(wireImgFallback);

    container.querySelectorAll("[data-locate-map]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.callbacks.onLocateOnMap(btn.getAttribute("data-locate-map"));
      });
    });

    container.querySelectorAll("[data-lb-monument]").forEach(btn => {
      btn.addEventListener("click", () => {
        openLightbox({
          monumentId: btn.getAttribute("data-lb-monument"),
          type: btn.getAttribute("data-lb-type") || "photo",
          photoIndex: parseInt(btn.getAttribute("data-lb-index") || "0", 10)
        });
      });
    });
  }

  function render() {
    if (!state.chapter) return;
    const ui = t();
    const list = getFiltered();
    const total = state.chapter.monuments.length;
    const listEl = document.getElementById("monument-list");
    const emptyEl = document.getElementById("m-empty-state");

    document.getElementById("m-results-count").innerHTML = ui.showing(list.length, total);

    const notes = [];
    if (state.type !== "all") {
      const tp = state.chapter.types.find(item => item.id === state.type);
      if (tp) notes.push(loc(tp.label));
    }
    if (state.query.trim()) notes.push(`“${state.query.trim()}”`);
    document.getElementById("m-active-filter-note").textContent = notes.length ? ` · ${notes.join(" · ")}` : "";

    const hasFilters = state.type !== "all" || state.query.trim().length > 0;
    document.getElementById("m-reset-btn").classList.toggle("hidden", !hasFilters);
    document.getElementById("m-type-select").value = state.type;
    if (window.CAIRO_DROPDOWN) window.CAIRO_DROPDOWN.sync(document.getElementById("m-type-select"));

    if (list.length === 0) {
      listEl.classList.add("hidden");
      emptyEl.classList.remove("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    listEl.classList.remove("hidden");
    renderMonuments(list);
  }

  function openLightbox({ monumentId, type, photoIndex }) {
    if (!state.chapter) return;
    const m = state.chapter.monuments.find(item => item.id === monumentId);
    if (!m) return;

    const ui = t();
    const d = m[state.lang] || m.en;
    const drawings = getDrawings(m);
    const isDrawing = type === "drawing" && drawings.length > 0;
    const photos = getPhotos(m);
    const activeList = isDrawing ? drawings : photos;
    const safeIdx = activeList.length ? ((photoIndex % activeList.length) + activeList.length) % activeList.length : 0;

    state.lightbox = { monumentId, type: isDrawing ? "drawing" : "photo", photoIndex: safeIdx };

    const backdrop = document.getElementById("lightbox-backdrop");
    const stage = document.getElementById("lightbox-stage");
    const imgEl = document.getElementById("lightbox-img");
    const captionEl = document.getElementById("lightbox-caption");
    const counterEl = document.getElementById("lightbox-counter");
    const creditEl = document.getElementById("lightbox-credit");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    stage.classList.toggle("is-drawing", isDrawing);

    if (isDrawing) {
      const dr = drawings[safeIdx];
      if (!dr) return;
      delete imgEl.dataset.orig;
      imgEl.decoding = "async";
      imgEl.src = dr.src;
      imgEl.alt = loc(dr.title);
      captionEl.textContent = `${loc(dr.title)} — ${loc(dr.caption)}`;
      const showNav = drawings.length > 1;
      counterEl.textContent = showNav ? `${safeIdx + 1} / ${drawings.length}` : "";
      counterEl.classList.toggle("hidden", !showNav);
      creditEl.textContent = `${ui.drawingSourcePrefix} ${loc(dr.credit)} ↗`;
      creditEl.href = dr.creditUrl;
      prevBtn.classList.toggle("hidden", !showNav);
      nextBtn.classList.toggle("hidden", !showNav);
    } else {
      const p = photos[safeIdx];
      if (!p) return;
      imgEl.dataset.orig = p.src;
      imgEl.decoding = "async";
      imgEl.src = wikimediaThumb(p.src, 1280);
      imgEl.alt = loc(p.caption) || d.title;
      captionEl.textContent = loc(p.caption) || d.title;
      const showNav = photos.length > 1;
      counterEl.textContent = showNav ? `${safeIdx + 1} / ${photos.length}` : "";
      counterEl.classList.toggle("hidden", !showNav);
      creditEl.textContent = `${loc(p.credit)} ↗`;
      creditEl.href = p.creditUrl;
      prevBtn.classList.toggle("hidden", !showNav);
      nextBtn.classList.toggle("hidden", !showNav);
      if (showNav) {
        const nextPhoto = photos[(safeIdx + 1) % photos.length];
        if (nextPhoto) {
          const preloadImg = new Image();
          preloadImg.referrerPolicy = "no-referrer";
          preloadImg.src = wikimediaThumb(nextPhoto.src, 1280);
        }
      }
    }

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function stepLightbox(delta) {
    if (!state.lightbox || !state.chapter) return;
    const m = state.chapter.monuments.find(item => item.id === state.lightbox.monumentId);
    if (!m) return;
    const list = state.lightbox.type === "drawing" ? getDrawings(m) : getPhotos(m);
    if (list.length <= 1) return;
    openLightbox({
      monumentId: m.id,
      type: state.lightbox.type,
      photoIndex: state.lightbox.photoIndex + delta
    });
  }

  function closeLightbox() {
    state.lightbox = null;
    const backdrop = document.getElementById("lightbox-backdrop");
    if (backdrop) backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function resetFilters() {
    state.type = "all";
    state.query = "";
    state.callbacks.onQueryChange("");
    render();
  }

  function init(callbacks) {
    if (state.initialized) return;
    state.initialized = true;
    state.callbacks = { ...state.callbacks, ...(callbacks || {}) };

    document.getElementById("m-type-select").addEventListener("change", e => {
      state.type = e.target.value;
      render();
    });
    document.getElementById("m-reset-btn").addEventListener("click", resetFilters);
    document.getElementById("m-empty-reset").addEventListener("click", resetFilters);

    wireImgFallback(document.getElementById("lightbox-img"));
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-backdrop").addEventListener("click", e => {
      if (e.target.id === "lightbox-backdrop" || e.target.id === "lightbox-stage") closeLightbox();
    });
    document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));

    document.addEventListener("keydown", e => {
      if (!state.lightbox) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(state.lang === "ar" ? 1 : -1);
      else if (e.key === "ArrowRight") stepLightbox(state.lang === "ar" ? -1 : 1);
    });

    renderChapters();
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "ar") return;
    state.lang = lang;
    applyStaticUi();
    if (state.chapter) render();
    if (state.lightbox) openLightbox(state.lightbox);
  }

  function setQuery(q) {
    state.query = String(q || "");
    if (state.chapter) render();
  }

  function showChapter(chapterId, options) {
    const opts = options || {};
    const targetId = CHAPTER_IDS.has(chapterId) ? chapterId : "early-islamic";
    if (opts.lang === "en" || opts.lang === "ar") state.lang = opts.lang;

    const changingChapter = state.chapterId !== targetId || !state.chapter;
    state.chapterId = targetId;
    if (changingChapter) state.type = "all";
    renderChapters();

    return loadChapter(targetId).then(chData => {
      state.chapter = chData;
      applyStaticUi();
      render();

      if (opts.monumentId) {
        const el = document.getElementById(`monument-${opts.monumentId}`);
        if (el) {
          el.classList.add("is-targeted");
          setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
          setTimeout(() => el.classList.remove("is-targeted"), 2800);
        }
      }
      return chData;
    });
  }

  window.CAIRO_MONUMENTS = {
    CHAPTERS,
    init,
    preload,
    loadChapter,
    showChapter,
    setLang,
    setQuery,
    getQuery: () => state.query,
    getChapterId: () => state.chapterId,
    getPageTitle: () => state.chapter ? loc(state.chapter.pageTitle) : (state.lang === "ar" ? "الآثار الإسلامية في القاهرة" : "Islamic Architecture in Cairo — Monuments"),
    getSearchMeta: (lang) => {
      const u = UI[lang] || UI.en;
      return { placeholder: u.searchPlaceholder, aria: u.searchAria };
    },
    getFooterHtml: (lang) => (UI[lang] || UI.en).footerHtml,
    isLightboxOpen: () => Boolean(state.lightbox),
    closeLightbox
  };
})();
