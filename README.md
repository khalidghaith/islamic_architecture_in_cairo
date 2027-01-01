# Islamic Architecture in Cairo (632–1952)

A static, zero-dependency, bilingual (**English LTR / Arabic RTL**) interactive chronology, reference plate gallery, and architectural monument guide tracing Cairo from the foundation of al-Fusṭāṭ (641–642) through Ottoman rule (1914), the Khedival period (1867–1914), and the Sultanate & Kingdom of Egypt (1914–1952).

## Primary Source Citation

> Behrens-Abouseif, Doris. *Islamic Architecture in Cairo: An Introduction*. Studies in Islamic Art and Architecture, Supplements to *Muqarnas*, Vol. 3. Leiden & New York: E.J. Brill, 1989 (ISBN 90-04-08677-3); Cairo: The American University in Cairo Press, 1989 (ISBN 977-424-203-3). Chronology: pp. xvii–xviii (entries 1–45; entries 46–54 extend through 1952); Part II: pp. 47–170.

### Note on 1277 (ʿAyn Jālūt)
The chronology preserves the printed entry `1277 — Baybars defeats the Mongols at ʿAyn Jālūt` verbatim from p. xvii, with an inline scholarly note clarifying that historians date the Battle of ʿAyn Jālūt to September 3, 1260 (under Sultan Qutuz, with Baybars leading the vanguard), while 1277 marks Baybars's victory at Elbistan and the year of his death.

## Features

- **Bilingual English / Arabic (RTL):** Instant language toggle across the timeline, plates gallery, and all six monument chapters, persisted via `localStorage` (`cairo_lang_v1`) or selectable via `?lang=en|ar`.
- **Chronology (`index.html`):** 54 chronological entries (events + dynastic spans across `632–1952`) with a sticky two-lane dynastic ruler (including the overlapping Khedivate `1867–1914` and Sultanate & Kingdom `1914–1952`), diacritic-normalized bilingual search, type filters, bookmarks (`localStorage`), 12 inline illustrated reference plates, and a keyboard-navigable detail modal.
- **Seamless Single-Page Architecture:** One persistent black header houses the **Timeline | Monuments | Map** tabs with a smooth sliding active indicator and cross-fading sub-bars (dynastic ruler ↔ chapter strip ↔ geographic map sections). All six chapter datasets load on demand from `monuments/data/*.js` (with preloading on idle/hover), eliminating page reloads while keeping `monuments/*.html` as redirect shims for backward compatibility.
- **Interactive Map Atlas (`map/map-data.js`, `map/map-view.js`, `map/plates/`):** Structured around Yasser M. Ayad's *Islamic Cairo in Maps: Finding the Monuments* (AUC Press, 2023, ISBN 978-1-64903-111-2). Plots all 65 monuments across 6 geographic sections with keyless Esri Survey/Color/Satellite basemaps, surveyed surviving historic walls and Citadel ramparts (OpenStreetMap), a native SVG vector remapping of Behrens-Abouseif's *Fig. 1: Map of Cairo in the early Mamluk period* (1989, p. 4) — cross-hatched Fatimid city, hatched Mamluk expansion zones, OSM Port Saʿīd St. *al-Khalīj* canal, *Khalīj Nāṣirī*, historic *birak* ponds, and pre-14th c. Nile shoreline, with a lightbox link to the original archival scan — plus zoom-responsive Survey Index `[#]` plates, 4 curated walking routes, nearby-monument Haversine distances, and bidirectional links to both the Timeline modal and Monuments dossiers.
- **Cross-Linked Monument Guides:** Matching timeline events and dynastic spans transition directly in-place to `#monuments/<chapter>`, `#monuments/<chapter>/<id>`, or `#map/<id>` with smooth scrolling and highlight feedback.
- **Architectural Dossiers & Lightbox:** Each chapter page uses the shared engine (`monuments/monument-page.js`) and stylesheet (`styles.css`) for chapter navigation, typology filtering, Cairo Survey index search (e.g., `[319]`), multi-photo galleries, spacious architectural drawing stages, and an RTL-aware full-viewport lightbox.

## Monument Guides (Part II, Chapters IV–IX)

Total coverage: **65 bilingual monuments**, **361 verified photographs**, and **31 architectural drawings**.

