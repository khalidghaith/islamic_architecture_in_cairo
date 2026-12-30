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
      available: true,
      en: { num: "Ch. V", title: "Fatimid" },
      ar: { num: "الفصل 5", title: "الفاطميون" }
    },
    {
      id: "ayyubid",
      href: "ayyubid.html",
      color: "#2F7A57",
      count: 5,
      available: true,
      en: { num: "Ch. VI", title: "Ayyubid" },
      ar: { num: "الفصل 6", title: "الأيوبيون" }
    },
    {
      id: "bahri-mamluk",
      href: "bahri-mamluk.html",
      color: "#9E2F2F",
      count: 17,
      available: true,
      en: { num: "Ch. VII", title: "Bahri Mamluk" },
      ar: { num: "الفصل 7", title: "المماليك البحرية" }
    },
    {
      id: "circassian-mamluk",
      href: "circassian-mamluk.html",
      color: "#734270",
      count: 15,
      available: true,
      en: { num: "Ch. VIII", title: "Circassian Mamluk" },
      ar: { num: "الفصل 8", title: "المماليك الجراكسة" }
    },
    {
      id: "ottoman",
      href: "ottoman.html",
      color: "#365F73",
      count: 12,
      available: true,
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
      galleryHeading: "Photographs",
      drawingHeading: "Architectural Drawing",
      drawingSourcePrefix: "Survey source:",
      enlargePhotoAria: "Enlarge photograph",
      enlargeDrawingAria: "Enlarge architectural drawing",
      lightboxCloseAria: "Close enlarged view",
      lightboxPrevAria: "Previous photograph",
      lightboxNextAria: "Next photograph",
      lightboxLabel: "Enlarged view",
      emptyTitle: "No matching monuments",
      emptyDesc: "Try clearing your search or selecting All Types.",
      emptyReset: "Show all monuments",
      backTimeline: "← Back to Timeline",
      nextChapterLabel: (title) => `Next: ${title} →`,
      prevChapterLabel: (title) => `← Previous: ${title}`,
      comingSoonNote: (title) => `${title} (coming soon)`,
      topBtnAria: "Back to top",
      indexPrefix: "Index",
      footerHtml:
        '<strong>Primary Source:</strong> Behrens-Abouseif, Doris. <em>Islamic Architecture in Cairo: An Introduction</em>. Studies in Islamic Art and Architecture, Supplements to <em>Muqarnas</em>, Vol. 3. Leiden &amp; New York: E.J. Brill, 1989 (ISBN 90-04-08677-3); Cairo: The American University in Cairo Press, 1989 (ISBN 977-424-203-3). Survey numbers in <code>[ ]</code> refer to the Index of Islamic Monuments in Cairo.<br />' +
        '<strong>Credits:</strong> Verified photographs from Wikimedia Commons; real-scale vector traces and monochrome-restored architectural plates from public-domain historical surveys (Britannica 1883, Pococke 1743, Banister Fletcher, Baedeker 1914).'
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
      galleryHeading: "صور فوتوغرافية",
      drawingHeading: "مخطط معماري",
      drawingSourcePrefix: "مصدر الرفع:",
      enlargePhotoAria: "تكبير الصورة",
      enlargeDrawingAria: "تكبير المخطط المعماري",
      lightboxCloseAria: "إغلاق العرض المكبّر",
      lightboxPrevAria: "الصورة السابقة",
      lightboxNextAria: "الصورة التالية",
      lightboxLabel: "عرض مكبّر",
      emptyTitle: "لا توجد آثار مطابقة",
      emptyDesc: "جرّب مسح البحث أو اختيار «كل الأنواع».",
      emptyReset: "عرض جميع الآثار",
      backTimeline: "العودة إلى الخط الزمني ←",
      nextChapterLabel: (title) => `التالي: ${title} ←`,
      prevChapterLabel: (title) => `السابق: ${title} →`,
      comingSoonNote: (title) => `${title} (قريبًا)`,
      topBtnAria: "العودة إلى الأعلى",
      indexPrefix: "رقم المسح",
      footerHtml:
        '<strong>المصدر الأساسي:</strong> بهرنس-أبو سيف، دوريس. <em>العمارة الإسلامية في القاهرة: مقدمة</em> (<em>Islamic Architecture in Cairo: An Introduction</em>). دراسات في الفن والعمارة الإسلامية، ملاحق مجلة <em>مقرنصات</em>، المجلد 3. لايدن ونيويورك: بريل، 1989 (ISBN 90-04-08677-3)؛ القاهرة: دار نشر الجامعة الأمريكية بالقاهرة، 1989 (ISBN 977-424-203-3). الأرقام داخل <code>[ ]</code> تشير إلى فهرس الآثار الإسلامية في القاهرة (هيئة المساحة).<br />' +
        '<strong>الحقوق:</strong> صور فوتوغرافية موثّقة من ويكيميديا كومنز؛ وتتبّعات متجهة حقيقية بمقياس الرسم ولوحات معمارية مرمّمة بالأبيض والأسود عن المسوح التاريخية العامة (بريتانيكا 1883، بوكوك 1743، بانيستر فليتشر، وبيديكر 1914).'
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
    lightbox: null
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

    document.getElementById("lightbox-backdrop").setAttribute("aria-label", ui.lightboxLabel);
    document.getElementById("lightbox-close").setAttribute("aria-label", ui.lightboxCloseAria);
    document.getElementById("lightbox-prev").setAttribute("aria-label", ui.lightboxPrevAria);
    document.getElementById("lightbox-next").setAttribute("aria-label", ui.lightboxNextAria);
    document.getElementById("top-btn").setAttribute("aria-label", ui.topBtnAria);
    document.getElementById("footer-content").innerHTML = ui.footerHtml;

    renderChapters();
    renderTypeSelect();
    renderPager();
  }

  function getPhotos(m) {
    if (Array.isArray(m.photos) && m.photos.length) return m.photos;
    if (m.photo) return [m.photo];
    return [];
  }

  function galleryCols(n) {
    if (n <= 1) return 1;
    if (n === 2) return 2;
    if (n === 3 || n === 6) return 3;
    if (n === 5) return 5;
    return 4;
  }

  function renderMonuments(list) {
    const container = document.getElementById("monument-list");
    const ui = t();

    container.innerHTML = list.map((m, idx) => {
      const d = m[state.lang] || m.en;
      const dateStr = typeof m.date === "object" ? loc(m.date) : m.date;
      const pageStr = typeof m.pageRef === "object" ? loc(m.pageRef) : m.pageRef;
      const delay = Math.min(idx * 35, 220);
      const photos = getPhotos(m);

      const galleryHtml = photos.length ? `
          <div class="monument-gallery">
            <div class="gallery-grid cols-${galleryCols(photos.length)}">
              ${photos.map((p, pIdx) => `
                <button type="button" class="gallery-tile" data-lb-monument="${escapeHtml(m.id)}" data-lb-type="photo" data-lb-index="${pIdx}" aria-label="${escapeHtml(ui.enlargePhotoAria)} — ${escapeHtml(loc(p.caption) || d.title)}">
                  <img src="${p.src}" alt="${escapeHtml(loc(p.caption) || d.title)}" loading="lazy" referrerpolicy="no-referrer" />
                </button>`).join("")}
            </div>
          </div>` : "";

      const drawingHtml = m.drawing ? `
          <div class="monument-drawing-stage">
            <button type="button" class="drawing-canvas" data-lb-monument="${escapeHtml(m.id)}" data-lb-type="drawing" aria-label="${escapeHtml(ui.enlargeDrawingAria)} — ${escapeHtml(loc(m.drawing.title))}">
              <img src="${m.drawing.src}" alt="${escapeHtml(loc(m.drawing.title))}" loading="lazy" />
            </button>
            <div class="drawing-meta">
              <div class="drawing-meta-head">
                <div class="drawing-title-group">
                  <div class="drawing-eyebrow">${escapeHtml(loc(m.drawing.type) || ui.drawingHeading)}</div>
                  <h3 class="drawing-title">${escapeHtml(loc(m.drawing.title))}</h3>
                </div>
                <a class="drawing-credit" href="${m.drawing.creditUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.drawingSourcePrefix)} ${escapeHtml(loc(m.drawing.credit))} &nearr;</a>
              </div>
              <ol class="drawing-legend">
                ${m.drawing.legend.map(item => `
                  <li>
                    <span class="legend-num ${item.accent ? "is-accent" : ""}" aria-hidden="true">${escapeHtml(item.n)}</span>
                    <span>${escapeHtml(loc(item))}</span>
                  </li>`).join("")}
              </ol>
            </div>
          </div>` : "";

      return `
        <article class="monument-card" id="monument-${escapeHtml(m.id)}" style="--era-color:${m.eraColor};animation-delay:${delay}ms;">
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

  function openLightbox({ monumentId, type, photoIndex }) {
    const m = CHAPTER_DATA.monuments.find(item => item.id === monumentId);
    if (!m) return;

    const ui = t();
    const d = m[state.lang] || m.en;
    const isDrawing = type === "drawing" && Boolean(m.drawing);
    const photos = getPhotos(m);
    const safeIdx = photos.length ? ((photoIndex % photos.length) + photos.length) % photos.length : 0;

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
      imgEl.src = m.drawing.src;
      imgEl.alt = loc(m.drawing.title);
      captionEl.textContent = `${loc(m.drawing.title)} — ${loc(m.drawing.caption)}`;
      counterEl.textContent = "";
      counterEl.classList.add("hidden");
      creditEl.textContent = `${ui.drawingSourcePrefix} ${loc(m.drawing.credit)} ↗`;
      creditEl.href = m.drawing.creditUrl;
      prevBtn.classList.add("hidden");
      nextBtn.classList.add("hidden");
    } else {
      const p = photos[safeIdx];
      if (!p) return;
      imgEl.src = p.src;
      imgEl.alt = loc(p.caption) || d.title;
      captionEl.textContent = loc(p.caption) || d.title;
      const showNav = photos.length > 1;
      counterEl.textContent = showNav ? `${safeIdx + 1} / ${photos.length}` : "";
      counterEl.classList.toggle("hidden", !showNav);
      creditEl.textContent = `${loc(p.credit)} ↗`;
      creditEl.href = p.creditUrl;
      prevBtn.classList.toggle("hidden", !showNav);
      nextBtn.classList.toggle("hidden", !showNav);
    }

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function stepLightbox(delta) {
    if (!state.lightbox || state.lightbox.type !== "photo") return;
    const m = CHAPTER_DATA.monuments.find(item => item.id === state.lightbox.monumentId);
    if (!m) return;
    const photos = getPhotos(m);
    if (photos.length <= 1) return;
    openLightbox({
      monumentId: m.id,
      type: "photo",
      photoIndex: state.lightbox.photoIndex + delta
    });
  }

  function closeLightbox() {
    state.lightbox = null;
    const backdrop = document.getElementById("lightbox-backdrop");
    backdrop.classList.remove("open");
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
    if (state.lightbox) openLightbox(state.lightbox);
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

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-backdrop").addEventListener("click", e => {
    if (e.target.id === "lightbox-backdrop" || e.target.id === "lightbox-stage") closeLightbox();
  });
  document.getElementById("lightbox-prev").addEventListener("click", () => {
    stepLightbox(-1);
  });
  document.getElementById("lightbox-next").addEventListener("click", () => {
    stepLightbox(1);
  });

  document.addEventListener("keydown", e => {
    if (!state.lightbox) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") stepLightbox(state.lang === "ar" ? 1 : -1);
    else if (e.key === "ArrowRight") stepLightbox(state.lang === "ar" ? -1 : 1);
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
