<p align="center">
  <img src="docs/img/banner.png" alt="Vestigia Mundi: an atlas of the world heritage we are losing" width="100%">
</p>

<h3 align="center">An atlas of World Heritage in danger, from 1979 to today.</h3>

<p align="center">
  <a href="https://youssef-da.github.io/vestigia-mundi/"><img src="https://img.shields.io/badge/Open_the_atlas-e0482f?style=for-the-badge&logo=googleearth&logoColor=white" alt="Open the atlas"></a>
  <a href="#the-sites"><img src="https://img.shields.io/badge/The_sites-0d0c0a?style=for-the-badge&logo=googlemaps&logoColor=white" alt="The sites"></a>
  <a href="#run-it-locally"><img src="https://img.shields.io/badge/Run_locally-0d0c0a?style=for-the-badge&logo=python&logoColor=white" alt="Run locally"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-0d0c0a?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript">
  <img src="https://img.shields.io/badge/Leaflet-0d0c0a?style=flat-square&logo=leaflet&logoColor=white" alt="Leaflet">
  <img src="https://img.shields.io/badge/Wikimedia_API-0d0c0a?style=flat-square&logo=wikipedia&logoColor=white" alt="Wikimedia API">
  <img src="https://img.shields.io/badge/No_build_step-0d0c0a?style=flat-square" alt="No build step">
  <img src="https://img.shields.io/badge/GitHub_Pages-0d0c0a?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages">
</p>

<p align="center">
  <img src="docs/img/timeline.gif" alt="The timeline plays from 1979 to 2026 and the map fills with sites in danger, mostly across Syria, Iraq, Palestine, Yemen, Libya and Ukraine" width="100%">
</p>

---

**Vestigia Mundi** (Latin for "traces of the world") maps the places UNESCO considers at risk of losing what made them World Heritage in the first place: cities shelled in civil wars, temples blown up on camera, rock art chipped off for collectors, historic centres crowded by towers. It also keeps the other side of the story: the sites that were restored and left the list, and the two that were stripped of their status altogether.

The first phase covers **Europe, the Mediterranean and the Middle East**, the part of the world where the danger list has grown fastest since 2011.

<table>
  <tr>
    <td width="33%" valign="top">
      <h4>Every site, with its history</h4>
      A dossier for each place: when it was inscribed, when it went on the danger list, when it came off, what threatens it, and a short account of what happened. A small lifeline shows those years at a glance.
    </td>
    <td width="33%" valign="top">
      <h4>Forty-seven years in one slider</h4>
      Drag the timeline or press play to watch the list grow, from Kotor after the 1979 earthquake to Syria in 2013, Libya in 2016 and Ukraine in 2023.
    </td>
    <td width="33%" valign="top">
      <h4>Photos with proper credit</h4>
      Each lead photo comes from Wikimedia Commons, and the dossier names its author and licence, fetched live from Commons when it opens.
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="68%"><img src="docs/img/dossier.png" alt="Dossier of the Old City of Sana'a: photo, key dates, lifeline, summary and threats"></td>
    <td width="32%"><img src="docs/img/mobile.png" alt="Dossier of the Historic Centre of Odesa on a phone"></td>
  </tr>
  <tr>
    <td align="center"><sub>Dossier: the Old City of Sana'a</sub></td>
    <td align="center"><sub>On a phone: Odesa</sub></td>
  </tr>
  <tr>
    <td width="68%"><img src="docs/img/year-2005.png" alt="The atlas set to 2005, with only a handful of sites in danger"></td>
    <td width="32%" valign="middle">
      <sub>The same map in 2005. Six sites were in danger across the whole region; today there are 27, and armed conflict is a threat at 24 of them.</sub>
    </td>
  </tr>
</table>

## Reading the map

Each site is drawn with a different shape, so the map still reads without colour.

| Mark | Status | Meaning |
|:---:|---|---|
| <img src="docs/img/glyph-in-danger.svg" width="14" alt=""> | **In danger** | On UNESCO's List of World Heritage in Danger today. |
| <img src="docs/img/glyph-watched.svg" width="14" alt=""> | **Under watch** | UNESCO's advisers asked for it to be listed, but the Committee has not done so (Venice). |
| <img src="docs/img/glyph-recovered.svg" width="14" alt=""> | **Recovered** | Was on the list and came off after conservation work (Dubrovnik, Bam, Bethlehem…). |
| <img src="docs/img/glyph-delisted.svg" width="14" alt=""> | **Delisted** | Lost World Heritage status for good (Dresden in 2009, Liverpool in 2021). |

