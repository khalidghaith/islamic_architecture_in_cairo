/* ==========================================================================
   Islamic Architecture in Cairo — Interactive Map Atlas Controller
   Echoes Yasser M. Ayad's "Islamic Cairo in Maps: Finding the Monuments"
   (AUC Press, 2023) with zoom-responsive Survey Index pins, 6 geographic
   sections, curated walking routes, and bidirectional cross-referencing.
   ========================================================================== */

(function () {
  const UI = {
    en: {
      pageTitle: "Islamic Cairo in Maps — Finding the Monuments",
      eyebrow: "Interactive Atlas • Inspired by Yasser M. Ayad (AUC Press, 2023)",
      title: "Islamic Cairo in Maps",
      subtitle: "Locate and cross-reference all 65 architectural monuments by Survey Index, geographic section, era, and walking route.",
      searchPlaceholder: "Search index [133], monument, street, section…",
      searchAria: "Search monuments on the map",
      showing: (n, total) => `Showing <strong>${n}</strong> of ${total}`,
      allTypes: "All Types",
      typeAria: "Filter by building typology",
      allWalks: "Guided Walks",
      noWalkOption: "All Monuments (No Walk)",
      noWalkSub: "Free exploration across Cairo",
      walkAria: "Choose a curated walking route",
      reset: "Reset",
      sortIndex: "Index #",
      sortDate: "Date",
      sortNorth: "North→South",
      sortAria: "Sort monument directory",
      backToIndex: "Index",
      prevStop: "Prev",
      nextStop: "Next",
      startTour: "Start Walk",
      clearWalk: "Clear Walk",
      stopsCount: (n) => `${n} stops`,
      kmUnit: (km) => `${km.toFixed(1)} km`,
      mDist: (m) => `${m} m`,
      kmDist: (km) => `${km.toFixed(2)} km`,
      specPatron: "Patron / Builder",
      specDistrict: "District",
      specType: "Typology",
      specMaterials: "Materials",
      openDossier: "Open architectural dossier",
      viewTimeline: "View in Timeline",
      openGoogleMaps: "Google Maps",
      nearbyHeading: "Nearby Monuments",
      drawingPreviewLabel: "Architectural drawing",
      noPhotosLabel: "Archival record — no open-licensed photograph",
      emptyTitle: "No matching monuments",
      emptyDesc: "Try clearing your search or broadening the section, era, or typology filter.",
      emptyReset: "Show all 65 monuments",
      basemapSurvey: "Survey",
      basemapColor: "Color",
      basemapSatellite: "Satellite",
      wallsLabel: "Walls",
      wallsTitle: "Toggle surviving historic walls & Citadel perimeter",
      plateLabel: "14th c. Cairo",
      plateTitle: "Toggle remapped early Mamluk Cairo urban layers (Behrens-Abouseif 1989, Fig. 1)",
      legFatimid: "Fatimid City",
      legMamluk: "Mamluk City",
      legRoads: "Historic Roads",
      legCemetery: "Cemeteries",
      legCanals: "Canals & Birak",
      legBank: "Old Nile Bed",
      plateFitLabel: "Frame",
      plateFitTitle: "Zoom to frame early Mamluk Cairo extent",
      plateInspectLabel: "Source Plate ↗",
      plateInspectTitle: "Inspect original archival plate (Behrens-Abouseif 1989, p. 4)",
      fitAllLabel: "Fit All",
      fitAllTitle: "Zoom to show all matching monuments",
      offlineTitle: "Interactive basemap unavailable offline",
      offlineDesc: "You can still browse, filter, sort, and cross-reference all 65 monuments in the Index beside this panel.",
      loading: "Loading spatial atlas…",
      allSectionsTip: "Click active section again to show all Cairo",
      northernWallTip: "Surviving Northern Wall (Fatimid 1087–91 & Ayyubid ext.)",
      easternNorthTip: "Surviving Eastern Ayyubid Wall — al-Darrāsa (1176–93)",
      easternParkTip: "Surviving Eastern Ayyubid Wall — Al-Azhar Park (1176–93)",
      citadelTip: "Citadel of Ṣalāḥ al-Dīn — Surveyed wall perimeter (1176–84)",
      zoomHint: "Zoom in for Survey Index [ # ] plates",
      touchPanEnable: "Move Map",
      touchPanEnableTitle: "Enable one-finger map panning (single-finger swipe currently scrolls the page)",
      touchPanLock: "Scroll Page",
      touchPanLockTitle: "Return to page-scroll mode (two fingers still pan and zoom the map)",
      touchGestureHint: "Use two fingers to move the map, or tap “Move Map”",
      footerHtml:
        '<strong>Cartographic Structure:</strong> Informed by Ayad, Yasser M. <em>Islamic Cairo in Maps: Finding the Monuments</em>. Cairo: The American University in Cairo Press, 2023 (ISBN 978-1-64903-111-2). ' +
        '<strong>Architectural Content:</strong> Behrens-Abouseif, Doris. <em>Islamic Architecture in Cairo: An Introduction</em> (1989). Survey numbers in <code>[ ]</code> refer to the Index of Islamic Monuments in Cairo.<br />' +
        '<strong>Basemaps:</strong> Esri World Light Gray Canvas, World Topo Map &amp; World Imagery (Esri, OpenStreetMap contributors, HERE, Garmin). Coordinates cross-checked against public geospatial records.'
    },
    ar: {
      pageTitle: "القاهرة الإسلامية في خرائط — دليل الآثار",
      eyebrow: "أطلس تفاعلي • مستلهم من كتاب ياسر عياد (دار نشر الجامعة الأمريكية، 2023)",
      title: "القاهرة الإسلامية في خرائط",
      subtitle: "حدّد مواقع الآثار الخمسة والستين واربطها مباشرةً برقم المسح والقسم الجغرافي والعصر ومسارات المشي.",
      searchPlaceholder: "ابحث برقم المسح [133] أو الأثر أو الحي…",
      searchAria: "ابحث في آثار الخريطة",
      showing: (n, total) => `عرض <strong>${n}</strong> من ${total}`,
      allTypes: "كل الأنواع",
      typeAria: "تصفية حسب النمط المعماري",
      allWalks: "مسارات مشي",
      noWalkOption: "كل الآثار (دون مسار)",
      noWalkSub: "استكشاف حر عبر القاهرة",
      walkAria: "اختر مسارًا استكشافيًا",
      reset: "إعادة ضبط",
      sortIndex: "رقم المسح",
      sortDate: "التاريخ",
      sortNorth: "شمال←جنوب",
      sortAria: "ترتيب قائمة الآثار",
      backToIndex: "الفهرس",
      prevStop: "السابق",
      nextStop: "التالي",
      startTour: "بدء المسار",
      clearWalk: "إلغاء المسار",
      stopsCount: (n) => `${n} محطات`,
      kmUnit: (km) => `${km.toFixed(1)} كم`,
      mDist: (m) => `${m} م`,
      kmDist: (km) => `${km.toFixed(2)} كم`,
      specPatron: "المؤسس / البنّاء",
      specDistrict: "الموقع / الحي",
      specType: "النمط المعماري",
      specMaterials: "مواد البناء",
      openDossier: "فتح ملف الأثر المعماري",
      viewTimeline: "عرض في الخط الزمني",
      openGoogleMaps: "خرائط جوجل",
      nearbyHeading: "آثار قريبة",
      drawingPreviewLabel: "مخطط معماري",
      noPhotosLabel: "سجل أرشيفي — لا توجد صورة مفتوحة الترخيص",
      emptyTitle: "لا توجد آثار مطابقة",
      emptyDesc: "جرّب مسح البحث أو توسيع نطاق القسم أو العصر أو النمط.",
      emptyReset: "عرض جميع الآثار (65)",
      basemapSurvey: "مساحية",
      basemapColor: "ملوّنة",
      basemapSatellite: "فضائية",
      wallsLabel: "الأسوار",
      wallsTitle: "إظهار أو إخفاء الأسوار التاريخية الباقية ومحيط القلعة",
      plateLabel: "القاهرة المملوكية",
      plateTitle: "إظهار أو إخفاء الطبقات الرقمية للقاهرة في بدايات العصر المملوكي (بهرنس-أبو سيف 1989، شكل 1)",
      legFatimid: "المدينة الفاطمية",
      legMamluk: "الامتداد المملوكي",
      legRoads: "الشوارع التاريخية",
      legCemetery: "القرافات",
      legCanals: "الخليجان والبرك",
      legBank: "مجرى النيل القديم",
      plateFitLabel: "إطار",
      plateFitTitle: "تكبير لإظهار نطاق القاهرة في القرن 14",
      plateInspectLabel: "اللوحة الأصلية ↗",
      plateInspectTitle: "عرض اللوحة المرجعية الأصلية من الكتاب (ص 4)",
      fitAllLabel: "عرض الكل",
      fitAllTitle: "إظهار جميع الآثار المطابقة",
      offlineTitle: "الخريطة التفاعلية غير متاحة دون اتصال",
      offlineDesc: "يمكنك مع ذلك تصفّح جميع الآثار الخمسة والستين وتصفيتها وربطها بالملفات المعمارية والخط الزمني من الفهرس.",
      loading: "جارٍ تحميل الأطلس الجغرافي…",
      allSectionsTip: "انقر القسم النشط مجددًا لإظهار القاهرة كاملة",
      northernWallTip: "السور الشمالي الباقي (فاطمي 1087–91 وامتداد أيوبي)",
      easternNorthTip: "السور الأيوبي الشرقي الباقي — قطاع الدراسة (1176–93)",
      easternParkTip: "السور الأيوبي الشرقي الباقي — حديقة الأزهر (1176–93)",
      citadelTip: "قلعة صلاح الدين الأيوبي — محيط الأسوار المساحي (1176–84)",
      zoomHint: "قرّب الخريطة لعرض أرقام المسح [ # ]",
      touchPanEnable: "تحريك الخريطة",
      touchPanEnableTitle: "تفعيل تحريك الخريطة بإصبع واحد (التمرير بإصبع واحد يحرّك الصفحة حاليًا)",
      touchPanLock: "تمرير الصفحة",
      touchPanLockTitle: "العودة لوضع تمرير الصفحة (يمكن دائمًا استخدام إصبعين للتحريك والتكبير)",
      touchGestureHint: "استخدم إصبعين لتحريك الخريطة، أو اضغط «تحريك الخريطة»",
      footerHtml:
        '<strong>البنية الجغرافية:</strong> مستلهمة من كتاب عياد، ياسر م. <em>القاهرة الإسلامية في خرائط: العثور على الآثار</em> (<em>Islamic Cairo in Maps: Finding the Monuments</em>). القاهرة: دار نشر الجامعة الأمريكية، 2023 (ISBN 978-1-64903-111-2). ' +
        '<strong>المحتوى المعماري:</strong> بهرنس-أبو سيف، دوريس. <em>العمارة الإسلامية في القاهرة: مقدمة</em> (1989). الأرقام داخل <code>[ ]</code> تشير إلى فهرس الآثار الإسلامية بالقاهرة.<br />' +
        '<strong>خرائط الأساس:</strong> Esri World Light Gray Canvas وWorld Topo Map وWorld Imagery (بيانات Esri وOpenStreetMap).'
    }
  };

  const ICONS = {
    arrowBack: '<svg class="icon-sm icon-dir" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>',
    arrowPrev: '<svg class="icon-sm icon-dir" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>',
    arrowNext: '<svg class="icon-sm icon-dir" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>',
    ext: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M14 4h6v6"></path><line x1="20" y1="4" x2="10" y2="14"></line><path d="M18 13v6H5V6h6"></path></svg>',
    chev: '<svg class="select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    walk: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><polyline points="4 17 9 11 14 14 20 7"></polyline><circle cx="4" cy="17" r="1.5" fill="currentColor"></circle><circle cx="20" cy="7" r="1.5" fill="currentColor"></circle></svg>',
    walkLead: '<svg class="arch-dd-lead" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><polyline points="4 17 9 11 14 14 20 7"></polyline><circle cx="4" cy="17" r="1.6" fill="currentColor"></circle><circle cx="20" cy="7" r="1.6" fill="currentColor"></circle></svg>',
    sortLead: '<svg class="arch-dd-lead" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><line x1="5" y1="7" x2="14" y2="7"></line><line x1="5" y1="12" x2="11" y2="12"></line><line x1="5" y1="17" x2="8" y2="17"></line><polyline points="15 14 18 17 21 14"></polyline><line x1="18" y1="7" x2="18" y2="17"></line></svg>',
    panMove: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><line x1="12" y1="4" x2="12" y2="20"></line><line x1="4" y1="12" x2="20" y2="12"></line><polyline points="9 7 12 4 15 7"></polyline><polyline points="9 17 12 20 15 17"></polyline><polyline points="7 9 4 12 7 15"></polyline><polyline points="17 9 20 12 17 15"></polyline></svg>',
    scrollPage: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><line x1="12" y1="4" x2="12" y2="20"></line><polyline points="8 8 12 4 16 8"></polyline><polyline points="8 16 12 20 16 16"></polyline></svg>'
  };

  const BASEMAPS = {
    survey: {
      layers: [
        {
          url: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
          opts: { maxZoom: 19, maxNativeZoom: 16, attribution: "&copy; Esri, HERE, Garmin, OSM" }
        },
        {
          url: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
          opts: { maxZoom: 19, maxNativeZoom: 16 }
        }
      ]
    },
    color: {
      layers: [
        {
          url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
          opts: { maxZoom: 19, maxNativeZoom: 18, attribution: "&copy; Esri, HERE, Garmin, OSM" }
        }
      ]
    },
    satellite: {
      layers: [
        {
          url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          opts: { maxZoom: 19, maxNativeZoom: 18, attribution: "&copy; Esri, Maxar, Earthstar Geographics" }
        }
      ]
    }
  };

  const state = {
    lang: "en",
    sectionId: null,
    eraId: null,
    typeId: "all",
    walkId: null,
    query: "",
    sortBy: "index",
    selectedId: null,
    hoveredId: null,
    basemap: "survey",
    showWalls: true,
    showPlate: false,
    plateLightboxOpen: false,
    touchModeActive: false,
    touchPanUnlocked: false,
    touchToastTimer: null,
    items: [],
    itemMap: new Map(),
    loaded: false,
    loadingPromise: null,
    initialized: false,
    map: null,
    tileLayer: null,
    urbanLayer: null,
    urbanRenderer: null,
    urbanLabelsLayer: null,
    markersLayer: null,
    overlayLayer: null,
    walkLayer: null,
    markersById: new Map(),
    lastZoomMode: null,
    callbacks: {
      onSelectMonument: () => {},
      onSelectSection: () => {},
      onOpenMonument: () => {},
      onOpenTimelineEvent: () => {},
      onQueryChange: () => {}
    }
  };

  function data() {
    return window.CAIRO_MAP_DATA || { SECTIONS: [], TYPOLOGIES: [], WALKS: [], HISTORIC_OVERLAYS: {}, MONUMENTS: {} };
  }

  function t() {
    return UI[state.lang] || UI.en;
  }

  function loc(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.en || "";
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

  function parseIndexNum(indexStr) {
    const m = String(indexStr || "").match(/\d+/);
    return m ? parseInt(m[0], 10) : 9999;
  }

  function shortIndexBadge(indexStr) {
    const m = String(indexStr || "").match(/\d+/);
    return m ? m[0] : "★";
  }

  function parseYear(dateObj) {
    const s = typeof dateObj === "object" ? (dateObj.en || "") : String(dateObj || "");
    const m = s.match(/\d{3,4}/);
    return m ? parseInt(m[0], 10) : 9999;
  }

  function haversineMeters(a, b) {
    const R = 6371000;
    const toRad = d => (d * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const s1 = Math.sin(dLat / 2);
    const s2 = Math.sin(dLng / 2);
    const h = s1 * s1 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * s2 * s2;
    return Math.round(2 * R * Math.asin(Math.sqrt(h)));
  }

  function formatDistance(meters) {
    const ui = t();
    if (meters < 1000) return ui.mDist(Math.max(10, Math.round(meters / 5) * 5));
    return ui.kmDist(meters / 1000);
  }

  function prefersReducedMotion() {
    try {
      return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }

  function getChapters() {
    return (window.CAIRO_MONUMENTS && window.CAIRO_MONUMENTS.CHAPTERS) || [];
  }

  function getSection(id) {
    return data().SECTIONS.find(s => s.id === id) || null;
  }

  function getWalk(id) {
    return data().WALKS.find(w => w.id === id) || null;
  }

  function ensureLoaded() {
    if (state.loaded) return Promise.resolve(state.items);
    if (state.loadingPromise) return state.loadingPromise;

    const monCtrl = window.CAIRO_MONUMENTS;
    if (!monCtrl) return Promise.resolve([]);

    const chapters = getChapters();
    const mapMeta = data().MONUMENTS || {};

    state.loadingPromise = Promise.all(chapters.map(ch => monCtrl.loadChapter(ch.id))).then(results => {
      const merged = [];
      results.forEach((chData, i) => {
        const chMeta = chapters[i];
        (chData.monuments || []).forEach(m => {
          const geo = mapMeta[m.id];
          if (!geo) return;
          const photos = Array.isArray(m.photos) && m.photos.length ? m.photos : (m.photo ? [m.photo] : []);
          const item = {
            id: m.id,
            chapterId: chMeta.id,
            chapterMeta: chMeta,
            section: geo.section,
            lat: geo.lat,
            lng: geo.lng,
            groupType: geo.groupType,
            timelineEventId: geo.timelineEventId || null,
            index: m.index,
            indexNum: parseIndexNum(m.index),
            indexBadge: shortIndexBadge(m.index),
            date: m.date,
            yearNum: parseYear(m.date),
            pageRef: m.pageRef,
            photos,
            drawing: m.drawing || (Array.isArray(m.drawings) && m.drawings[0]) || null,
            en: m.en,
            ar: m.ar
          };
          merged.push(item);
        });
      });
      state.items = merged;
      state.itemMap = new Map(merged.map(it => [it.id, it]));
      state.loaded = true;
      return merged;
    }).catch(err => {
      state.loadingPromise = null;
      throw err;
    });

    return state.loadingPromise;
  }

  function getFilteredItems() {
    const q = normalizeText(state.query.trim());
    const walk = state.walkId ? getWalk(state.walkId) : null;

    if (walk && !q && !state.sectionId && !state.eraId && state.typeId === "all") {
      return walk.stops.map(id => state.itemMap.get(id)).filter(Boolean);
    }

    const list = state.items.filter(it => {
      if (state.sectionId && it.section !== state.sectionId) return false;
      if (state.eraId && it.chapterId !== state.eraId) return false;
      if (state.typeId !== "all" && it.groupType !== state.typeId) return false;
      if (walk && !walk.stops.includes(it.id)) return false;
      if (q) {
        const sec = getSection(it.section);
        const parts = [
          it.index,
          typeof it.date === "object" ? `${it.date.en} ${it.date.ar}` : it.date,
          it.en.title, it.en.subtitle || "", it.en.district, it.en.patron, it.en.typology,
          it.ar.title, it.ar.subtitle || "", it.ar.district, it.ar.patron, it.ar.typology,
          sec ? `${sec.en.title} ${sec.ar.title}` : ""
        ];
        if (!normalizeText(parts.join(" ")).includes(q)) return false;
      }
      return true;
    });

    if (walk) {
      const order = new Map(walk.stops.map((id, i) => [id, i]));
      list.sort((a, b) => (order.get(a.id) ?? 999) - (order.get(b.id) ?? 999));
      return list;
    }

    if (state.sortBy === "date") {
      list.sort((a, b) => a.yearNum - b.yearNum || a.indexNum - b.indexNum);
    } else if (state.sortBy === "north") {
      list.sort((a, b) => b.lat - a.lat || a.lng - b.lng);
    } else {
      list.sort((a, b) => a.indexNum - b.indexNum || a.yearNum - b.yearNum);
    }
    return list;
  }

  function hasActiveFilters() {
    return Boolean(state.sectionId || state.eraId || state.typeId !== "all" || state.walkId || state.query.trim());
  }

  function renderSectionStrip() {
    const strip = document.getElementById("map-section-strip");
    if (!strip) return;
    const ui = t();
    strip.innerHTML = data().SECTIONS.map(sec => {
      const sLoc = sec[state.lang] || sec.en;
      const isActive = state.sectionId === sec.id;
      return `
        <button type="button" class="chapter-tab ${isActive ? "active" : ""}" data-section="${escapeHtml(sec.id)}"
          style="--tab-color:${sec.color};--tab-ink:${sec.ink};--tab-ink-soft:${sec.inkSoft};"
          title="${escapeHtml(isActive ? ui.allSectionsTip : sLoc.desc)}"
          ${isActive ? 'aria-pressed="true"' : 'aria-pressed="false"'}>
          <span class="chapter-tab-top">
            <span class="chapter-tab-num">${escapeHtml(sLoc.num)}</span>
            <span class="chapter-tab-meta">${sec.count}</span>
          </span>
          <span class="chapter-tab-title">${escapeHtml(sLoc.shortTitle)}</span>
        </button>`;
    }).join("");

    strip.querySelectorAll("[data-section]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-section");
        const next = state.sectionId === id ? null : id;
        state.sectionId = next;
        state.walkId = null;
        state.selectedId = null;
        state.callbacks.onSelectSection(next);
        renderSectionStrip();
        renderToolbar();
        renderSidebar();
        renderMarkers();
        renderOverlays();
        renderWalkRoute();
        fitCurrentView();
      });
    });
  }

  function renderStaticCopy() {
    const ui = t();
    const ey = document.getElementById("map-hero-eyebrow");
    const ti = document.getElementById("map-hero-title");
    const su = document.getElementById("map-hero-subtitle");
    if (ey) ey.textContent = ui.eyebrow;
    if (ti) ti.textContent = ui.title;
    if (su) su.textContent = ui.subtitle;

    document.querySelectorAll("[data-basemap]").forEach(btn => {
      const key = btn.getAttribute("data-basemap");
      const labelMap = { survey: ui.basemapSurvey, color: ui.basemapColor, satellite: ui.basemapSatellite };
      btn.textContent = labelMap[key] || key;
      btn.classList.toggle("active", state.basemap === key);
      btn.setAttribute("aria-pressed", String(state.basemap === key));
    });

    const wallsBtn = document.getElementById("map-walls-toggle");
    if (wallsBtn) {
      wallsBtn.textContent = ui.wallsLabel;
      wallsBtn.title = ui.wallsTitle;
      wallsBtn.classList.toggle("active", state.showWalls);
      wallsBtn.setAttribute("aria-pressed", String(state.showWalls));
    }

    const plateBtn = document.getElementById("map-plate-toggle");
    if (plateBtn) {
      plateBtn.textContent = ui.plateLabel;
      plateBtn.title = ui.plateTitle;
      plateBtn.classList.toggle("active", state.showPlate);
      plateBtn.setAttribute("aria-pressed", String(state.showPlate));
    }

    const urban = data().HISTORIC_URBANISM;
    const plateBar = document.getElementById("map-plate-bar");
    if (plateBar && urban) {
      plateBar.classList.toggle("hidden", !state.showPlate);
      const lbl = document.getElementById("map-plate-label");
      if (lbl) lbl.textContent = loc(urban).credit;
      const lf = document.getElementById("map-leg-fatimid");
      if (lf) lf.textContent = ui.legFatimid;
      const lm = document.getElementById("map-leg-mamluk");
      if (lm) lm.textContent = ui.legMamluk;
      const lr = document.getElementById("map-leg-roads");
      if (lr) lr.textContent = ui.legRoads;
      const lgc = document.getElementById("map-leg-cemetery");
      if (lgc) lgc.textContent = ui.legCemetery;
      const lc = document.getElementById("map-leg-canals");
      if (lc) lc.textContent = ui.legCanals;
      const lb = document.getElementById("map-leg-bank");
      if (lb) lb.textContent = ui.legBank;
      const pFit = document.getElementById("map-plate-fit");
      if (pFit) {
        pFit.textContent = ui.plateFitLabel;
        pFit.title = ui.plateFitTitle;
      }
      const pInsp = document.getElementById("map-plate-inspect");
      if (pInsp) {
        pInsp.textContent = ui.plateInspectLabel;
        pInsp.title = ui.plateInspectTitle;
      }
    }

    const fitBtn = document.getElementById("map-fit-btn");
    if (fitBtn) {
      fitBtn.textContent = ui.fitAllLabel;
      fitBtn.title = ui.fitAllTitle;
    }

    const hintEl = document.getElementById("map-zoom-hint");
    if (hintEl) hintEl.textContent = ui.zoomHint;

    syncTouchControls();
  }

  function isCoarseTouchDevice() {
    return typeof window.matchMedia === "function" && window.matchMedia("(hover: none), (pointer: coarse)").matches;
  }

  function hideTouchToast() {
    if (state.touchToastTimer) {
      clearTimeout(state.touchToastTimer);
      state.touchToastTimer = null;
    }
    const toast = document.getElementById("map-touch-toast");
    if (toast) {
      toast.classList.remove("is-visible");
      toast.setAttribute("aria-hidden", "true");
    }
  }

  function showTouchToast() {
    const toast = document.getElementById("map-touch-toast");
    if (!toast) return;
    toast.textContent = t().touchGestureHint;
    toast.classList.add("is-visible");
    toast.setAttribute("aria-hidden", "false");
    if (state.touchToastTimer) clearTimeout(state.touchToastTimer);
    state.touchToastTimer = setTimeout(hideTouchToast, 2200);
  }

  function syncTouchControls() {
    const ui = t();
    const locked = state.touchModeActive && !state.touchPanUnlocked;
    const unlocked = state.touchModeActive && state.touchPanUnlocked;

    const btn = document.getElementById("map-touch-toggle");
    if (btn) {
      btn.classList.toggle("hidden", !state.touchModeActive);
      btn.classList.toggle("active", unlocked);
      btn.setAttribute("aria-pressed", String(unlocked));
      btn.title = unlocked ? ui.touchPanLockTitle : ui.touchPanEnableTitle;
    }
    const iconEl = document.getElementById("map-touch-toggle-icon");
    if (iconEl) iconEl.innerHTML = unlocked ? ICONS.scrollPage : ICONS.panMove;
    const labelEl = document.getElementById("map-touch-toggle-label");
    if (labelEl) labelEl.textContent = unlocked ? ui.touchPanLock : ui.touchPanEnable;

    const stage = document.querySelector(".map-stage");
    if (stage) stage.classList.toggle("is-pan-unlocked", unlocked);

    const container = document.getElementById("cairo-leaflet-map");
    if (container) container.classList.toggle("is-touch-scroll", locked);

    if (state.map && state.map.dragging) {
      if (locked) state.map.dragging.disable();
      else state.map.dragging.enable();
    }

    const toast = document.getElementById("map-touch-toast");
    if (toast && toast.classList.contains("is-visible")) {
      toast.textContent = ui.touchGestureHint;
    }
  }

  function renderToolbar() {
    const bar = document.getElementById("map-toolbar");
    if (!bar) return;
    const ui = t();
    const chapters = getChapters();
    const filtered = getFilteredItems();

    const notes = [];
    if (state.sectionId) {
      const sec = getSection(state.sectionId);
      if (sec) notes.push(loc(sec).shortTitle);
    }
    if (state.eraId) {
      const ch = chapters.find(c => c.id === state.eraId);
      if (ch) notes.push((ch[state.lang] || ch.en).title);
    }
    if (state.typeId !== "all") {
      const tp = data().TYPOLOGIES.find(x => x.id === state.typeId);
      if (tp) notes.push(loc(tp));
    }
    if (state.walkId) {
      const w = getWalk(state.walkId);
      if (w) notes.push(loc(w).title);
    }
    if (state.query.trim()) notes.push(`“${state.query.trim()}”`);

    const eraChipsHtml = chapters.map(ch => {
      const chLoc = ch[state.lang] || ch.en;
      const isActive = state.eraId === ch.id;
      const isDim = state.eraId && !isActive;
      return `<button type="button" class="map-era-chip ${isActive ? "active" : ""} ${isDim ? "dimmed" : ""}" data-era-chip="${escapeHtml(ch.id)}" style="--chip-color:${ch.color};--chip-ink:${ch.ink};" aria-pressed="${String(isActive)}">
        <i style="background:${ch.color};" aria-hidden="true"></i>
        <span>${escapeHtml(chLoc.title)}</span>
      </button>`;
    }).join("");

    const dd = window.CAIRO_DROPDOWN;

    // Live typology counts respecting current section/era/walk/search (excluding typeId itself)
    const q = normalizeText(state.query.trim());
    const activeWalk = state.walkId ? getWalk(state.walkId) : null;
    const baseForCounts = state.items.filter(it => {
      if (state.sectionId && it.section !== state.sectionId) return false;
      if (state.eraId && it.chapterId !== state.eraId) return false;
      if (activeWalk && !activeWalk.stops.includes(it.id)) return false;
      if (q) {
        const sec = getSection(it.section);
        const parts = [
          it.index,
          typeof it.date === "object" ? `${it.date.en} ${it.date.ar}` : it.date,
          it.en.title, it.en.subtitle || "", it.en.district, it.en.patron, it.en.typology,
          it.ar.title, it.ar.subtitle || "", it.ar.district, it.ar.patron, it.ar.typology,
          sec ? `${sec.en.title} ${sec.ar.title}` : ""
        ];
        if (!normalizeText(parts.join(" ")).includes(q)) return false;
      }
      return true;
    });
    const typeCounts = {};
    baseForCounts.forEach(it => {
      typeCounts[it.groupType] = (typeCounts[it.groupType] || 0) + 1;
    });

    const activeTypeObj = state.typeId !== "all" ? data().TYPOLOGIES.find(x => x.id === state.typeId) : null;

    const walkDdHtml = dd.renderHtml({
      id: "walk",
      triggerLabel: activeWalk ? loc(activeWalk).title : ui.allWalks,
      leadIcon: ICONS.walkLead,
      hasValue: Boolean(activeWalk),
      ariaLabel: ui.walkAria,
      items: [
        {
          value: "",
          label: ui.noWalkOption,
          sub: ui.noWalkSub,
          count: state.items.length || 65,
          selected: !activeWalk
        },
        ...data().WALKS.map(w => {
          const wLoc = w[state.lang] || w.en;
          return {
            value: w.id,
            label: wLoc.title,
            sub: `${ui.stopsCount(w.stops.length)} · ${ui.kmUnit(w.distanceKm)}`,
            count: w.stops.length,
            selected: state.walkId === w.id
          };
        })
      ]
    });

    const typeDdHtml = dd.renderHtml({
      id: "type",
      triggerLabel: activeTypeObj ? loc(activeTypeObj) : ui.allTypes,
      leadIcon: dd.FILTER_SVG,
      hasValue: Boolean(activeTypeObj),
      ariaLabel: ui.typeAria,
      items: [
        {
          value: "all",
          label: ui.allTypes,
          count: state.loaded ? baseForCounts.length : 65,
          selected: state.typeId === "all"
        },
        ...data().TYPOLOGIES.map(tp => ({
          value: tp.id,
          label: loc(tp),
          count: state.loaded ? (typeCounts[tp.id] || 0) : "",
          selected: state.typeId === tp.id
        }))
      ]
    });

    bar.innerHTML = `
      <div class="map-toolbar-top">
        <div class="utility-status">
          <span>${ui.showing(filtered.length, state.items.length || 65)}</span>${notes.length ? `<span class="utility-note"> · ${escapeHtml(notes.join(" · "))}</span>` : ""}
        </div>
        <div class="map-toolbar-controls">
          ${walkDdHtml}
          ${typeDdHtml}
          <button id="map-reset-btn" class="reset-btn ${hasActiveFilters() ? "" : "hidden"}" type="button">${escapeHtml(ui.reset)}</button>
        </div>
      </div>
      <div class="map-era-row" role="group" aria-label="Era filter">${eraChipsHtml}</div>
    `;

    bar.querySelectorAll("[data-era-chip]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-era-chip");
        state.eraId = state.eraId === id ? null : id;
        renderToolbar();
        renderSidebar();
        renderMarkers();
      });
    });

    const walkDd = bar.querySelector('[data-dd="walk"]');
    if (walkDd) {
      dd.wireInstance(walkDd, (val) => {
        state.walkId = val || null;
        state.sectionId = null;
        state.eraId = null;
        state.typeId = "all";
        state.selectedId = null;
        renderSectionStrip();
        renderToolbar();
        renderSidebar();
        renderMarkers();
        renderOverlays();
        renderWalkRoute();
        fitCurrentView();
      });
    }

    const typeDd = bar.querySelector('[data-dd="type"]');
    if (typeDd) {
      dd.wireInstance(typeDd, (val) => {
        state.typeId = val || "all";
        renderToolbar();
        renderSidebar();
        renderMarkers();
      });
    }

    const resetBtn = document.getElementById("map-reset-btn");
    if (resetBtn) resetBtn.addEventListener("click", resetAll);
  }

  function renderSidebar() {
    const el = document.getElementById("map-sidebar");
    if (!el) return;

    if (!state.loaded) {
      el.innerHTML = `<div class="map-loading">${escapeHtml(t().loading)}</div>`;
      return;
    }

    if (state.selectedId && state.itemMap.has(state.selectedId)) {
      renderInspector(el, state.itemMap.get(state.selectedId));
      return;
    }

    renderDirectory(el);
  }

  function renderDirectory(el) {
    const ui = t();
    const list = getFilteredItems();
    const walk = state.walkId ? getWalk(state.walkId) : null;

    let walkBannerHtml = "";
    if (walk) {
      const wLoc = walk[state.lang] || walk.en;
      walkBannerHtml = `
        <div class="map-walk-banner">
          <div class="map-walk-head">
            <span class="map-walk-eyebrow">${ICONS.walk}<span>${escapeHtml(ui.stopsCount(walk.stops.length))} · ${escapeHtml(ui.kmUnit(walk.distanceKm))}</span></span>
            <button type="button" class="map-walk-clear" data-clear-walk>${escapeHtml(ui.clearWalk)}</button>
          </div>
          <h3 class="map-walk-title">${escapeHtml(wLoc.title)}</h3>
          <p class="map-walk-desc">${escapeHtml(wLoc.desc)}</p>
          <button type="button" class="map-action-primary" data-start-walk>${escapeHtml(ui.startTour)} ${ICONS.arrowNext}</button>
        </div>`;
    }

    const sortLabels = {
      index: ui.sortIndex,
      date: ui.sortDate,
      north: ui.sortNorth
    };
    const sortBarHtml = walk ? "" : `
      <div class="map-sidebar-head">
        <span class="map-sidebar-count">${ui.showing(list.length, state.items.length)}</span>
        ${window.CAIRO_DROPDOWN.renderHtml({
          id: "sort",
          compact: true,
          triggerLabel: sortLabels[state.sortBy] || ui.sortIndex,
          leadIcon: ICONS.sortLead,
          hasValue: false,
          ariaLabel: ui.sortAria,
          items: [
            { value: "index", label: ui.sortIndex, selected: state.sortBy === "index" },
            { value: "date", label: ui.sortDate, selected: state.sortBy === "date" },
            { value: "north", label: ui.sortNorth, selected: state.sortBy === "north" }
          ]
        })}
      </div>`;

    if (list.length === 0) {
      el.innerHTML = `${walkBannerHtml}${sortBarHtml}
        <div class="map-sidebar-empty">
          <h3>${escapeHtml(ui.emptyTitle)}</h3>
          <p>${escapeHtml(ui.emptyDesc)}</p>
          <button type="button" class="nav-btn" data-map-reset>${escapeHtml(ui.emptyReset)}</button>
        </div>`;
      const rb = el.querySelector("[data-map-reset]");
      if (rb) rb.addEventListener("click", resetAll);
      const cw = el.querySelector("[data-clear-walk]");
      if (cw) cw.addEventListener("click", clearWalk);
      return;
    }

    const rowsHtml = list.map((it, idx) => {
      const d = it[state.lang] || it.en;
      const dateStr = typeof it.date === "object" ? loc(it.date) : it.date;
      const sec = getSection(it.section);
      const secLabel = sec ? loc(sec).shortTitle : "";
      const stopIdx = walk ? walk.stops.indexOf(it.id) + 1 : 0;
      const badgeHtml = stopIdx > 0
        ? `<span class="map-row-stop">${stopIdx}</span>`
        : `<span class="map-row-idx" style="background:${it.chapterMeta.color};color:${it.chapterMeta.ink};">[${escapeHtml(it.indexBadge)}]</span>`;
      return `
        <button type="button" class="map-index-row" data-pick="${escapeHtml(it.id)}" style="--era-color:${it.chapterMeta.color};">
          ${badgeHtml}
          <span class="map-row-body">
            <span class="map-row-title">${escapeHtml(d.title)}</span>
            <span class="map-row-meta">${escapeHtml(dateStr)} · ${escapeHtml(secLabel)}</span>
          </span>
          <span class="map-row-chev" aria-hidden="true">${ICONS.arrowNext}</span>
        </button>`;
    }).join("");

    el.innerHTML = `${walkBannerHtml}${sortBarHtml}<div class="map-index-list" role="list">${rowsHtml}</div>`;

    const sortDd = el.querySelector('[data-dd="sort"]');
    if (sortDd) {
      window.CAIRO_DROPDOWN.wireInstance(sortDd, (val) => {
        state.sortBy = val || "index";
        renderDirectory(el);
      });
    }

    const cw = el.querySelector("[data-clear-walk]");
    if (cw) cw.addEventListener("click", clearWalk);

    const sw = el.querySelector("[data-start-walk]");
    if (sw && walk && walk.stops.length) {
      sw.addEventListener("click", () => selectMonument(walk.stops[0], { fly: true }));
    }

    el.querySelectorAll("[data-pick]").forEach(btn => {
      const id = btn.getAttribute("data-pick");
      btn.addEventListener("pointerenter", () => setHovered(id));
      btn.addEventListener("pointerleave", () => setHovered(null));
      btn.addEventListener("focus", () => setHovered(id));
      btn.addEventListener("blur", () => setHovered(null));
      btn.addEventListener("click", () => selectMonument(id, { fly: true }));
    });
  }

  function renderInspector(el, it) {
    const ui = t();
    const d = it[state.lang] || it.en;
    const dateStr = typeof it.date === "object" ? loc(it.date) : it.date;
    const sec = getSection(it.section);
    const chLoc = it.chapterMeta[state.lang] || it.chapterMeta.en;
    const walk = state.walkId ? getWalk(state.walkId) : null;

    const seqList = walk
      ? walk.stops.map(id => state.itemMap.get(id)).filter(Boolean)
      : getFilteredItems();
    const curPos = seqList.findIndex(x => x.id === it.id);
    const prevItem = curPos > 0 ? seqList[curPos - 1] : null;
    const nextItem = curPos >= 0 && curPos < seqList.length - 1 ? seqList[curPos + 1] : null;

    let heroHtml = "";
    if (it.photos.length) {
      const p = it.photos[0];
      heroHtml = `
        <div class="map-insp-media">
          <img src="${wikimediaThumb(p.src, 500)}" data-orig="${p.src}" alt="${escapeHtml(loc(p.caption) || d.title)}" decoding="async" referrerpolicy="no-referrer" />
        </div>`;
    } else if (it.drawing) {
      heroHtml = `
        <div class="map-insp-media is-drawing">
          <img src="${it.drawing.src}" alt="${escapeHtml(loc(it.drawing.title))}" decoding="async" />
          <span class="map-insp-media-note">${escapeHtml(ui.drawingPreviewLabel)}</span>
        </div>`;
    } else {
      heroHtml = `<div class="map-insp-no-media">${escapeHtml(ui.noPhotosLabel)}</div>`;
    }

    const nearby = state.items
      .filter(other => other.id !== it.id)
      .map(other => ({ item: other, dist: haversineMeters(it, other) }))
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 4);

    const nearbyHtml = nearby.map(({ item: nb, dist }) => {
      const nbD = nb[state.lang] || nb.en;
      return `
        <button type="button" class="map-nearby-item" data-pick="${escapeHtml(nb.id)}">
          <span class="map-nearby-dot" style="background:${nb.chapterMeta.color};" aria-hidden="true"></span>
          <span class="map-nearby-title">${escapeHtml(nbD.title)}</span>
          <span class="map-nearby-dist">${escapeHtml(formatDistance(dist))}</span>
        </button>`;
    }).join("");

    const stopNum = walk ? walk.stops.indexOf(it.id) + 1 : 0;
    const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${it.lat.toFixed(6)},${it.lng.toFixed(6)}`;

    el.innerHTML = `
      <div class="map-inspector" style="--era-color:${it.chapterMeta.color};--era-ink:${it.chapterMeta.ink};--era-text:${it.chapterMeta.text};">
        <div class="map-insp-bar">
          <button type="button" class="map-insp-back" data-back-index>${ICONS.arrowBack}<span>${escapeHtml(ui.backToIndex)}</span></button>
          <div class="map-insp-step">
            <button type="button" class="map-step-btn" data-step="${prevItem ? escapeHtml(prevItem.id) : ""}" ${prevItem ? "" : "disabled"} aria-label="${escapeHtml(ui.prevStop)}">${ICONS.arrowPrev}</button>
            <span class="map-step-pos" dir="ltr">${curPos >= 0 ? `${curPos + 1} / ${seqList.length}` : ""}</span>
            <button type="button" class="map-step-btn" data-step="${nextItem ? escapeHtml(nextItem.id) : ""}" ${nextItem ? "" : "disabled"} aria-label="${escapeHtml(ui.nextStop)}">${ICONS.arrowNext}</button>
          </div>
        </div>
        <div class="map-insp-scroll">
          ${heroHtml}
          <div class="map-insp-body">
            <div class="map-insp-badges">
              ${stopNum > 0 ? `<span class="map-row-stop">${stopNum}</span>` : ""}
              <span class="monument-index">[${escapeHtml(it.index)}]</span>
              <span class="map-insp-date">${escapeHtml(dateStr)}</span>
              ${sec ? `<button type="button" class="map-insp-section" data-jump-section="${escapeHtml(sec.id)}">${escapeHtml(loc(sec).num)} · ${escapeHtml(loc(sec).shortTitle)}</button>` : ""}
            </div>
            <div class="map-insp-era"><i style="background:${it.chapterMeta.color};" aria-hidden="true"></i>${escapeHtml(chLoc.num)} — ${escapeHtml(chLoc.title)}</div>
            <h2 class="map-insp-title">${escapeHtml(d.title)}</h2>
            ${d.subtitle ? `<p class="map-insp-subtitle">${escapeHtml(d.subtitle)}</p>` : ""}
            <p class="map-insp-summary">${escapeHtml(d.summary)}</p>

            <div class="map-insp-actions">
              <button type="button" class="map-action-primary" data-open-dossier>${escapeHtml(ui.openDossier)} ${ICONS.arrowNext}</button>
              ${it.timelineEventId ? `<button type="button" class="map-action-secondary" data-open-timeline="${it.timelineEventId}">${escapeHtml(ui.viewTimeline)} ${ICONS.arrowNext}</button>` : ""}
              <a class="map-action-secondary" href="${gmapsUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.openGoogleMaps)} ${ICONS.ext}</a>
            </div>

            <div class="map-insp-specs">
              <div class="map-spec-cell">
                <div class="spec-label">${escapeHtml(ui.specPatron)}</div>
                <div class="spec-value">${escapeHtml(d.patron)}</div>
              </div>
              <div class="map-spec-cell">
                <div class="spec-label">${escapeHtml(ui.specDistrict)}</div>
                <div class="spec-value">${escapeHtml(d.district)}</div>
              </div>
              <div class="map-spec-cell">
                <div class="spec-label">${escapeHtml(ui.specType)}</div>
                <div class="spec-value">${escapeHtml(d.typology)}</div>
              </div>
              <div class="map-spec-cell">
                <div class="spec-label">${escapeHtml(ui.specMaterials)}</div>
                <div class="spec-value">${escapeHtml(d.materials)}</div>
              </div>
            </div>

            <div class="map-nearby">
              <div class="map-nearby-head">${escapeHtml(ui.nearbyHeading)}</div>
              <div class="map-nearby-list">${nearbyHtml}</div>
            </div>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll("img[data-orig]").forEach(wireImgFallback);

    const backBtn = el.querySelector("[data-back-index]");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        state.selectedId = null;
        state.callbacks.onSelectMonument(null);
        renderSidebar();
        updatePinStates();
      });
    }

    el.querySelectorAll("[data-step]").forEach(btn => {
      const target = btn.getAttribute("data-step");
      if (target) btn.addEventListener("click", () => selectMonument(target, { fly: true }));
    });

    const secBtn = el.querySelector("[data-jump-section]");
    if (secBtn) {
      secBtn.addEventListener("click", () => {
        const sId = secBtn.getAttribute("data-jump-section");
        state.sectionId = sId;
        state.walkId = null;
        state.callbacks.onSelectSection(sId);
        renderSectionStrip();
        renderToolbar();
        renderOverlays();
        renderWalkRoute();
        renderMarkers();
        fitCurrentView();
      });
    }

    const dossierBtn = el.querySelector("[data-open-dossier]");
    if (dossierBtn) {
      dossierBtn.addEventListener("click", () => state.callbacks.onOpenMonument(it.chapterId, it.id));
    }

    const tlBtn = el.querySelector("[data-open-timeline]");
    if (tlBtn) {
      tlBtn.addEventListener("click", () => state.callbacks.onOpenTimelineEvent(Number(tlBtn.getAttribute("data-open-timeline"))));
    }

    el.querySelectorAll("[data-pick]").forEach(btn => {
      const nbId = btn.getAttribute("data-pick");
      btn.addEventListener("pointerenter", () => setHovered(nbId));
      btn.addEventListener("pointerleave", () => setHovered(null));
      btn.addEventListener("click", () => selectMonument(nbId, { fly: true }));
    });
  }

  function ensureMap() {
    if (state.map) return state.map;
    const container = document.getElementById("cairo-leaflet-map");
    if (!container) return null;

    if (!window.L) {
      const ui = t();
      container.innerHTML = `<div class="map-offline"><h3>${escapeHtml(ui.offlineTitle)}</h3><p>${escapeHtml(ui.offlineDesc)}</p></div>`;
      return null;
    }

    const L = window.L;
    const map = L.map(container, {
      center: [30.041, 31.258],
      zoom: 13,
      minZoom: 11,
      maxZoom: 19,
      zoomControl: false,
      preferCanvas: false
    });

    L.control.zoom({ position: "topright" }).addTo(map);

    const urbanPane = map.createPane("historicUrbanPane");
    urbanPane.style.zIndex = "260";

    state.urbanRenderer = L.svg({ pane: "historicUrbanPane" });
    state.urbanLayer = L.layerGroup().addTo(map);
    state.urbanLabelsLayer = L.layerGroup().addTo(map);
    state.overlayLayer = L.layerGroup().addTo(map);
    state.walkLayer = L.layerGroup().addTo(map);
    state.markersLayer = L.layerGroup().addTo(map);
    state.map = map;

    applyBasemap(state.basemap);
    renderHistoricUrbanism();

    map.on("zoomend", () => {
      const mode = map.getZoom() >= 14 ? "badge" : "dot";
      const hint = document.getElementById("map-zoom-hint");
      if (hint) hint.classList.toggle("hidden", mode === "badge");
      if (mode !== state.lastZoomMode) {
        state.lastZoomMode = mode;
        renderMarkers();
      }
      if (state.showPlate) renderUrbanLabels();
    });

    state.lastZoomMode = map.getZoom() >= 14 ? "badge" : "dot";
    const hint = document.getElementById("map-zoom-hint");
    if (hint) hint.classList.toggle("hidden", state.lastZoomMode === "badge");

    renderOverlays();
    renderWalkRoute();
    renderMarkers();

    if (isCoarseTouchDevice()) state.touchModeActive = true;
    syncTouchControls();

    container.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") {
        container.classList.remove("is-touch-scroll");
        if (state.map && state.map.dragging) state.map.dragging.enable();
      } else if (e.pointerType === "touch") {
        state.touchModeActive = true;
        syncTouchControls();
      }
    }, { capture: true, passive: true });

    let singleTouch = null;
    container.addEventListener("touchstart", (e) => {
      if (e.touches.length >= 2) {
        hideTouchToast();
        singleTouch = null;
        return;
      }
      if (e.touches.length === 1 && state.touchModeActive && !state.touchPanUnlocked) {
        const pt = e.touches[0];
        singleTouch = { x: pt.clientX, y: pt.clientY, scrollY: window.scrollY, shown: false };
      } else {
        singleTouch = null;
      }
    }, { passive: true });

    container.addEventListener("touchmove", (e) => {
      if (e.touches.length >= 2) {
        hideTouchToast();
        singleTouch = null;
        return;
      }
      if (!singleTouch || singleTouch.shown || !state.touchModeActive || state.touchPanUnlocked) return;
      const pt = e.touches[0];
      const dx = Math.abs(pt.clientX - singleTouch.x);
      const dy = Math.abs(pt.clientY - singleTouch.y);
      const scrolled = Math.abs(window.scrollY - singleTouch.scrollY) >= 3;
      if ((dx > 16 && dx > dy * 1.15) || (dy > 28 && !scrolled)) {
        singleTouch.shown = true;
        showTouchToast();
      }
    }, { passive: true });

    const clearSingleTouch = () => {
      singleTouch = null;
    };
    container.addEventListener("touchend", clearSingleTouch, { passive: true });
    container.addEventListener("touchcancel", clearSingleTouch, { passive: true });

    return map;
  }

  function applyBasemap(key) {
    state.basemap = BASEMAPS[key] ? key : "survey";
    if (state.map && window.L) {
      const def = BASEMAPS[state.basemap];
      if (state.tileLayer) state.map.removeLayer(state.tileLayer);
      const group = window.L.layerGroup(def.layers.map(l => window.L.tileLayer(l.url, l.opts)));
      state.tileLayer = group.addTo(state.map);
      const container = document.getElementById("cairo-leaflet-map");
      if (container) {
        container.classList.toggle("basemap-survey", state.basemap === "survey");
        container.classList.toggle("basemap-satellite", state.basemap === "satellite");
      }
    }
    document.querySelectorAll("[data-basemap]").forEach(btn => {
      const active = btn.getAttribute("data-basemap") === state.basemap;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    if (state.showPlate) renderHistoricUrbanism();
  }

  function ensureUrbanSvgPatterns(isSat) {
    if (!state.urbanRenderer) return;
    const svg = state.urbanRenderer._container;
    if (!svg) return;
    const ns = "http://www.w3.org/2000/svg";
    let defs = svg.querySelector("defs");
    if (!defs) {
      defs = document.createElementNS(ns, "defs");
      svg.insertBefore(defs, svg.firstChild);
    }
    const mode = isSat ? "sat" : "light";
    if (defs.dataset.mode === mode && defs.querySelector("#pat-fatimid-hatch")) return;
    defs.innerHTML = "";
    defs.dataset.mode = mode;

    const addPattern = (id, size, bgFill, bgOpacity, stroke, strokeW, paths) => {
      const p = document.createElementNS(ns, "pattern");
      p.setAttribute("id", id);
      p.setAttribute("patternUnits", "userSpaceOnUse");
      p.setAttribute("width", String(size));
      p.setAttribute("height", String(size));
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("width", String(size));
      rect.setAttribute("height", String(size));
      rect.setAttribute("fill", bgFill);
      rect.setAttribute("fill-opacity", String(bgOpacity));
      p.appendChild(rect);
      paths.forEach(d => {
        const path = document.createElementNS(ns, "path");
        path.setAttribute("d", d);
        path.setAttribute("stroke", stroke);
        path.setAttribute("stroke-width", String(strokeW));
        path.setAttribute("stroke-linecap", "square");
        p.appendChild(path);
      });
      defs.appendChild(p);
    };

    // Fatimid core: fine cross-hatch echoing Behrens-Abouseif Fig. 1
    addPattern(
      "pat-fatimid-hatch", 8,
      isSat ? "#849271" : "#849271", isSat ? 0.30 : 0.20,
      isSat ? "rgba(255,255,255,0.68)" : "#243327", 0.9,
      [
        "M0 8 L8 0 M-2 2 L2 -2 M6 10 L10 6",
        "M0 0 L8 8 M-2 6 L2 10 M6 -2 L10 2"
      ]
    );
    // Mamluk expansion: clean 45-deg diagonal hatch echoing Fig. 1
    addPattern(
      "pat-mamluk-hatch", 9,
      "#CFCEA2", isSat ? 0.22 : 0.20,
      isSat ? "rgba(232,226,184,0.85)" : "#686740", 1.0,
      ["M0 9 L9 0 M-2 2 L2 -2 M7 11 L11 7"]
    );
    // Historic ponds (birak): horizontal ripple lines
    addPattern(
      "pat-birka-hatch", 8,
      "#365F73", isSat ? 0.38 : 0.20,
      isSat ? "#9ED0E6" : "#365F73", 0.9,
      ["M0 4 L8 4"]
    );
    // Historic cemeteries (al-Qarafa): fine architectural dot stipple
    const cp = document.createElementNS(ns, "pattern");
    cp.setAttribute("id", "pat-cemetery-stipple");
    cp.setAttribute("patternUnits", "userSpaceOnUse");
    cp.setAttribute("width", "10");
    cp.setAttribute("height", "10");
    const crect = document.createElementNS(ns, "rect");
    crect.setAttribute("width", "10");
    crect.setAttribute("height", "10");
    crect.setAttribute("fill", isSat ? "#E8E2B8" : "#8D8468");
    crect.setAttribute("fill-opacity", isSat ? "0.14" : "0.10");
    cp.appendChild(crect);
    [[2.5, 2.5], [7.5, 7.5]].forEach(([cx, cy]) => {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", String(cx));
      c.setAttribute("cy", String(cy));
      c.setAttribute("r", "0.95");
      c.setAttribute("fill", isSat ? "rgba(232,226,184,0.85)" : "#68614D");
      cp.appendChild(c);
    });
    defs.appendChild(cp);
  }

  function applyPatternFill(layer, patternId) {
    const el = layer && layer.getElement && layer.getElement();
    if (el) el.setAttribute("fill", `url(#${patternId})`);
  }

  function renderUrbanLabels() {
    if (!state.map || !state.urbanLabelsLayer || !window.L) return;
    const L = window.L;
    state.urbanLabelsLayer.clearLayers();
    if (!state.showPlate) return;

    const z = state.map.getZoom();
    if (z < 12) return;
    const urban = data().HISTORIC_URBANISM;
    if (!urban || !Array.isArray(urban.labels)) return;

    urban.labels.forEach(lb => {
      if (z < 13 && lb.kind === "subzone") return;
      const text = state.lang === "ar" ? lb.ar : lb.en;
      const icon = L.divIcon({
        className: "map-urban-label-wrap",
        html: `<span class="map-urban-label is-${lb.kind}">${escapeHtml(text)}</span>`,
        iconSize: [0, 0]
      });
      L.marker([lb.lat, lb.lng], {
        icon,
        interactive: false,
        pane: "overlayPane"
      }).addTo(state.urbanLabelsLayer);
    });
  }

  function renderHistoricUrbanism() {
    const urban = data().HISTORIC_URBANISM;
    const plateBtn = document.getElementById("map-plate-toggle");
    const plateBar = document.getElementById("map-plate-bar");
    if (plateBtn) {
      plateBtn.classList.toggle("active", state.showPlate);
      plateBtn.setAttribute("aria-pressed", String(state.showPlate));
    }
    if (plateBar) {
      plateBar.classList.toggle("hidden", !state.showPlate);
    }

    if (!state.map || !state.urbanLayer || !window.L || !urban) return;
    const L = window.L;
    state.urbanLayer.clearLayers();
    if (state.urbanLabelsLayer) state.urbanLabelsLayer.clearLayers();
    if (!state.showPlate) return;

    const renderer = state.urbanRenderer;
    const isSat = state.basemap === "satellite";

    // Historic cemeteries (al-Qarafa stipple)
    (urban.cemeteries || []).forEach(c => {
      const cp = L.polygon(c.coords, {
        renderer,
        color: isSat ? "#E8E2B8" : "#7D765F",
        weight: 1.2,
        opacity: 0.72,
        dashArray: "3 3",
        fillColor: "#8D8468",
        fillOpacity: 0.12,
        interactive: true
      }).bindTooltip(loc(c), { className: "map-tooltip", sticky: true }).addTo(state.urbanLayer);
      applyPatternFill(cp, "pat-cemetery-stipple");
    });

    // Mamluk expansion zones (render beneath Fatimid core)
    (urban.mamlukZones || []).forEach(z => {
      const poly = L.polygon(z.coords, {
        renderer,
        color: isSat ? "#E8E2B8" : "#686740",
        weight: 1.5,
        opacity: 0.85,
        fillColor: "#CFCEA2",
        fillOpacity: 0.25,
        interactive: true
      }).bindTooltip(loc(z), { className: "map-tooltip", sticky: true }).addTo(state.urbanLayer);
      applyPatternFill(poly, "pat-mamluk-hatch");
    });

    // Fatimid walled core
    if (urban.fatimidCity) {
      const fc = L.polygon(urban.fatimidCity.coords, {
        renderer,
        color: isSat ? "#FFFFFF" : "#111315",
        weight: 2,
        opacity: 0.9,
        fillColor: "#849271",
        fillOpacity: 0.28,
        interactive: true
      }).bindTooltip(loc(urban.fatimidCity), { className: "map-tooltip", sticky: true }).addTo(state.urbanLayer);
      applyPatternFill(fc, "pat-fatimid-hatch");
    }

    // Historic ponds (birak)
    (urban.birak || []).forEach(b => {
      const bp = L.polygon(b.coords, {
        renderer,
        color: "#365F73",
        weight: 1.4,
        opacity: 0.9,
        fillColor: "#365F73",
        fillOpacity: 0.24,
        interactive: true
      }).bindTooltip(loc(b), { className: "map-tooltip", sticky: true }).addTo(state.urbanLayer);
      applyPatternFill(bp, "pat-birka-hatch");
    });

    // Ensure SVG <defs> patterns exist right after vector paths attach
    ensureUrbanSvgPatterns(isSat);

    // Historic shifting Nile bed curves (pre-14th c. bank + Bulaq sandbank channel)
    (urban.oldNileChannels || []).forEach(ch => {
      L.polyline(ch.coords, {
        renderer,
        color: "#FFFFFF",
        weight: 4,
        opacity: 0.62,
        interactive: false
      }).addTo(state.urbanLayer);
      L.polyline(ch.coords, {
        renderer,
        color: isSat ? "#9ED0E6" : "#365F73",
        weight: 2,
        opacity: 0.9,
        dashArray: "7 5",
        interactive: true
      }).bindTooltip(loc(ch), { className: "map-tooltip", sticky: true }).addTo(state.urbanLayer);
    });

    // Historic double-line ceremonial roads (matching Behrens-Abouseif Fig. 1 ROAD symbol)
    (urban.historicRoads || []).forEach(rd => {
      L.polyline(rd.coords, {
        renderer,
        color: isSat ? "#111315" : "#111315",
        weight: 4.5,
        opacity: isSat ? 0.9 : 0.85,
        lineCap: "butt",
        lineJoin: "round",
        interactive: false
      }).addTo(state.urbanLayer);
      L.polyline(rd.coords, {
        renderer,
        color: isSat ? "#F7F3E6" : "#FFFFFF",
        weight: 1.7,
        opacity: 0.96,
        lineCap: "butt",
        lineJoin: "round",
        interactive: true
      }).bindTooltip(loc(rd), { className: "map-tooltip", sticky: true }).addTo(state.urbanLayer);
    });

    // Historic canals & pond feeders (al-Khalij al-Misri & al-Khalij al-Nasiri)
    const drawCanal = (obj, weight) => {
      if (!obj) return;
      L.polyline(obj.coords, {
        renderer,
        color: "#FFFFFF",
        weight: weight + 2.5,
        opacity: 0.78,
        lineCap: "round",
        lineJoin: "round",
        interactive: false
      }).addTo(state.urbanLayer);
      L.polyline(obj.coords, {
        renderer,
        color: isSat ? "#78B7D4" : "#365F73",
        weight,
        opacity: 0.95,
        lineCap: "round",
        lineJoin: "round",
        interactive: true
      }).bindTooltip(loc(obj), { className: "map-tooltip", sticky: true }).addTo(state.urbanLayer);
    };
    (urban.canalFeeders || []).forEach(f => drawCanal(f, 1.8));
    drawCanal(urban.khalijMisri, 3.5);
    drawCanal(urban.khalijNasiri, 2.5);

    // Historic canal bridge marker (Qantarat al-Siba')
    if (urban.qantara) {
      const qIcon = L.divIcon({
        className: "map-qantara-wrap",
        html: '<span class="map-qantara-badge" aria-hidden="true">═</span>',
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      });
      L.marker([urban.qantara.lat, urban.qantara.lng], {
        icon: qIcon,
        interactive: true,
        pane: "overlayPane"
      }).bindTooltip(loc(urban.qantara), { className: "map-tooltip", direction: "top" }).addTo(state.urbanLabelsLayer);
    }

    renderUrbanLabels();
  }

  function openPlateLightbox() {
    const urban = data().HISTORIC_URBANISM;
    if (!urban) return;
    const pLoc = loc(urban);
    const backdrop = document.getElementById("lightbox-backdrop");
    const stage = document.getElementById("lightbox-stage");
    const imgEl = document.getElementById("lightbox-img");
    const captionEl = document.getElementById("lightbox-caption");
    const counterEl = document.getElementById("lightbox-counter");
    const creditEl = document.getElementById("lightbox-credit");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (!backdrop || !stage || !imgEl) return;

    stage.classList.add("is-drawing");
    delete imgEl.dataset.orig;
    imgEl.src = urban.fullSrc;
    imgEl.alt = pLoc.title;
    if (captionEl) captionEl.textContent = pLoc.caption;
    if (counterEl) {
      counterEl.textContent = "";
      counterEl.classList.add("hidden");
    }
    if (creditEl) {
      creditEl.textContent = pLoc.credit;
      creditEl.removeAttribute("href");
    }
    if (prevBtn) prevBtn.classList.add("hidden");
    if (nextBtn) nextBtn.classList.add("hidden");

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    state.plateLightboxOpen = true;
  }

  function closePlateLightbox() {
    if (!state.plateLightboxOpen) return;
    state.plateLightboxOpen = false;
    const backdrop = document.getElementById("lightbox-backdrop");
    if (backdrop) backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function drawWallLine(L, coords, color, tooltipText) {
    L.polyline(coords, {
      color: "#FFFFFF",
      weight: 5,
      opacity: 0.72,
      lineCap: "square",
      lineJoin: "miter",
      interactive: false
    }).addTo(state.overlayLayer);
    L.polyline(coords, {
      color,
      weight: 3,
      opacity: 0.92,
      lineCap: "square",
      lineJoin: "miter",
      interactive: true
    }).bindTooltip(tooltipText, { className: "map-tooltip", sticky: true }).addTo(state.overlayLayer);
  }

  function renderOverlays() {
    if (!state.map || !state.overlayLayer || !window.L) return;
    const L = window.L;
    const ui = t();
    state.overlayLayer.clearLayers();

    if (!state.showWalls) return;
    const ov = data().HISTORIC_OVERLAYS || {};

    if (ov.northernWall) {
      drawWallLine(L, ov.northernWall, "#111315", ui.northernWallTip);
    }
    if (Array.isArray(ov.easternAyyubidNorth)) {
      ov.easternAyyubidNorth.forEach(seg => {
        drawWallLine(L, seg, "#686740", ui.easternNorthTip);
      });
    }
    if (ov.easternAyyubidPark) {
      drawWallLine(L, ov.easternAyyubidPark, "#686740", ui.easternParkTip);
    }
    if (ov.citadelPerimeter) {
      L.polygon(ov.citadelPerimeter, {
        color: "#686740",
        weight: 2.5,
        opacity: 0.9,
        fillColor: "#CFCEA2",
        fillOpacity: 0.14,
        interactive: true
      }).bindTooltip(ui.citadelTip, { className: "map-tooltip", sticky: true }).addTo(state.overlayLayer);
    }
  }

  function renderWalkRoute() {
    if (!state.map || !state.walkLayer || !window.L) return;
    const L = window.L;
    state.walkLayer.clearLayers();
    if (!state.walkId) return;

    const walk = getWalk(state.walkId);
    if (!walk) return;
    const coords = walk.stops
      .map(id => state.itemMap.get(id))
      .filter(Boolean)
      .map(it => [it.lat, it.lng]);

    if (coords.length < 2) return;
    L.polyline(coords, {
      color: "#FFFFFF",
      weight: 5,
      opacity: 0.9,
      interactive: false
    }).addTo(state.walkLayer);
    L.polyline(coords, {
      color: "#111315",
      weight: 2.5,
      opacity: 0.95,
      dashArray: "6 6",
      interactive: false
    }).addTo(state.walkLayer);
  }

  function buildPinIcon(it, mode, walkStopNum, isSelected, isHovered, isDimmed) {
    const L = window.L;
    const classes = [];
    if (isSelected) classes.push("is-selected");
    if (isHovered) classes.push("is-hovered");
    if (isDimmed) classes.push("is-dimmed");

    if (walkStopNum > 0) {
      return L.divIcon({
        className: "map-pin-wrap",
        html: `<div class="map-pin-stop ${classes.join(" ")}" style="--era-color:${it.chapterMeta.color};">${walkStopNum}</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });
    }

    if (mode === "badge") {
      const text = it.indexBadge;
      const w = Math.max(26, text.length * 7 + 12);
      return L.divIcon({
        className: "map-pin-wrap",
        html: `<div class="map-pin-badge ${classes.join(" ")}" style="--era-color:${it.chapterMeta.color};--era-ink:${it.chapterMeta.ink};">${escapeHtml(text)}</div>`,
        iconSize: [w, 20],
        iconAnchor: [w / 2, 10]
      });
    }

    return L.divIcon({
      className: "map-pin-wrap",
      html: `<div class="map-pin-dot ${classes.join(" ")}" style="--era-color:${it.chapterMeta.color};"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    });
  }

  function renderMarkers() {
    if (!state.map || !state.markersLayer || !window.L || !state.loaded) return;
    const L = window.L;
    state.markersLayer.clearLayers();
    state.markersById.clear();

    const filtered = getFilteredItems();
    const visibleIds = new Set(filtered.map(it => it.id));
    const walk = state.walkId ? getWalk(state.walkId) : null;
    const mode = state.map.getZoom() >= 14 ? "badge" : "dot";

    state.items.forEach(it => {
      const inFilter = visibleIds.has(it.id);
      if (!walk && !inFilter && state.selectedId !== it.id) return;

      const walkStopNum = walk ? walk.stops.indexOf(it.id) + 1 : 0;
      const isDimmed = Boolean(walk && walkStopNum === 0 && state.selectedId !== it.id);
      const isSelected = state.selectedId === it.id;
      const isHovered = state.hoveredId === it.id;

      const marker = L.marker([it.lat, it.lng], {
        icon: buildPinIcon(it, mode, walkStopNum, isSelected, isHovered, isDimmed),
        zIndexOffset: isSelected ? 1000 : isHovered ? 800 : walkStopNum > 0 ? 500 : (isDimmed ? -200 : 100)
      });

      const d = it[state.lang] || it.en;
      const dateStr = typeof it.date === "object" ? loc(it.date) : it.date;
      const tipHtml = `<strong>[${escapeHtml(it.index)}]</strong> ${escapeHtml(d.title)} <span class="map-tip-date">· ${escapeHtml(dateStr)}</span>`;
      marker.bindTooltip(tipHtml, {
        className: "map-tooltip",
        direction: "top",
        offset: [0, mode === "badge" || walkStopNum > 0 ? -12 : -9]
      });

      marker.on("click", () => selectMonument(it.id, { fly: false }));
      marker.addTo(state.markersLayer);
      state.markersById.set(it.id, marker);
    });
  }

  function updatePinStates() {
    if (!state.map || !state.markersLayer) return;
    renderMarkers();
  }

  function setHovered(id) {
    if (state.hoveredId === id) return;
    const prev = state.hoveredId;
    state.hoveredId = id;

    [prev, id].forEach(targetId => {
      if (!targetId) return;
      const marker = state.markersById.get(targetId);
      const el = marker && marker.getElement();
      if (!el) return;
      const inner = el.firstElementChild;
      if (inner) inner.classList.toggle("is-hovered", targetId === id);
      marker.setZIndexOffset(targetId === state.selectedId ? 1000 : targetId === id ? 800 : 100);
    });
  }

  function selectMonument(id, opts) {
    const o = opts || {};
    if (!id || !state.itemMap.has(id)) {
      state.selectedId = null;
      state.callbacks.onSelectMonument(null);
      renderSidebar();
      updatePinStates();
      return;
    }

    const it = state.itemMap.get(id);
    state.selectedId = id;
    state.callbacks.onSelectMonument(id);
    renderSidebar();
    updatePinStates();

    if (o.fly !== false && state.map) {
      const targetZoom = Math.max(state.map.getZoom(), 16);
      if (prefersReducedMotion()) {
        state.map.setView([it.lat, it.lng], targetZoom, { animate: false });
      } else {
        state.map.flyTo([it.lat, it.lng], targetZoom, { duration: 0.6 });
      }
      if (typeof window.matchMedia === "function" && window.matchMedia("(max-width: 960px)").matches) {
        const ws = document.querySelector(".map-workspace");
        const hdr = document.querySelector(".sticky-header");
        if (ws) {
          const rect = ws.getBoundingClientRect();
          const hdrH = hdr ? hdr.getBoundingClientRect().height : 0;
          if (rect.top < hdrH) {
            window.scrollTo({
              top: Math.max(0, window.scrollY + rect.top - hdrH - 8),
              behavior: prefersReducedMotion() ? "auto" : "smooth"
            });
          }
        }
      }
    }
  }

  function fitCurrentView() {
    if (!state.map || !window.L) return;
    const L = window.L;
    const animate = !prefersReducedMotion();

    if (state.sectionId && !state.walkId) {
      const sec = getSection(state.sectionId);
      if (sec && sec.bounds) {
        state.map.fitBounds(sec.bounds, { padding: [36, 36], maxZoom: 16, animate });
        return;
      }
    }

    const list = getFilteredItems();
    if (list.length === 1) {
      const it = list[0];
      state.map.setView([it.lat, it.lng], 16, { animate });
      return;
    }
    if (list.length > 1) {
      const bounds = L.latLngBounds(list.map(it => [it.lat, it.lng]));
      state.map.fitBounds(bounds, { padding: [44, 44], maxZoom: 16, animate });
      return;
    }
    if (state.items.length) {
      const bounds = L.latLngBounds(state.items.map(it => [it.lat, it.lng]));
      state.map.fitBounds(bounds, { padding: [36, 36], animate });
    }
  }

  function clearWalk() {
    state.walkId = null;
    state.selectedId = null;
    renderToolbar();
    renderSidebar();
    renderWalkRoute();
    renderMarkers();
    fitCurrentView();
  }

  function resetAll() {
    state.sectionId = null;
    state.eraId = null;
    state.typeId = "all";
    state.walkId = null;
    state.query = "";
    state.selectedId = null;
    state.callbacks.onQueryChange("");
    state.callbacks.onSelectSection(null);
    state.callbacks.onSelectMonument(null);
    renderSectionStrip();
    renderToolbar();
    renderSidebar();
    renderOverlays();
    renderWalkRoute();
    renderMarkers();
    fitCurrentView();
  }

  function init(callbacks) {
    if (state.initialized) return;
    state.initialized = true;
    state.callbacks = { ...state.callbacks, ...(callbacks || {}) };

    document.querySelectorAll("[data-basemap]").forEach(btn => {
      btn.addEventListener("click", () => applyBasemap(btn.getAttribute("data-basemap")));
    });

    const wallsBtn = document.getElementById("map-walls-toggle");
    if (wallsBtn) {
      wallsBtn.addEventListener("click", () => {
        state.showWalls = !state.showWalls;
        wallsBtn.classList.toggle("active", state.showWalls);
        wallsBtn.setAttribute("aria-pressed", String(state.showWalls));
        renderOverlays();
      });
    }

    const plateBtn = document.getElementById("map-plate-toggle");
    if (plateBtn) {
      plateBtn.addEventListener("click", () => {
        state.showPlate = !state.showPlate;
        renderHistoricUrbanism();
        if (state.showPlate && state.map && data().HISTORIC_URBANISM) {
          const b = data().HISTORIC_URBANISM.bounds;
          if (!state.map.getBounds().intersects(b)) {
            state.map.fitBounds(b, { padding: [24, 24], animate: !prefersReducedMotion() });
          }
        }
      });
    }

    const plateFit = document.getElementById("map-plate-fit");
    if (plateFit) {
      plateFit.addEventListener("click", () => {
        const urban = data().HISTORIC_URBANISM;
        if (state.map && urban) {
          state.map.fitBounds(urban.bounds, { padding: [24, 24], animate: !prefersReducedMotion() });
        }
      });
    }

    const plateInspect = document.getElementById("map-plate-inspect");
    if (plateInspect) {
      plateInspect.addEventListener("click", openPlateLightbox);
    }

    document.addEventListener("keydown", (e) => {
      if (state.plateLightboxOpen && e.key === "Escape") closePlateLightbox();
    });
    const lbClose = document.getElementById("lightbox-close");
    if (lbClose) lbClose.addEventListener("click", closePlateLightbox);
    const lbBackdrop = document.getElementById("lightbox-backdrop");
    if (lbBackdrop) {
      lbBackdrop.addEventListener("click", (e) => {
        if (e.target.id === "lightbox-backdrop" || e.target.id === "lightbox-stage") closePlateLightbox();
      });
    }

    const fitBtn = document.getElementById("map-fit-btn");
    if (fitBtn) {
      fitBtn.addEventListener("click", () => {
        fitCurrentView();
      });
    }

    const touchToggleBtn = document.getElementById("map-touch-toggle");
    if (touchToggleBtn) {
      touchToggleBtn.addEventListener("click", () => {
        state.touchPanUnlocked = !state.touchPanUnlocked;
        if (state.touchPanUnlocked) hideTouchToast();
        syncTouchControls();
      });
    }

    document.addEventListener("pointerdown", (e) => {
      if (!state.touchModeActive || !state.touchPanUnlocked) return;
      if (e.target && typeof e.target.closest === "function" && e.target.closest(".map-stage")) return;
      state.touchPanUnlocked = false;
      syncTouchControls();
    }, { passive: true });

    renderSectionStrip();
    renderStaticCopy();
    renderToolbar();
  }

  function show(options) {
    const opts = options || {};
    if (opts.lang === "en" || opts.lang === "ar") state.lang = opts.lang;

    renderSectionStrip();
    renderStaticCopy();
    renderToolbar();

    return ensureLoaded().then(() => {
      if ("sectionId" in opts && opts.sectionId !== undefined) {
        state.sectionId = opts.sectionId && getSection(opts.sectionId) ? opts.sectionId : null;
        if (state.sectionId) state.walkId = null;
      }
      if ("monumentId" in opts && opts.monumentId !== undefined) {
        state.selectedId = opts.monumentId && state.itemMap.has(opts.monumentId) ? opts.monumentId : null;
        if (state.selectedId && state.walkId) {
          const w = getWalk(state.walkId);
          if (!w || !w.stops.includes(state.selectedId)) state.walkId = null;
        }
      }

      renderSectionStrip();
      renderToolbar();
      ensureMap();
      renderOverlays();
      renderWalkRoute();
      renderMarkers();
      renderSidebar();

      setTimeout(() => {
        if (!state.map) return;
        state.map.invalidateSize();
        if (state.selectedId && state.itemMap.has(state.selectedId)) {
          const it = state.itemMap.get(state.selectedId);
          state.map.setView([it.lat, it.lng], 16, { animate: false });
        } else {
          fitCurrentView();
        }
      }, 60);
    });
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "ar") return;
    state.lang = lang;
    renderSectionStrip();
    renderStaticCopy();
    renderToolbar();
    if (state.loaded) {
      renderSidebar();
      renderOverlays();
      renderMarkers();
      if (state.showPlate) renderHistoricUrbanism();
    }
  }

  function setQuery(q) {
    state.query = String(q || "");
    if (state.query.trim()) state.selectedId = null;
    renderToolbar();
    if (state.loaded) {
      renderSidebar();
      renderMarkers();
    }
  }

  function getActiveHash() {
    if (state.selectedId) return `#map/${state.selectedId}`;
    if (state.sectionId) return `#map/section/${state.sectionId}`;
    return "#map";
  }

  window.CAIRO_MAP = {
    init,
    show,
    setLang,
    setQuery,
    getQuery: () => state.query,
    getActiveHash,
    getPageTitle: () => t().pageTitle,
    getSearchMeta: (lang) => {
      const u = UI[lang] || UI.en;
      return { placeholder: u.searchPlaceholder, aria: u.searchAria };
    },
    getFooterHtml: (lang) => (UI[lang] || UI.en).footerHtml,
    invalidateSize: () => {
      if (state.map) state.map.invalidateSize();
    }
  };
})();
