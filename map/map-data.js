/* ==========================================================================
   Islamic Architecture in Cairo — Spatial Atlas Dataset (CAIRO_MAP_DATA)
   Structured around Yasser M. Ayad's "Islamic Cairo in Maps: Finding the
   Monuments" (AUC Press, 2023, ISBN 978-1-64903-111-2) and cross-referenced
   1-to-1 with all 65 architectural dossiers and the 54-entry chronology.
   ========================================================================== */

window.CAIRO_MAP_DATA = {
  SECTIONS: [
    {
      id: "al-qahira",
      color: "#849271",
      ink: "#111315",
      inkSoft: "rgba(17, 19, 21, 0.74)",
      text: "#4F5B40",
      count: 21,
      bounds: [[30.0422, 31.2566], [30.0562, 31.2650]],
      en: {
        num: "Sec. I",
        shortTitle: "Walled City",
        title: "Walled City & al-Muʿizz",
        desc: "The Fatimid royal enclosure from Bāb al-Futūḥ and Bāb al-Naṣr down al-Muʿizz Street to Bāb Zuwayla, including Bayn al-Qaṣrayn and al-Azhar."
      },
      ar: {
        num: "القسم 1",
        shortTitle: "القاهرة الفاطمية",
        title: "القاهرة الفاطمية وشارع المعز",
        desc: "المدينة المسوّرة من باب الفتوح وباب النصر عبر شارع المعز وبين القصرين والأزهر حتى باب زويلة."
      }
    },
    {
      id: "darb-citadel",
      color: "#F1CF9F",
      ink: "#111315",
      inkSoft: "rgba(17, 19, 21, 0.74)",
      text: "#84602E",
      count: 15,
      bounds: [[30.0276, 31.2554], [30.0430, 31.2645]],
      en: {
        num: "Sec. II",
        shortTitle: "Darb & Citadel",
        title: "al-Darb al-Aḥmar & Citadel",
        desc: "The grand medieval corridor south of Bāb Zuwayla descending along Bāb al-Wazīr to Midān Ṣalāḥ al-Dīn and the fortified Citadel of Cairo."
      },
      ar: {
        num: "القسم 2",
        shortTitle: "الدرب الأحمر",
        title: "الدرب الأحمر والقلعة",
        desc: "المحور التاريخي الممتد جنوب باب زويلة عبر باب الوزير حتى ميدان صلاح الدين وقلعة القاهرة."
      }
    },
    {
      id: "ibn-tulun-saliba",
      color: "#3E5A43",
      ink: "#FFFFFF",
      inkSoft: "rgba(255, 255, 255, 0.84)",
      text: "#3E5A43",
      count: 11,
      bounds: [[30.0280, 31.2464], [30.0414, 31.2562]],
      en: {
        num: "Sec. III",
        shortTitle: "Ibn Ṭūlūn",
        title: "Ibn Ṭūlūn & al-Ṣalība",
        desc: "The Tulunid hill of Gebel Yashkur, the Mamluk ceremonial spine of al-Ṣalība Street, and the Ottoman cluster of al-Dāwūdiyya."
      },
      ar: {
        num: "القسم 3",
        shortTitle: "ابن طولون",
        title: "ابن طولون وشارع الصليبة",
        desc: "ربوة جبل يشكر الطولونية ومحور شارع الصليبة المملوكي ومنطقة الداودية العثمانية."
      }
    },
    {
      id: "northern-cemetery",
      color: "#E39565",
      ink: "#111315",
      inkSoft: "rgba(17, 19, 21, 0.76)",
      text: "#965127",
      count: 4,
      bounds: [[30.0428, 31.2735], [30.0538, 31.2806]],
      en: {
        num: "Sec. IV",
        shortTitle: "N. Cemetery",
        title: "Northern Cemetery",
        desc: "Qarāfat al-Mamālīk, the desert necropolis east of the walls showcasing monumental Circassian Mamluk khanqahs and carved stone domes."
      },
      ar: {
        num: "القسم 4",
        shortTitle: "القرافة الشمالية",
        title: "القرافة الشمالية (المماليك)",
        desc: "قرافة المماليك شرق الأسوار حيث تتجلى الخانقاوات والقباب الحجرية المنحوتة في العصر الجركسي."
      }
    },
    {
      id: "southern-fustat",
      color: "#CFCEA2",
      ink: "#111315",
      inkSoft: "rgba(17, 19, 21, 0.74)",
      text: "#686740",
      count: 9,
      bounds: [[30.0060, 31.2238], [30.0270, 31.2700]],
      en: {
        num: "Sec. V",
        shortTitle: "South & Fusṭāṭ",
        title: "Southern Cemetery & Fusṭāṭ",
        desc: "From al-Fusṭāṭ and Rawḍa Island's Nilometer across al-Khalīfa and al-Qarāfa al-Ṣughrā to Mashhad al-Juyūshī on the Muqaṭṭam ridge."
      },
      ar: {
        num: "القسم 5",
        shortTitle: "الفسطاط والجنوبية",
        title: "القرافة الجنوبية والفسطاط",
        desc: "من الفسطاط ومقياس الروضة عبر الخليفة والقرافة الصغرى وحتى مشهد الجيوشي فوق جبل المقطم."
      }
    },
    {
      id: "scattered-fabric",
      color: "#CA572B",
      ink: "#FFFFFF",
      inkSoft: "rgba(255, 255, 255, 0.86)",
      text: "#A8431D",
      count: 5,
      bounds: [[30.0415, 31.2280], [30.0665, 31.2732]],
      en: {
        num: "Sec. VI",
        shortTitle: "Urban Fabric",
        title: "Scattered Urban Fabric",
        desc: "Landmark monuments situated outside the primary medieval clusters — in al-Ẓāhir, al-ʿAbbāsiyya, historic Būlāq port, al-Azbakiyya, and Port Saʿīd Street."
      },
      ar: {
        num: "القسم 6",
        shortTitle: "النسيج العمراني",
        title: "معالم النسيج العمراني المتفرقة",
        desc: "آثار رئيسية خارج التجمعات الوسيطة الكثيفة في الظاهر والعباسية وميناء بولاق والأزبكية وشارع بورسعيد."
      }
    }
  ],

  // Surveyed surviving historic fortification geometries from OpenStreetMap
  // (way/29421555, ways 108136651/108136644/1148402570/170311003/473287098,
  // way/29421571, and way/24908286).
  HISTORIC_OVERLAYS: {
    northernWall: [
      [30.05613, 31.26061], [30.05644, 31.26133], [30.05642, 31.26137], [30.05646, 31.26139],
      [30.05607, 31.26223], [30.05606, 31.26226], [30.05601, 31.26237], [30.05582, 31.26280],
      [30.05573, 31.26275], [30.05561, 31.26299], [30.05567, 31.26303], [30.05554, 31.26325],
      [30.05554, 31.26326], [30.05547, 31.26337], [30.05542, 31.26344], [30.05538, 31.26349],
      [30.05531, 31.26360], [30.05454, 31.26462], [30.05430, 31.26491], [30.05426, 31.26496],
      [30.05422, 31.26501], [30.05415, 31.26509], [30.05407, 31.26500], [30.05404, 31.26504],
      [30.05377, 31.26484], [30.05339, 31.26577], [30.05295, 31.26676], [30.05254, 31.26784],
      [30.05249, 31.26798]
    ],
    easternAyyubidNorth: [
      [[30.05244, 31.26818], [30.05206, 31.26962]],
      [[30.05196, 31.26995], [30.05195, 31.27001], [30.05177, 31.27073], [30.05111, 31.27051], [30.05042, 31.27019], [30.04965, 31.26981]],
      [[30.04940, 31.26994], [30.04829, 31.26935], [30.04836, 31.26908], [30.04795, 31.26892], [30.04790, 31.26898]],
      [[30.04712, 31.26845], [30.04759, 31.26876]],
      [[30.04637, 31.26837], [30.04629, 31.26821], [30.04632, 31.26811]]
    ],
    easternAyyubidPark: [
      [30.04479, 31.26720], [30.04449, 31.26684], [30.04408, 31.26625], [30.04368, 31.26563],
      [30.04327, 31.26514], [30.04333, 31.26508], [30.04284, 31.26454], [30.04265, 31.26434],
      [30.04223, 31.26409], [30.04214, 31.26404], [30.04221, 31.26385], [30.04094, 31.26298],
      [30.04069, 31.26277], [30.04040, 31.26251], [30.04038, 31.26252], [30.04006, 31.26229],
      [30.03935, 31.26189], [30.03870, 31.26155], [30.03864, 31.26153], [30.03860, 31.26155],
      [30.03858, 31.26150], [30.03627, 31.26089], [30.03617, 31.26086], [30.03594, 31.26077],
      [30.03535, 31.26067], [30.03528, 31.26065]
    ],
    citadelPerimeter: [
      [30.03111, 31.26131], [30.03117, 31.26104], [30.03101, 31.26095], [30.03109, 31.26077],
      [30.03171, 31.26026], [30.03209, 31.25964], [30.03158, 31.25928], [30.03181, 31.25888],
      [30.03152, 31.25847], [30.03117, 31.25827], [30.03119, 31.25799], [30.03110, 31.25808],
      [30.03097, 31.25795], [30.03088, 31.25827], [30.02997, 31.25797], [30.02993, 31.25809],
      [30.02907, 31.25807], [30.02850, 31.25823], [30.02846, 31.25876], [30.02865, 31.25879],
      [30.02858, 31.25912], [30.02844, 31.25919], [30.02829, 31.25906], [30.02752, 31.25923],
      [30.02751, 31.25973], [30.02694, 31.26007], [30.02690, 31.26057], [30.02656, 31.26132],
      [30.02795, 31.26155], [30.02838, 31.26149], [30.02841, 31.26159], [30.02905, 31.26144],
      [30.02926, 31.26222], [30.02884, 31.26484], [30.03022, 31.26553], [30.03022, 31.26563],
      [30.03066, 31.26566], [30.03101, 31.26589], [30.03124, 31.26628], [30.03130, 31.26614],
      [30.03168, 31.26606], [30.03152, 31.26596], [30.03128, 31.26518], [30.03169, 31.26490],
      [30.03134, 31.26275], [30.03168, 31.26178], [30.03111, 31.26131]
    ]
  },

  // Remapped native vector GIS data derived from Behrens-Abouseif (1989),
  // Fig. 1, p. 4 ("Map of Cairo in the early Mamluk period") and aligned to
  // modern Cairo street geometry (al-Khalij = OSM Port Said Street centerline).
  HISTORIC_URBANISM: {
    fullSrc: "./map/plates/mamluk-cairo-1989-full.jpg",
    bounds: [[30.004, 31.224], [30.073, 31.270]],
    en: {
      title: "Cairo in the Early Mamluk Period",
      credit: "Remapped from Behrens-Abouseif (1989), Fig. 1, p. 4",
      caption: "Fig. 1. Map of Cairo in the early Mamluk period — original archival diagram used as reference for the remapped vector layers (Fatimid core, Mamluk expansion, historic Khalīj canals, birak ponds, and pre-14th c. Nile bank)."
    },
    ar: {
      title: "القاهرة في بدايات العصر المملوكي",
      credit: "مُعاد رسمها عن بهرنس-أبو سيف (1989)، شكل 1، ص 4",
      caption: "شكل 1: خريطة القاهرة في بدايات العصر المملوكي — اللوحة المرجعية الأصلية التي أُعيد إسقاط بياناتها رقميًا (النواة الفاطمية والامتداد المملوكي والخليجان والبرك ومجرى النيل القديم)."
    },
    fatimidCity: {
      coords: [
        [30.0558, 31.2582], [30.0561, 31.2606], [30.0554, 31.2634],
        [30.0542, 31.2650], [30.0525, 31.2675], [30.0492, 31.2662],
        [30.0454, 31.2644], [30.0432, 31.2624], [30.0428, 31.2578],
        [30.0439, 31.2528], [30.0461, 31.2537], [30.0487, 31.2550],
        [30.0512, 31.2563], [30.0541, 31.2572]
      ],
      en: "Fatimid City (al-Qāhira, 969–1169) — Royal walled enclosure bounded west by al-Khalīj (Port Saʿīd St.)",
      ar: "المدينة الفاطمية (القاهرة، 969–1169) — النطاق الملكي المسوّر يحده غربًا الخليج (شارع بورسعيد)"
    },
    mamlukZones: [
      {
        id: "husayniyya",
        coords: [
          [30.0558, 31.2582], [30.0588, 31.2596], [30.0612, 31.2609],
          [30.0638, 31.2623], [30.0642, 31.2652], [30.0615, 31.2668],
          [30.0568, 31.2655], [30.0542, 31.2650], [30.0554, 31.2634],
          [30.0561, 31.2606]
        ],
        en: "Early Mamluk Expansion — al-Ḥusayniyya (north of Bāb al-Futūḥ & Bāb al-Naṣr)",
        ar: "الامتداد المملوكي المبكر — حي الحسينية (شمال باب الفتوح وباب النصر)"
      },
      {
        id: "darb-saliba",
        coords: [
          [30.0439, 31.2528], [30.0428, 31.2578], [30.0432, 31.2624],
          [30.0433, 31.2650], [30.0407, 31.2628], [30.0386, 31.2615],
          [30.0353, 31.2607], [30.0322, 31.2596], [30.0315, 31.2583],
          [30.0291, 31.2581], [30.0274, 31.2550], [30.0274, 31.2485],
          [30.0290, 31.2462], [30.0312, 31.2476], [30.0328, 31.2518],
          [30.0358, 31.2522], [30.0386, 31.2518], [30.0413, 31.2515]
        ],
        en: "Early Mamluk Expansion — al-Darb al-Aḥmar, al-Ṣalība & Ibn Ṭūlūn",
        ar: "الامتداد المملوكي المبكر — الدرب الأحمر والصليبة ومحيط ابن طولون"
      },
      {
        id: "fustat",
        coords: [
          [30.0230, 31.2315], [30.0215, 31.2348], [30.0175, 31.2362],
          [30.0128, 31.2360], [30.0082, 31.2346], [30.0052, 31.2314],
          [30.0068, 31.2294], [30.0125, 31.2305], [30.0185, 31.2308]
        ],
        en: "Early Mamluk Expansion — al-Fusṭāṭ Riverfront (Miṣr al-Qadīma)",
        ar: "الامتداد المملوكي المبكر — واجهة الفسطاط النيلية (مصر القديمة)"
      }
    ],
    khalijMisri: {
      coords: [
        [30.02350, 31.23120], [30.02734, 31.23498], [30.02804, 31.23638],
        [30.03206, 31.24194], [30.03348, 31.24300], [30.03612, 31.24799],
        [30.03903, 31.24988], [30.04131, 31.25147], [30.04357, 31.25259],
        [30.04613, 31.25368], [30.04873, 31.25501], [30.05122, 31.25629],
        [30.05405, 31.25724], [30.05642, 31.25830], [30.05875, 31.25961],
        [30.06123, 31.26087], [30.06382, 31.26234], [30.06524, 31.26305],
        [30.06990, 31.26555], [30.07172, 31.26655]
      ],
      en: "al-Khalīj al-Miṣrī (historic canal, filled 1897 — now Port Saʿīd Street)",
      ar: "الخليج المصري (قناة تاريخية، رُدمت عام 1897 — شارع بورسعيد حاليًا)"
    },
    khalijNasiri: {
      coords: [
        [30.0268, 31.2300], [30.0308, 31.2328], [30.0365, 31.2356],
        [30.0422, 31.2382], [30.0472, 31.2416], [30.0528, 31.2438],
        [30.0582, 31.2464], [30.0628, 31.2508], [30.0652, 31.2565],
        [30.0672, 31.2640]
      ],
      en: "al-Khalīj al-Nāṣirī (excavated 1325 under Sultan al-Nāṣir Muḥammad)",
      ar: "الخليج الناصري (حُفر عام 1325 في عهد السلطان الناصر محمد)"
    },
    oldNileChannels: [
      {
        id: "old-nile-east",
        coords: [
          [30.0245, 31.2302], [30.0335, 31.2334], [30.0425, 31.2358],
          [30.0512, 31.2392], [30.0595, 31.2436], [30.0685, 31.2478],
          [30.0750, 31.2505]
        ],
        en: "Old Nile eastern bank (pre-14th c. shore prior to westward silting that formed Būlāq)",
        ar: "الضفة الشرقية القديمة للنيل (قبل الإطماء الذي كوّن بولاق في القرن 14)"
      },
      {
        id: "old-nile-west",
        coords: [
          [30.0445, 31.2298], [30.0525, 31.2345], [30.0608, 31.2374],
          [30.0695, 31.2368], [30.0755, 31.2355]
        ],
        en: "Old bed of the Nile — former alluvial sandbank channel at Būlāq (Behrens-Abouseif Fig. 1)",
        ar: "مجرى النيل القديم — الذراع الرسوبية السابقة عند بولاق (بهرنس-أبو سيف شكل 1)"
      }
    ],
    historicRoads: [
      {
        id: "qasaba",
        // al-Muizz section traced directly from OSM centerline
        coords: [
          [30.06450, 31.26620], [30.06230, 31.26400], [30.05860, 31.26370],
          [30.05531, 31.26331], [30.05426, 31.26275], [30.05322, 31.26226],
          [30.05179, 31.26183], [30.05083, 31.26157], [30.04938, 31.26115],
          [30.04842, 31.26078], [30.04693, 31.25970], [30.04591, 31.25884],
          [30.04430, 31.25865], [30.04323, 31.25797], [30.04277, 31.25762],
          [30.04050, 31.25720], [30.03720, 31.25640], [30.03380, 31.25460],
          [30.03080, 31.25350], [30.02570, 31.25200], [30.02120, 31.24850],
          [30.01560, 31.24080], [30.01010, 31.23310]
        ],
        en: "al-Qaṣaba / Main Historic Road (al-Ḥusayniyya → al-Muʿizz St. → Bāb Zuwayla → al-Fusṭāṭ)",
        ar: "الشارع الأعظم (القصبة): الحسينية ← شارع المعز ← باب زويلة ← الفسطاط"
      },
      {
        id: "darb-ahmar-road",
        coords: [
          [30.04277, 31.25762], [30.04140, 31.25970], [30.03970, 31.25920],
          [30.03720, 31.25940], [30.03610, 31.26010], [30.03420, 31.25920],
          [30.03220, 31.25760]
        ],
        en: "al-Darb al-Aḥmar & Bāb al-Wazīr Road (Bāb Zuwayla → Citadel)",
        ar: "طريق الدرب الأحمر وباب الوزير (باب زويلة ← القلعة)"
      },
      {
        id: "saliba-road",
        coords: [
          [30.03180, 31.25640], [30.03080, 31.25350], [30.03030, 31.25120],
          [30.02940, 31.24850], [30.02920, 31.24420]
        ],
        en: "al-Ṣalība Street (Citadel → Mosque of Ibn Ṭūlūn → al-Khalīj)",
        ar: "شارع الصليبة (القلعة ← جامع ابن طولون ← الخليج)"
      }
    ],
    canalFeeders: [
      {
        id: "feeder-qarun",
        coords: [[30.03206, 31.24194], [30.03090, 31.24350], [30.02960, 31.24460]],
        en: "Canal feeder to Birkat Qārūn",
        ar: "ترعة مغذية لبركة قارون"
      },
      {
        id: "feeder-nasiriyya",
        coords: [[30.04080, 31.23740], [30.04060, 31.23920]],
        en: "Canal feeder from Khalīj Nāṣirī",
        ar: "ترعة فرعية من الخليج الناصري"
      },
      {
        id: "feeder-bab-al-luq",
        coords: [[30.04580, 31.24060], [30.04560, 31.24220]],
        en: "Canal feeder from Khalīj Nāṣirī",
        ar: "ترعة فرعية من الخليج الناصري"
      }
    ],
    qantara: {
      lat: 30.0324,
      lng: 31.2422,
      en: "Qanṭarat al-Sibāʿ (Bridge of the Lions) — Historic stone bridge crossing al-Khalīj west of Ibn Ṭūlūn",
      ar: "قنطرة السباع — قنطرة حجرية تاريخية تعبر الخليج غرب ابن طولون"
    },
    cemeteries: [
      {
        id: "southern-qarafa",
        coords: [
          [30.0268, 31.2508], [30.0258, 31.2625], [30.0205, 31.2622],
          [30.0102, 31.2602], [30.0105, 31.2555], [30.0188, 31.2512]
        ],
        en: "Southern Cemetery (al-Qarāfa al-Ṣughrā) — Historic necropolis around Imām al-Shāfiʿī",
        ar: "القرافة الجنوبية (القرافة الصغرى) — محيط قبة الإمام الشافعي"
      },
      {
        id: "northern-qarafa",
        coords: [
          [30.0540, 31.2768], [30.0535, 31.2812], [30.0428, 31.2798],
          [30.0425, 31.2736], [30.0485, 31.2742]
        ],
        en: "Northern Cemetery (Qarāfat al-Mamālīk) — Mamluk desert necropolis",
        ar: "القرافة الشمالية (قرافة المماليك)"
      }
    ],
    birak: [
      {
        id: "birkat-al-fil",
        coords: [
          [30.0365, 31.2484], [30.0362, 31.2512], [30.0336, 31.2516],
          [30.0324, 31.2494], [30.0338, 31.2476]
        ],
        en: "Birkat al-Fīl — Historic flood-fed pond ringed by Mamluk palaces (Sayyida Zaynab / al-Ḥilmiyya)",
        ar: "بركة الفيل — بركة موسمية تاريخية أحاطت بها القصور المملوكية (السيدة زينب / الحلمية)"
      },
      {
        id: "birkat-qarun",
        coords: [
          [30.0302, 31.2442], [30.0298, 31.2462], [30.0268, 31.2466],
          [30.0252, 31.2454], [30.0266, 31.2438]
        ],
        en: "Birkat Qārūn — Elongated historic basin immediately west of Mosque of Ibn Ṭūlūn",
        ar: "بركة قارون — بركة تاريخية ممتدة غرب جامع أحمد بن طولون"
      },
      {
        id: "birkat-al-nasiriyya",
        coords: [
          [30.0418, 31.2392], [30.0412, 31.2422],
          [30.0388, 31.2420], [30.0394, 31.2388]
        ],
        en: "Birkat al-Nāṣiriyya — Western flood basin branched from Khalīj Nāṣirī",
        ar: "بركة الناصرية — حوض مائي غربي متفرع من الخليج الناصري"
      },
      {
        id: "birkat-bab-al-luq",
        coords: [
          [30.0468, 31.2418], [30.0464, 31.2446],
          [30.0442, 31.2442], [30.0448, 31.2414]
        ],
        en: "Bāb al-Lūq Basin — Historic pond fed by Khalīj Nāṣirī (west of Abdeen)",
        ar: "بركة باب اللوق — بركة تاريخية متفرعة من الخليج الناصري"
      },
      {
        id: "birkat-al-azbakiyya",
        coords: [
          [30.0536, 31.2468], [30.0536, 31.2502],
          [30.0504, 31.2502], [30.0504, 31.2468]
        ],
        en: "Birkat al-Azbakiyya — Historic pond (now Azbakiyya Gardens, drained 1837–69)",
        ar: "بركة الأزبكية — بركة تاريخية (حديقة الأزبكية حاليًا، جُففت في القرن 19)"
      },
      {
        id: "birkat-al-ratli",
        coords: [
          [30.0680, 31.2598], [30.0682, 31.2624],
          [30.0654, 31.2622], [30.0654, 31.2596]
        ],
        en: "Birkat al-Raṭlī — Northern canal pond along al-Khalīj (al-Ẓāhir / al-Waylī)",
        ar: "بركة الرطلي — بركة شمالية على مسار الخليج (الظاهر / الوايلي)"
      },
      {
        id: "birkat-al-shaykh-qamar",
        coords: [
          [30.0686, 31.2656], [30.0680, 31.2686],
          [30.0644, 31.2684], [30.0650, 31.2654]
        ],
        en: "Eastern Northern Pond — Twin canal basin east of al-Khalīj (al-Waylī)",
        ar: "بركة شرق الخليج الشمالية — بركة مجاورة لبركة الرطلي بالوايلي"
      }
    ],
    labels: [
      { lat: 30.0494, lng: 31.2610, kind: "zone", en: "AL-QĀHIRA", ar: "القاهرة الفاطمية" },
      { lat: 30.0604, lng: 31.2634, kind: "subzone", en: "AL-ḤUSAYNIYYA", ar: "الحسينية" },
      { lat: 30.0364, lng: 31.2564, kind: "subzone", en: "MAMLUK EXPANSION", ar: "الامتداد المملوكي" },
      { lat: 30.0145, lng: 31.2330, kind: "subzone", en: "AL-FUSṬĀṬ", ar: "الفسطاط" },
      { lat: 30.0472, lng: 31.2544, kind: "water", en: "al-Khalīj (Port Saʿīd St.)", ar: "الخليج المصري" },
      { lat: 30.0485, lng: 31.2414, kind: "water", en: "Khalīj Nāṣirī", ar: "الخليج الناصري" },
      { lat: 30.0568, lng: 31.2422, kind: "water", en: "Old Nile Bank", ar: "مجرى النيل القديم" },
      { lat: 30.0596, lng: 31.2508, kind: "subzone", en: "FORMER AL-MAQS", ar: "المقس القديمة" },
      { lat: 30.0345, lng: 31.2496, kind: "water", en: "Birkat al-Fīl", ar: "بركة الفيل" },
      { lat: 30.0276, lng: 31.2452, kind: "water", en: "Birkat Qārūn", ar: "بركة قارون" },
      { lat: 30.0520, lng: 31.2485, kind: "water", en: "Birkat al-Azbakiyya", ar: "بركة الأزبكية" },
      { lat: 30.0618, lng: 31.2332, kind: "subzone", en: "BŪLĀQ", ar: "بولاق" },
      { lat: 30.0185, lng: 31.2566, kind: "subzone", en: "SOUTHERN CEMETERY", ar: "القرافة الجنوبية" },
      { lat: 30.0482, lng: 31.2772, kind: "subzone", en: "NORTHERN CEMETERY", ar: "القرافة الشمالية" },
      { lat: 30.0324, lng: 31.2400, kind: "subzone", en: "Qanṭarat al-Sibāʿ", ar: "قنطرة السباع" }
    ]
  },

  TYPOLOGIES: [
    { id: "mosque", en: "Mosques", ar: "المساجد والجوامع" },
    { id: "madrasa", en: "Madrasas & Khanqahs", ar: "المدارس والخانقاوات" },
    { id: "complex", en: "Funerary Complexes", ar: "المجمعات الجنائزية" },
    { id: "mausoleum", en: "Mausoleums & Shrines", ar: "الأضرحة والمشاهد" },
    { id: "fortification", en: "Walls, Gates & Citadel", ar: "الأسوار والبوابات والقلعة" },
    { id: "commercial", en: "Wikālas & Khāns", ar: "الوكالات والخانات" },
    { id: "domestic", en: "Historic Houses", ar: "البيوت التاريخية" },
    { id: "civic", en: "Civic & Hydraulic", ar: "المنشآت المدنية والمائية" }
  ],

  WALKS: [
    {
      id: "muizz-spine",
      distanceKm: 1.5,
      color: "#111315",
      stops: [
        "badr-gates",
        "al-hakim",
        "al-silahdar",
        "baybars-jashankir",
        "al-aqmar",
        "barquq",
        "nasir-madrasa",
        "qalawun",
        "salih-mausoleum",
        "barsbay",
        "al-ghuri",
        "al-muayyad"
      ],
      en: {
        title: "Al-Muʿizz Royal Spine",
        desc: "A north-to-south walk down historic Cairo's ceremonial avenue from Bāb al-Futūḥ through Bayn al-Qaṣrayn to Bāb Zuwayla."
      },
      ar: {
        title: "محور شارع المعز السلطاني",
        desc: "جولة من الشمال إلى الجنوب عبر الشارع الأعظم من باب الفتوح وبين القصرين حتى باب زويلة."
      }
    },
    {
      id: "darb-citadel-walk",
      distanceKm: 2.2,
      color: "#111315",
      stops: [
        "salih-talai",
        "qijmas",
        "al-maridani",
        "umm-shaban",
        "aqsunqur",
        "khayrbak",
        "iljay-al-yusufi",
        "sultan-hasan",
        "nasir-citadel",
        "muhammad-ali"
      ],
      en: {
        title: "al-Darb al-Aḥmar to Citadel",
        desc: "Follow Bāb al-Wazīr's Mamluk streetscape from the south gate of al-Qāhira up to the royal mosques inside the Citadel."
      },
      ar: {
        title: "من باب زويلة إلى القلعة",
        desc: "مسار عبر الدرب الأحمر وشارع باب الوزير صعودًا إلى مساجد القلعة السلطانية."
      }
    },
    {
      id: "tulun-saliba-walk",
      distanceKm: 1.6,
      color: "#111315",
      stops: [
        "sanjar-al-jawli",
        "ibn-tulun",
        "sarghitmish",
        "azbak-yusufi",
        "shaykhu",
        "qaytbay-sabil",
        "sunqur-sadi"
      ],
      en: {
        title: "Ibn Ṭūlūn & al-Ṣalība",
        desc: "From the 9th-century brick masterpiece on Gebel Yashkur along the Mamluk domes and twin khanqahs of al-Ṣalība Street."
      },
      ar: {
        title: "ابن طولون وشارع الصليبة",
        desc: "من جامع ابن طولون فوق جبل يشكر مرورًا بمدارس وسبل وبيوت الصليبة المملوكية."
      }
    },
    {
      id: "mamluk-desert-walk",
      distanceKm: 1.4,
      color: "#111315",
      stops: [
        "inal",
        "qurqumas",
        "faraj-barquq",
        "qaytbay"
      ],
      en: {
        title: "Mamluk Desert Necropolis",
        desc: "Explore the four grand Circassian Mamluk funerary complexes of the Northern Cemetery, culminating at Sultan Qāytbāy's carved stone dome."
      },
      ar: {
        title: "قرافة المماليك الشمالية",
        desc: "استكشف المجمعات الجنائزية الأربع الكبرى لعصر المماليك الجراكسة وصولًا إلى قبة قايتباي المنحوتة."
      }
    }
  ],

  MONUMENTS: {
    // Early Islamic (3)
    "amr": { chapterId: "early-islamic", section: "southern-fustat", lat: 30.0101, lng: 31.2331, groupType: "mosque", timelineEventId: 5 },
    "nilometer": { chapterId: "early-islamic", section: "southern-fustat", lat: 30.0072, lng: 31.2250, groupType: "civic" },
    "ibn-tulun": { chapterId: "early-islamic", section: "ibn-tulun-saliba", lat: 30.0289, lng: 31.2494, groupType: "mosque", timelineEventId: 12 },

    // Fatimid (8)
    "al-azhar": { chapterId: "fatimid", section: "al-qahira", lat: 30.0457, lng: 31.2627, groupType: "mosque", timelineEventId: 16 },
    "al-hakim": { chapterId: "fatimid", section: "al-qahira", lat: 30.0545, lng: 31.2639, groupType: "mosque", timelineEventId: 17 },
    "al-juyushi": { chapterId: "fatimid", section: "southern-fustat", lat: 30.0220, lng: 31.2685, groupType: "mausoleum" },
    "badr-gates": { chapterId: "fatimid", section: "al-qahira", lat: 30.0553, lng: 31.2634, groupType: "fortification", timelineEventId: 19 },
    "al-aqmar": { chapterId: "fatimid", section: "al-qahira", lat: 30.0517, lng: 31.2619, groupType: "mosque" },
    "sayyida-ruqayya": { chapterId: "fatimid", section: "southern-fustat", lat: 30.0255, lng: 31.2519, groupType: "mausoleum" },
    "yahya-al-shabih": { chapterId: "fatimid", section: "southern-fustat", lat: 30.0120, lng: 31.2584, groupType: "mausoleum" },
    "salih-talai": { chapterId: "fatimid", section: "darb-citadel", lat: 30.0422, lng: 31.2578, groupType: "mosque" },

    // Ayyubid (5)
    "citadel": { chapterId: "ayyubid", section: "darb-citadel", lat: 30.0298, lng: 31.2611, groupType: "fortification", timelineEventId: 26 },
    "imam-shafii": { chapterId: "ayyubid", section: "southern-fustat", lat: 30.0117, lng: 31.2581, groupType: "mausoleum" },
    "salih-madrasa": { chapterId: "ayyubid", section: "al-qahira", lat: 30.0489, lng: 31.2615, groupType: "madrasa" },
    "salih-mausoleum": { chapterId: "ayyubid", section: "al-qahira", lat: 30.0493, lng: 31.2616, groupType: "mausoleum", timelineEventId: 29 },
    "shajar-al-durr": { chapterId: "ayyubid", section: "southern-fustat", lat: 30.0259, lng: 31.2521, groupType: "mausoleum" },

    // Bahri Mamluk (17)
    "baybars": { chapterId: "bahri-mamluk", section: "scattered-fabric", lat: 30.0623, lng: 31.2633, groupType: "mosque" },
    "qalawun": { chapterId: "bahri-mamluk", section: "al-qahira", lat: 30.0495, lng: 31.2610, groupType: "complex" },
    "nasir-madrasa": { chapterId: "bahri-mamluk", section: "al-qahira", lat: 30.0499, lng: 31.2612, groupType: "madrasa" },
    "sanjar-al-jawli": { chapterId: "bahri-mamluk", section: "ibn-tulun-saliba", lat: 30.0297, lng: 31.2473, groupType: "madrasa" },
    "baybars-jashankir": { chapterId: "bahri-mamluk", section: "al-qahira", lat: 30.0516, lng: 31.2638, groupType: "madrasa" },
    "sunqur-sadi": { chapterId: "bahri-mamluk", section: "ibn-tulun-saliba", lat: 30.0331, lng: 31.2539, groupType: "madrasa" },
    "nasir-citadel": { chapterId: "bahri-mamluk", section: "darb-citadel", lat: 30.0292, lng: 31.2609, groupType: "mosque", timelineEventId: 35 },
    "zayn-al-din-yusuf": { chapterId: "bahri-mamluk", section: "southern-fustat", lat: 30.0214, lng: 31.2569, groupType: "madrasa" },
    "nasir-sabil": { chapterId: "bahri-mamluk", section: "al-qahira", lat: 30.0496, lng: 31.2613, groupType: "civic" },
    "al-maridani": { chapterId: "bahri-mamluk", section: "darb-citadel", lat: 30.0397, lng: 31.2592, groupType: "mosque" },
    "aqsunqur": { chapterId: "bahri-mamluk", section: "darb-citadel", lat: 30.0361, lng: 31.2601, groupType: "mosque" },
    "shaykhu": { chapterId: "bahri-mamluk", section: "ibn-tulun-saliba", lat: 30.0306, lng: 31.2531, groupType: "complex" },
    "sarghitmish": { chapterId: "bahri-mamluk", section: "ibn-tulun-saliba", lat: 30.0303, lng: 31.2512, groupType: "madrasa" },
    "sultan-hasan": { chapterId: "bahri-mamluk", section: "darb-citadel", lat: 30.0321, lng: 31.2566, groupType: "complex" },
    "sultaniyya": { chapterId: "bahri-mamluk", section: "southern-fustat", lat: 30.0239, lng: 31.2594, groupType: "mausoleum" },
    "umm-shaban": { chapterId: "bahri-mamluk", section: "darb-citadel", lat: 30.0372, lng: 31.2594, groupType: "madrasa" },
    "iljay-al-yusufi": { chapterId: "bahri-mamluk", section: "darb-citadel", lat: 30.0338, lng: 31.2567, groupType: "madrasa" },

    // Circassian Mamluk (17)
    "barquq": { chapterId: "circassian-mamluk", section: "al-qahira", lat: 30.0503, lng: 31.2614, groupType: "complex" },
    "faraj-barquq": { chapterId: "circassian-mamluk", section: "northern-cemetery", lat: 30.0491, lng: 31.2788, groupType: "complex" },
    "al-muayyad": { chapterId: "circassian-mamluk", section: "al-qahira", lat: 30.0431, lng: 31.2575, groupType: "complex" },
    "barsbay": { chapterId: "circassian-mamluk", section: "al-qahira", lat: 30.0474, lng: 31.2603, groupType: "complex" },
    "inal": { chapterId: "circassian-mamluk", section: "northern-cemetery", lat: 30.0527, lng: 31.2793, groupType: "complex" },
    "qaytbay": { chapterId: "circassian-mamluk", section: "northern-cemetery", lat: 30.0439, lng: 31.2749, groupType: "complex", timelineEventId: 37 },
    "qaytbay-sabil": { chapterId: "circassian-mamluk", section: "ibn-tulun-saliba", lat: 30.0309, lng: 31.2546, groupType: "civic" },
    "ibn-muzhir": { chapterId: "circassian-mamluk", section: "al-qahira", lat: 30.0510, lng: 31.2606, groupType: "mosque" },
    "fadawiyya": { chapterId: "circassian-mamluk", section: "scattered-fabric", lat: 30.0650, lng: 31.2717, groupType: "civic" },
    "azbak-yusufi": { chapterId: "circassian-mamluk", section: "ibn-tulun-saliba", lat: 30.0304, lng: 31.2519, groupType: "mosque" },
    "qijmas": { chapterId: "circassian-mamluk", section: "darb-citadel", lat: 30.0414, lng: 31.2597, groupType: "mosque" },
    "qanibay": { chapterId: "circassian-mamluk", section: "darb-citadel", lat: 30.0323, lng: 31.2579, groupType: "mosque" },
    "al-ghuri": { chapterId: "circassian-mamluk", section: "al-qahira", lat: 30.0461, lng: 31.2599, groupType: "complex", timelineEventId: 38 },
    "wikala-al-ghuri": { chapterId: "circassian-mamluk", section: "al-qahira", lat: 30.0457, lng: 31.2609, groupType: "commercial" },
    "khan-al-zarakisha": { chapterId: "circassian-mamluk", section: "al-qahira", lat: 30.0463, lng: 31.2619, groupType: "commercial" },
    "qurqumas": { chapterId: "circassian-mamluk", section: "northern-cemetery", lat: 30.0518, lng: 31.2786, groupType: "complex" },
    "khayrbak": { chapterId: "circassian-mamluk", section: "darb-citadel", lat: 30.0355, lng: 31.2604, groupType: "complex" },

    // Ottoman (15)
    "sulayman-pasha": { chapterId: "ottoman", section: "darb-citadel", lat: 30.0312, lng: 31.2633, groupType: "mosque" },
    "sulayman-takiyya": { chapterId: "ottoman", section: "darb-citadel", lat: 30.0383, lng: 31.2568, groupType: "madrasa" },
    "mahmud-pasha": { chapterId: "ottoman", section: "darb-citadel", lat: 30.0316, lng: 31.2577, groupType: "mosque" },
    "sinan-pasha": { chapterId: "ottoman", section: "scattered-fabric", lat: 30.0621, lng: 31.2295, groupType: "mosque" },
    "malika-safiyya": { chapterId: "ottoman", section: "ibn-tulun-saliba", lat: 30.0405, lng: 31.2543, groupType: "mosque" },
    "yusuf-agha": { chapterId: "ottoman", section: "scattered-fabric", lat: 30.0429, lng: 31.2524, groupType: "mosque" },
    "al-burdayni": { chapterId: "ottoman", section: "ibn-tulun-saliba", lat: 30.0404, lng: 31.2553, groupType: "mosque" },
    "bayt-al-kritliyya": { chapterId: "ottoman", section: "ibn-tulun-saliba", lat: 30.0284, lng: 31.2507, groupType: "domestic" },
    "bayt-al-suhaymi": { chapterId: "ottoman", section: "al-qahira", lat: 30.0523, lng: 31.2625, groupType: "domestic" },
    "uthman-katkhuda": { chapterId: "ottoman", section: "scattered-fabric", lat: 30.0489, lng: 31.2467, groupType: "mosque" },
    "abul-dhahab": { chapterId: "ottoman", section: "al-qahira", lat: 30.0460, lng: 31.2618, groupType: "mosque" },
    "abul-dhahab-takiyya": { chapterId: "ottoman", section: "al-qahira", lat: 30.0458, lng: 31.2615, groupType: "madrasa" },
    "hasan-pasha-tahir": { chapterId: "ottoman", section: "ibn-tulun-saliba", lat: 30.0322, lng: 31.2499, groupType: "mosque" },
    "al-silahdar": { chapterId: "ottoman", section: "al-qahira", lat: 30.0525, lng: 31.2619, groupType: "mosque" },
    "muhammad-ali": { chapterId: "ottoman", section: "darb-citadel", lat: 30.0286, lng: 31.2597, groupType: "mosque", timelineEventId: 45 }
  }
};