Filters narrow the map by status, region and threat: armed conflict, looting, development, climate and disaster, neglect and tourism. Press <kbd>/</kbd> to search and <kbd>Esc</kbd> to close a dossier. Every dossier has its own address (`#palmyra`, `#odesa`) and the timeline can be linked to a year (`?year=2005`).

## The sites

<details>
<summary><b>Europe</b> · 8 sites</summary>

| Site | Country | Status | Years |
|---|---|---|---|
| [Historic Centre of Vienna](https://whc.unesco.org/en/list/1033/) | Austria | In danger | since 2017 |
| [Medieval Monuments in Kosovo](https://whc.unesco.org/en/list/724/) | Kosovo | In danger | since 2006 |
| [Kyiv: Saint-Sophia Cathedral and Kyiv-Pechersk Lavra](https://whc.unesco.org/en/list/527/) | Ukraine | In danger | since 2023 |
| [L'viv: the Ensemble of the Historic Centre](https://whc.unesco.org/en/list/865/) | Ukraine | In danger | since 2023 |
| [The Historic Centre of Odesa](https://whc.unesco.org/en/list/1703/) | Ukraine | In danger | since 2023 |
| [Dresden Elbe Valley](https://whc.unesco.org/en/list/1156/) | Germany | Delisted | 2006–2009 |
| [Liverpool – Maritime Mercantile City](https://whc.unesco.org/en/list/1150/) | United Kingdom | Delisted | 2012–2021 |
| [Cologne Cathedral](https://whc.unesco.org/en/list/292/) | Germany | Recovered | 2004–2006 |

</details>

<details>
<summary><b>Mediterranean</b> · 10 sites</summary>

| Site | Country | Status | Years |
|---|---|---|---|
| [Archaeological Site of Cyrene](https://whc.unesco.org/en/list/190/) | Libya | In danger | since 2016 |
| [Archaeological Site of Leptis Magna](https://whc.unesco.org/en/list/183/) | Libya | In danger | since 2016 |
| [Archaeological Site of Sabratha](https://whc.unesco.org/en/list/184/) | Libya | In danger | since 2016 |
| [Rock-Art Sites of Tadrart Acacus](https://whc.unesco.org/en/list/287/) | Libya | In danger | since 2016 |
| [Venice and its Lagoon](https://whc.unesco.org/en/list/394/) | Italy | Under watch | since 2021 |
| [Butrint](https://whc.unesco.org/en/list/570/) | Albania | Recovered | 1997–2005 |
| [Old City of Dubrovnik](https://whc.unesco.org/en/list/95/) | Croatia | Recovered | 1991–1998 |
| [Abu Mena](https://whc.unesco.org/en/list/90/) | Egypt | Recovered | 2001–2025 |
| [Old Town of Ghadamès](https://whc.unesco.org/en/list/362/) | Libya | Recovered | 2016–2025 |
| [Natural and Culturo-Historical Region of Kotor](https://whc.unesco.org/en/list/125/) | Montenegro | Recovered | 1979–2003 |

</details>

<details open>
<summary><b>Middle East</b> · 20 sites</summary>

| Site | Country | Status | Years |
|---|---|---|---|
| [Ashur (Qal'at Sherqat)](https://whc.unesco.org/en/list/1130/) | Iraq | In danger | since 2003 |
| [Hatra](https://whc.unesco.org/en/list/277/) | Iraq | In danger | since 2015 |
| [Samarra Archaeological City](https://whc.unesco.org/en/list/276/) | Iraq | In danger | since 2007 |
| [Rachid Karami International Fair, Tripoli](https://whc.unesco.org/en/list/1702/) | Lebanon | In danger | since 2023 |
| [Battir: Land of Olives and Vines](https://whc.unesco.org/en/list/1492/) | Palestine | In danger | since 2014 |
| [Hebron/Al-Khalil Old Town](https://whc.unesco.org/en/list/1565/) | Palestine | In danger | since 2017 |
| [Saint Hilarion Monastery (Tell Umm Amer)](https://whc.unesco.org/en/danger/) | Palestine (Gaza) | In danger | since 2024 |
| [Old City of Jerusalem and its Walls](https://whc.unesco.org/en/list/148/) | Palestine (occupied East Jerusalem) | In danger | since 1982 |
| [Ancient City of Aleppo](https://whc.unesco.org/en/list/21/) | Syria | In danger | since 2013 |
| [Ancient City of Bosra](https://whc.unesco.org/en/list/22/) | Syria | In danger | since 2013 |
| [Ancient City of Damascus](https://whc.unesco.org/en/list/20/) | Syria | In danger | since 2013 |
| [Ancient Villages of Northern Syria](https://whc.unesco.org/en/list/1348/) | Syria | In danger | since 2013 |
| [Crac des Chevaliers and Qal'at Salah El-Din](https://whc.unesco.org/en/list/1229/) | Syria | In danger | since 2013 |
| [Site of Palmyra](https://whc.unesco.org/en/list/23/) | Syria | In danger | since 2013 |
| [Historic Town of Zabid](https://whc.unesco.org/en/list/611/) | Yemen | In danger | since 2000 |
| [Landmarks of the Ancient Kingdom of Saba, Marib](https://whc.unesco.org/en/list/1700/) | Yemen | In danger | since 2023 |
| [Old City of Sana'a](https://whc.unesco.org/en/list/385/) | Yemen | In danger | since 2015 |
| [Old Walled City of Shibam](https://whc.unesco.org/en/list/192/) | Yemen | In danger | since 2015 |
| [Bam and its Cultural Landscape](https://whc.unesco.org/en/list/1208/) | Iran | Recovered | 2004–2013 |
| [Birthplace of Jesus, Bethlehem](https://whc.unesco.org/en/list/1433/) | Palestine | Recovered | 2012–2019 |

</details>

## How it works

A static site with no server, no keys and no build step.

```
vestigia-mundi/
├── index.html
├── css/style.css          # layout and the archival look
├── js/app.js              # map, filters, timeline and dossiers
├── data/sites.json        # one entry per site
├── assets/mark.svg        # the mark, also used as favicon
├── docs/img/              # README images
└── tools/banner/          # source of the README banner
```

- **Map:** [Leaflet](https://leafletjs.com) over Esri World Imagery, toned down with a CSS filter so the markers carry the colour.
- **Photos:** the lead image of each Wikipedia article, asked for in **a single request** for all sites and cached in the browser for a week. Author and licence come from the Commons API when a dossier opens.
- **Data:** written by hand from UNESCO's [danger list](https://whc.unesco.org/en/danger/) and the decisions of the World Heritage Committee. Each site links to its official UNESCO record.

### Run it locally

```bash
git clone https://github.com/Youssef-Da/vestigia-mundi.git
cd vestigia-mundi
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

### Adding a site

Append an entry to `data/sites.json`:

```json
{
  "id": "palmyra",
  "name": "Site of Palmyra",
  "country": "Syria",
  "region": "middle-east",
  "lat": 34.551, "lon": 38.268,
  "inscribed": 1980,
  "endangered": 2013,
  "status": "in-danger",
  "threats": ["conflict", "looting"],
  "whc": 23,
  "wiki": "Palmyra",
  "summary": "A caravan oasis between Rome and Persia…"
}
```

| Field | |
|---|---|
| `status` | `in-danger`, `watched`, `recovered` or `delisted` |
| `endangered` / `removed` | year it went on and came off the danger list (`removed` is also the year a site was delisted) |
| `watched` | year a site came under watch, for sites that were never listed |
| `whc` | number of the site on [whc.unesco.org](https://whc.unesco.org/en/list/) |
| `wiki` | title of the English Wikipedia article whose lead photo is used |

## Accuracy

The list was last checked on **18 December 2026** against UNESCO's records. The Committee meets once a year, usually in July, and sites move on and off the list at each session. If something here is out of date, [open an issue](https://github.com/Youssef-Da/vestigia-mundi/issues) with a link to the decision.

## Roadmap

- [x] Phase I: Europe, the Mediterranean and the Middle East
- [ ] Phase II: Sub-Saharan Africa
- [ ] Phase III: Asia and the Pacific
- [ ] Phase IV: the Americas
- [ ] Heritage damaged outside the official list: museums, mosques, churches and libraries in war zones
- [ ] Before-and-after comparisons from satellite imagery
- [ ] Spanish and Catalan versions

## Credits

- Data: [UNESCO World Heritage Centre](https://whc.unesco.org/en/danger/)
- Photos: [Wikimedia Commons](https://commons.wikimedia.org) contributors, credited in each dossier
- Imagery: Esri, Maxar, Earthstar Geographics
- Type: Cormorant Garamond, IBM Plex Sans and IBM Plex Mono

<p align="center">
  <img src="assets/mark.svg" width="56" alt=""><br>
  <sub>Made by <a href="https://github.com/Youssef-Da">Youssef-Da</a> · sister project of <a href="https://github.com/Youssef-Da/oculus-mundi">Oculus Mundi</a></sub>
</p>