| Chapter | File | Monuments | Photos | Architectural Drawings |
|---|---|---:|---:|---:|
| Ch. IV: Early Islamic (pp. 47–57) | `monuments/early-islamic.html` | 3 | 20 | 3 (`amr-plan.svg`, `nilometer-section.png`, `ibn-tulun-plan.svg`) |
| Ch. V: Fatimid (pp. 58–77) | `monuments/fatimid.html` | 8 | 50 | 5 (`al-azhar-plan.png`, `al-hakim-reconstruction.svg`, `al-juyushi-plan.svg`, `bab-al-nasr-plan.png`, `al-aqmar-plan.svg`) |
| Ch. VI: Ayyubid (pp. 78–93) | `monuments/ayyubid.html` | 5 | 27 | 2 (`citadel-plan.svg`, `salih-madrasa-plan.svg`) |
| Ch. VII: Bahri Mamluk (pp. 94–132) | `monuments/bahri-mamluk.html` | 17 | 101 | 7 (`qalawun-plan.svg`, `sanjar-al-jawli-plan.svg`, `baybars-jashankir-plan.svg`, `zayn-al-din-yusuf-plan.svg`, `shaykhu-mosque-plan.svg`, `shaykhu-khanqah-plan.svg`, `sultan-hasan-plan.svg`) |
| Ch. VIII: Circassian Mamluk (pp. 133–157) | `monuments/circassian-mamluk.html` | 17 | 92 | 9 (`barquq-plan.svg`, `faraj-barquq-plan.svg`, `inal-plan.svg`, `qaytbay-plan.png`, `qijmas-plan.svg`, `al-ghuri-plan.svg`, `wikala-al-ghuri-plan.png`, `qurqumas-plan.svg`, `khayrbak-plan.svg`) |
| Ch. IX: Ottoman (pp. 158–170) | `monuments/ottoman.html` | 15 | 71 | 5 (`sinan-pasha-plan.svg`, `malika-safiyya-plan.svg`, `uthman-katkhuda-plan.svg`, `muhammad-ali-plan.png`, `muhammad-ali-elevation.png`) |

Three monuments currently have no verified open-licensed Wikimedia Commons photographs (`[561]` Sabil of al-Nāṣir Muḥammad, `[225]` Takiyya of Sulaymān Pasha, and `[210]` Mosque of Ḥasan Pasha Ṭāhir) and display a concise bilingual archival note instead of borrowed imagery.

## Image & Architectural Drawing Credits

Each photographic or archival plate is mapped strictly 1-to-1 to its corresponding monument or historical event:

- **Doris Behrens-Abouseif, *Islamic Architecture in Cairo: An Introduction* (Brill / AUC Press, 1989):** 19 architectural drawings — Fig. 7 (`wikala-al-ghuri-plan.png`, p. 40) plus Figs. 15–17, 19–25, and 27–35 — reproducing original surveys after K. A. C. Creswell (*The Muslim Architecture of Egypt*) and the Egyptian Department of Antiquities.
- **Archnet / Arabic Wikipedia:** Cleaned vector-traced ground plan of the Complex of Sultan Qānṣūh al-Ghūrī (`al-ghuri-plan.svg`, Archnet media 44570 via `Plan_of_Sultan_Al-Ghuri_Complex.jpg`).
- **El-Torky (2018) / Ministry of Awqaf (1983):** Cleaned measured ground plan (`muhammad-ali-plan.png`) and principal façade elevation (`muhammad-ali-elevation.png`) of the Mosque of Muḥammad ʿAlī (`[503]`), from A. A. El-Torky, *Alexandria Engineering Journal* 57(4), `doi:10.1016/j.aej.2018.11.002` (after S. M. Mohammed, *Encyclopedia of Egypt's Mosques*, Ministry of Awqaf, 1983).
- **Wikimedia Commons:** Monument photographs across all six chapters, timeline plates, and the restyled Cairo Citadel vector plan (`GD-EG-Citadelle_du_Caire-map.svg`, CC BY-SA 2.5).
- **Egyptian Ministry of Tourism and Antiquities & Ministry of Culture (`egymonuments.gov.eg`, `mahfouzmuseum.gov.eg`):** Bāb al-Futūḥ, Madrasa & Mausoleum of al-Ṣāliḥ Najm al-Dīn Ayyūb, Complex of Sultan Qānṣūh al-Ghūrī, and Takiyya of Muḥammad Bey Abūʾl-Dhahab (Naguib Mahfouz Museum).
- **CULTNAT (Bibliotheca Alexandrina) & Archival Field Visits:** Mosque of Amīr Yūsuf Āghā al-Ḥīn (`[196]`) and Khān al-Zarākisha (`[351]`), via `islamic.cultnat.org`, Prayer Now historic Cairo archive, and Civilization Lovers (Dr. Muḥammad Ḥamza, 2013).
- **World History Encyclopedia:** *Battle of the Pyramids* (1798), painting by Louis-François Lejeune.
- **Public-Domain Historical Surveys:** *Encyclopaedia Britannica* (1883), Richard Pococke (*A Description of the East*, 1743), Sir Banister Fletcher (*A History of Architecture*), and Karl Baedeker (*Egypt and the Sûdân*, 7th ed., 1914).

## Deploy to GitHub Pages

1. Push the repository contents (`index.html`, `ar-data.js`, `styles.css`, `.nojekyll`, `README.md`, and `monuments/`) to the root of the `main` branch.
2. Go to **Settings → Pages → Build and deployment**.
3. Under **Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Your live site will publish at `https://<your-username>.github.io/islamic_architecture_in_cairo/`.
