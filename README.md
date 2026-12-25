<p align="center">
  <a href="https://youssef-da.github.io/vestigia-mundi/"><img src="docs/img/banner.png" alt="Vestigia Mundi, an atlas of heritage in danger: a dark satellite map with red, amber and green marks" width="100%"></a>
</p>

<h3 align="center">Where the world's heritage is being lost, when, why, and who says so.</h3>

<p align="center">
  <a href="https://youssef-da.github.io/vestigia-mundi/"><b>Open the atlas</b></a> ·
  <a href="#what-gets-in">What gets in</a> ·
  <a href="#the-register">The register</a> ·
  <a href="#open-data">Open data</a> ·
  <a href="#found-a-mistake">Found a mistake?</a>
</p>

<p align="center">
  <img src="docs/img/timeline.gif" alt="The timeline plays from 1979 to 2026 while the map fills with sites, densest across Europe, the Middle East and the Sahel" width="100%">
</p>

**Vestigia Mundi** (Latin for "traces of the world") is a map of cities shelled in civil wars, libraries burned on purpose, temples blown up on camera, villages under reservoirs and reefs in water that is too warm. It also keeps the other half of the story: the bridges, mosques and cathedrals that were put back stone by stone, and the sites that left the danger list because someone did the work.

<!-- figures -->
**314 records** in 97 countries and territories, 58 of them on the danger list today, each with its date, its cause and its sources (846 different links). Behind them, as fine dots, the other 1,134 sites of the World Heritage List.
<!-- /figures -->

It runs in the browser with nothing to install and no account.

<table>
  <tr>
    <td width="70%"><img src="docs/img/dossier.png" alt="Dossier of the Old City of Sana'a: photo with its author, key dates, a lifeline, a summary, threats and sources"></td>
    <td width="30%"><img src="docs/img/mobile.png" alt="Dossier of Stari Most, the bridge of Mostar, on a phone"></td>
  </tr>
  <tr>
    <td>Every site has a dossier: dates, a short account, threats, sources, and the author and licence of the photo.</td>
    <td>The same on a phone.</td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%"><img src="docs/img/year-2005.png" alt="The atlas set to the year 2005, with few marks"></td>
    <td width="50%"><img src="docs/img/atlas.png" alt="The atlas in 2026, with marks across Europe, the Middle East, Africa and Asia"></td>
  </tr>
  <tr>
    <td>2005, before the wars in Syria, Libya, Yemen, Ukraine, Sudan and Gaza.</td>
    <td>Today.</td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/img/dossier-virunga.png" alt="Dossier of Virunga National Park, in DR Congo, on the danger list since 1994"></td>
  </tr>
  <tr>
    <td colspan="2">Nature is heritage too. Virunga has been on the danger list since 1994, and more than 200 rangers have died protecting it.</td>
  </tr>
</table>

## Reading the map

Each status has its own shape, so the map can be read without colour.

<!-- legend -->
| | Status | Sites | Meaning |
|:-:|---|--:|---|
| <img src="docs/img/glyph-in-danger.svg" width="16" alt=""> | In danger | 58 | On UNESCO's List of World Heritage in Danger today |
| <img src="docs/img/glyph-watched.svg" width="16" alt=""> | Under watch | 16 | World Heritage for which UNESCO has formally raised the danger list without deciding it |
| <img src="docs/img/glyph-at-risk.svg" width="16" alt=""> | At risk | 16 | Under a documented threat, without that formal warning |
| <img src="docs/img/glyph-damaged.svg" width="16" alt=""> | Damaged | 140 | Damaged or destroyed by a documented event |
| <img src="docs/img/glyph-restored.svg" width="16" alt=""> | Restored | 39 | Damaged or destroyed, then repaired, rebuilt or reopened |
| <img src="docs/img/glyph-recovered.svg" width="16" alt=""> | Recovered | 42 | Taken off the danger list |
| <img src="docs/img/glyph-delisted.svg" width="16" alt=""> | Delisted | 3 | Removed from the World Heritage List |
<!-- /legend -->

Fine dots are the rest of the World Heritage List, and a small number beside a mark means that several sites share that spot until you zoom in. Click a status to see it alone, press <kbd>/</kbd> to search, <kbd>←</kbd> <kbd>→</kbd> to go through the list from an open dossier and <kbd>Esc</kbd> to close it. The address follows what you are looking at, so [`#mostar`](https://youssef-da.github.io/vestigia-mundi/#mostar) or [`?year=2005`](https://youssef-da.github.io/vestigia-mundi/?year=2005) can be shared as they are.

## What gets in

The official part is complete: every site on UNESCO's danger list, every site that ever left it, and the three struck off the World Heritage List altogether.

The rest is a selection, and it will always be one. A place enters when three things are true:

1. **It matters beyond its owner**: a monument, archive, museum, town, landscape or reserve with recognised cultural or natural value.
2. **Something happened that can be dated**: a strike, a fire, an earthquake, a demolition, a dam, or a threat that a competent body has put in writing.
3. **Someone else reported it**: at least one source other than Wikipedia, which the dossier links.

Four habits in the writing:

- **Say who did it when the sources do, and say who claims it when they disagree.** Preah Vihear, the Khan's Palace and Charar-e-Sharief carry both versions.
- **Name places by international law.** Gaza, Hebron and Battir are in Palestine; Bakhchysarai and Chersonese are in Ukraine, under occupation.
- **Work by an occupying power does not count as restoration.** The theatre of Mariupol and the Khan's Palace stay marked as damaged, and their dossiers say what was rebuilt or replaced, and by whom.
- **"Under watch" and "at risk" are different.** The first needs a formal step on the danger list by the World Heritage Committee or its advisers. The second rests on the source in the dossier.

## Where the data comes from

```mermaid
flowchart LR
  U[UNESCO open data<br>and Committee decisions] --> H[heritage.json<br>parts.json]
  U --> S[sites.json<br>written by hand]
  N[Press, NGOs, academic papers<br>Wikipedia, Wikidata] --> S
  H --> C{check.py}
  S --> C
  C --> E[CSV, GeoJSON<br>and the tables below]
  C --> M[The map]
  W[Wikimedia Commons<br>photos and credits] -- when you open it --> M
```

- **World Heritage List**: [UNESCO's open data](https://data.unesco.org), dataset whc001, CC BY-SA 4.0. Dates of the danger list are checked against it by a test.
- **Decisions**: the text of the [World Heritage Committee](https://whc.unesco.org/en/decisions/), up to its 48th session in 2026.
- **Everything outside UNESCO**: the sources in each dossier.
- **Coordinates**: UNESCO's point or the nearest part of a serial site, or Wikipedia's. In the last review the whole register was compared with both, and 26 records moved by more than a kilometre.

### What it cannot tell you

- **It is not a census.** Places with reporters nearby are better covered than places without. In Gaza alone UNESCO had verified damage at 157 sites by February 2026, and this map shows a fraction of them.
- **A point is not a park.** Large reserves are one mark at UNESCO's reference point.
- **"Damaged" covers a wide range**, from broken windows to total loss. The summary says which.
- **Wars go on.** Records describe what the sources said at the review date shown in the atlas.
- **Some links age.** A few newspapers block scripts or ask for a subscription.

## The register

Every record by region, generated from the data. Names open the dossier.

<!-- register -->
<details>
<summary><b>Europe</b>, 67 sites</summary>

| | Site | Country | When |
|:-:|---|---|---|
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Ancient City of Tauric Chersonese and its Chora](https://youssef-da.github.io/vestigia-mundi/#chersonese) | Ukraine (occupied Crimea) | since 2026 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Kyiv: Saint-Sophia Cathedral and Kyiv-Pechersk Lavra](https://youssef-da.github.io/vestigia-mundi/#kyiv) | Ukraine | since 2023 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [L'viv: the Ensemble of the Historic Centre](https://youssef-da.github.io/vestigia-mundi/#lviv) | Ukraine | since 2023 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Medieval Monuments in Kosovo](https://youssef-da.github.io/vestigia-mundi/#kosovo) | Kosovo | since 2006 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Roșia Montană Mining Landscape](https://youssef-da.github.io/vestigia-mundi/#rosia-montana) | Romania | since 2021 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [The Historic Centre of Odesa](https://youssef-da.github.io/vestigia-mundi/#odesa) | Ukraine | since 2023 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Historic Centre of Saint Petersburg](https://youssef-da.github.io/vestigia-mundi/#st-petersburg) | Russia | since 2007 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Ohrid Region](https://youssef-da.github.io/vestigia-mundi/#ohrid) | Albania, North Macedonia | since 2016 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Tower of London](https://youssef-da.github.io/vestigia-mundi/#tower-of-london) | United Kingdom | since 2005 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Western Caucasus](https://youssef-da.github.io/vestigia-mundi/#western-caucasus) | Russia | since 2012 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Český Krumlov](https://youssef-da.github.io/vestigia-mundi/#cesky-krumlov) | Czechia | since 2011 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Doñana](https://youssef-da.github.io/vestigia-mundi/#donana) | Spain | since 2020 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Skara Brae](https://youssef-da.github.io/vestigia-mundi/#skara-brae) | United Kingdom | since 2019 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Aghdam Mosque](https://youssef-da.github.io/vestigia-mundi/#agdam-mosque) | Azerbaijan (Aghdam) | 1993 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Amatrice](https://youssef-da.github.io/vestigia-mundi/#amatrice) | Italy | 2016 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Armenian cemetery of Julfa](https://youssef-da.github.io/vestigia-mundi/#julfa-cemetery) | Azerbaijan (Nakhchivan) | 1998 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Askania-Nova](https://youssef-da.github.io/vestigia-mundi/#askania-nova) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Børsen](https://youssef-da.github.io/vestigia-mundi/#borsen) | Denmark | 2024 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Church of the Ascension, Lukianivka](https://youssef-da.github.io/vestigia-mundi/#lukianivka-church) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Château de Lunéville](https://youssef-da.github.io/vestigia-mundi/#luneville) | France | 2003 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Clandon Park](https://youssef-da.github.io/vestigia-mundi/#clandon) | United Kingdom | 2015 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Derzhprom](https://youssef-da.github.io/vestigia-mundi/#derzhprom) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Dormition Cathedral](https://youssef-da.github.io/vestigia-mundi/#kharkiv-dormition) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [General Staff Building](https://youssef-da.github.io/vestigia-mundi/#belgrade-general-staff) | Serbia | 1999 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Ghazanchetsots Cathedral](https://youssef-da.github.io/vestigia-mundi/#ghazanchetsots) | Azerbaijan (Shusha) | 2020 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Glasgow School of Art (Mackintosh Building)](https://youssef-da.github.io/vestigia-mundi/#glasgow-school-art) | United Kingdom | 2018 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Historical Archive of Cologne](https://youssef-da.github.io/vestigia-mundi/#cologne-archive) | Germany | 2009 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [House of Polina Raiko](https://youssef-da.github.io/vestigia-mundi/#polina-raiko) | Ukraine | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Hryhorii Skovoroda Literary Memorial Museum](https://youssef-da.github.io/vestigia-mundi/#skovoroda-museum) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Ivankiv Historical and Local History Museum](https://youssef-da.github.io/vestigia-mundi/#ivankiv-museum) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Khanenko Museum](https://youssef-da.github.io/vestigia-mundi/#khanenko) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Kherson Art Museum](https://youssef-da.github.io/vestigia-mundi/#kherson-art) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Kherson Local History Museum](https://youssef-da.github.io/vestigia-mundi/#kherson-history) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Krásna Hôrka Castle](https://youssef-da.github.io/vestigia-mundi/#krasna-horka) | Slovakia | 2012 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Kuindzhi Art Museum](https://youssef-da.github.io/vestigia-mundi/#kuindzhi) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Kyiv City Teacher's House](https://youssef-da.github.io/vestigia-mundi/#teachers-house) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Las Médulas](https://youssef-da.github.io/vestigia-mundi/#medulas) | Spain | 2025 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Mariupol Drama Theatre](https://youssef-da.github.io/vestigia-mundi/#mariupol-theatre) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Palace of the Crimean Khans](https://youssef-da.github.io/vestigia-mundi/#khans-palace) | Ukraine (occupied Crimea) | 2017 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Sviatohirsk Lavra](https://youssef-da.github.io/vestigia-mundi/#sviatohirsk) | Ukraine | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Sycamore Gap](https://youssef-da.github.io/vestigia-mundi/#sycamore-gap) | United Kingdom | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Tigranakert of Artsakh](https://youssef-da.github.io/vestigia-mundi/#tigranakert) | Azerbaijan (Aghdam) | 2020 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Vondelkerk](https://youssef-da.github.io/vestigia-mundi/#vondelkerk) | Netherlands | 2026 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Zagreb Cathedral](https://youssef-da.github.io/vestigia-mundi/#zagreb) | Croatia | 2020 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Aladža Mosque](https://youssef-da.github.io/vestigia-mundi/#aladza) | Bosnia and Herzegovina | 1992, back in 2019 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Basilica of Saint Benedict](https://youssef-da.github.io/vestigia-mundi/#norcia) | Italy | 2016, back in 2025 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Chapel of the Holy Shroud](https://youssef-da.github.io/vestigia-mundi/#shroud-chapel) | Italy | 1997, back in 2018 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Cutty Sark](https://youssef-da.github.io/vestigia-mundi/#cutty-sark) | United Kingdom | 2007, back in 2012 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Duchess Anna Amalia Library](https://youssef-da.github.io/vestigia-mundi/#anna-amalia) | Germany | 2004, back in 2007 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Fantoft Stave Church](https://youssef-da.github.io/vestigia-mundi/#fantoft) | Norway | 1992, back in 1997 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Ferhat Pasha Mosque](https://youssef-da.github.io/vestigia-mundi/#ferhadija) | Bosnia and Herzegovina | 1993, back in 2016 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Kapellbrücke](https://youssef-da.github.io/vestigia-mundi/#kapellbrucke) | Switzerland | 1993, back in 1994 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Nantes Cathedral](https://youssef-da.github.io/vestigia-mundi/#nantes) | France | 2020, back in 2025 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Notre-Dame de Paris](https://youssef-da.github.io/vestigia-mundi/#notre-dame) | France | 2019, back in 2024 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Stari Most](https://youssef-da.github.io/vestigia-mundi/#mostar) | Bosnia and Herzegovina | 1993, back in 2004 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Trinity Cathedral](https://youssef-da.github.io/vestigia-mundi/#trinity-spb) | Russia | 2006, back in 2010 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Vijećnica](https://youssef-da.github.io/vestigia-mundi/#vijecnica) | Bosnia and Herzegovina | 1992, back in 2014 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Cologne Cathedral](https://youssef-da.github.io/vestigia-mundi/#cologne) | Germany | 2004 to 2006 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Gelati Monastery (formerly Bagrati Cathedral and Gelati)](https://youssef-da.github.io/vestigia-mundi/#bagrati-gelati) | Georgia | 2010 to 2017 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Historic Centre of Vienna](https://youssef-da.github.io/vestigia-mundi/#vienna) | Austria | 2017 to 2026 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Historical Monuments of Mtskheta](https://youssef-da.github.io/vestigia-mundi/#mtskheta) | Georgia | 2009 to 2016 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Plitvice Lakes National Park](https://youssef-da.github.io/vestigia-mundi/#plitvice) | Croatia | 1992 to 1997 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Srebarna Nature Reserve](https://youssef-da.github.io/vestigia-mundi/#srebarna) | Bulgaria | 1992 to 2003 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Walled City of Baku](https://youssef-da.github.io/vestigia-mundi/#baku) | Azerbaijan | 2003 to 2009 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Wieliczka Salt Mine](https://youssef-da.github.io/vestigia-mundi/#wieliczka) | Poland | 1989 to 1998 |
| <img src="docs/img/glyph-delisted.svg" width="12" alt="Delisted"> | [Dresden Elbe Valley](https://youssef-da.github.io/vestigia-mundi/#dresden) | Germany | delisted in 2009 |
| <img src="docs/img/glyph-delisted.svg" width="12" alt="Delisted"> | [Liverpool – Maritime Mercantile City](https://youssef-da.github.io/vestigia-mundi/#liverpool) | United Kingdom | delisted in 2021 |

</details>

<details>
<summary><b>Mediterranean</b>, 31 sites</summary>

| | Site | Country | When |
|:-:|---|---|---|
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Archaeological Site of Cyrene](https://youssef-da.github.io/vestigia-mundi/#cyrene) | Libya | since 2016 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Archaeological Site of Leptis Magna](https://youssef-da.github.io/vestigia-mundi/#leptis) | Libya | since 2016 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Archaeological Site of Sabratha](https://youssef-da.github.io/vestigia-mundi/#sabratha) | Libya | since 2016 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Rock-Art Sites of Tadrart Acacus](https://youssef-da.github.io/vestigia-mundi/#acacus) | Libya | since 2016 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Venice and its Lagoon](https://youssef-da.github.io/vestigia-mundi/#venice) | Italy | since 2021 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Kasbah of Algiers](https://youssef-da.github.io/vestigia-mundi/#kasbah-algiers) | Algeria | since 2008 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Katapola and Ancient Minoa](https://youssef-da.github.io/vestigia-mundi/#minoa-amorgos) | Greece | since 2026 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Allianoi](https://youssef-da.github.io/vestigia-mundi/#allianoi) | Turkey | 2010 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Antakya Synagogue](https://youssef-da.github.io/vestigia-mundi/#antakya-synagogue) | Turkey | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Azure Window](https://youssef-da.github.io/vestigia-mundi/#azure-window) | Malta | 2017 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [City of the Dead](https://youssef-da.github.io/vestigia-mundi/#cairo-necropolis) | Egypt | 2020 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Gaziantep Castle](https://youssef-da.github.io/vestigia-mundi/#gaziantep-castle) | Turkey | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Habib-i Neccar Mosque](https://youssef-da.github.io/vestigia-mundi/#habib-neccar) | Turkey | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Institut d'Égypte](https://youssef-da.github.io/vestigia-mundi/#institut-egypte) | Egypt | 2011 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Mallawi Museum](https://youssef-da.github.io/vestigia-mundi/#mallawi-museum) | Egypt | 2013 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Mar Menor](https://youssef-da.github.io/vestigia-mundi/#mar-menor) | Spain | 2016 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Medina of Marrakesh](https://youssef-da.github.io/vestigia-mundi/#marrakesh) | Morocco | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Mosque-Cathedral of Córdoba](https://youssef-da.github.io/vestigia-mundi/#cordoba-mosque) | Spain | 2025 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Old City of Derna](https://youssef-da.github.io/vestigia-mundi/#derna) | Libya | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Shrine of Abd al-Salam al-Asmar](https://youssef-da.github.io/vestigia-mundi/#zliten-shrine) | Libya | 2012 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Tinmel Mosque](https://youssef-da.github.io/vestigia-mundi/#tinmel) | Morocco | 2023 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [La Fenice](https://youssef-da.github.io/vestigia-mundi/#fenice) | Italy | 1996, back in 2003 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Museum of Islamic Art](https://youssef-da.github.io/vestigia-mundi/#islamic-art-cairo) | Egypt | 2014, back in 2017 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Pompeii](https://youssef-da.github.io/vestigia-mundi/#pompeii) | Italy | 2010, back in 2019 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Abu Mena](https://youssef-da.github.io/vestigia-mundi/#abu-mena) | Egypt | 2001 to 2025 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Butrint](https://youssef-da.github.io/vestigia-mundi/#butrint) | Albania | 1997 to 2005 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Ichkeul National Park](https://youssef-da.github.io/vestigia-mundi/#ichkeul) | Tunisia | 1996 to 2006 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Natural and Culturo-Historical Region of Kotor](https://youssef-da.github.io/vestigia-mundi/#kotor) | Montenegro | 1979 to 2003 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Old City of Dubrovnik](https://youssef-da.github.io/vestigia-mundi/#dubrovnik) | Croatia | 1991 to 1998 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Old Town of Ghadamès](https://youssef-da.github.io/vestigia-mundi/#ghadames) | Libya | 2016 to 2025 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Tipasa](https://youssef-da.github.io/vestigia-mundi/#tipasa) | Algeria | 2002 to 2006 |

</details>

<details>
<summary><b>Middle East</b>, 88 sites</summary>

| | Site | Country | When |
|:-:|---|---|---|
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Ancient City of Aleppo](https://youssef-da.github.io/vestigia-mundi/#aleppo) | Syria | since 2013 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Ancient City of Bosra](https://youssef-da.github.io/vestigia-mundi/#bosra) | Syria | since 2013 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Ancient City of Damascus](https://youssef-da.github.io/vestigia-mundi/#damascus) | Syria | since 2013 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Ancient Villages of Northern Syria](https://youssef-da.github.io/vestigia-mundi/#dead-cities) | Syria | since 2013 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Ashur (Qal'at Sherqat)](https://youssef-da.github.io/vestigia-mundi/#ashur) | Iraq | since 2003 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Battir: Land of Olives and Vines](https://youssef-da.github.io/vestigia-mundi/#battir) | Palestine | since 2014 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Crac des Chevaliers and Qal'at Salah El-Din](https://youssef-da.github.io/vestigia-mundi/#krak) | Syria | since 2013 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Hatra](https://youssef-da.github.io/vestigia-mundi/#hatra) | Iraq | since 2015 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Hebron/Al-Khalil Old Town](https://youssef-da.github.io/vestigia-mundi/#hebron) | Palestine | since 2017 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Historic Town of Zabid](https://youssef-da.github.io/vestigia-mundi/#zabid) | Yemen | since 2000 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Landmarks of the Ancient Kingdom of Saba, Marib](https://youssef-da.github.io/vestigia-mundi/#marib) | Yemen | since 2023 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Mount Amel Castles](https://youssef-da.github.io/vestigia-mundi/#mount-amel) | Lebanon | since 2026 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Old City of Jerusalem and its Walls](https://youssef-da.github.io/vestigia-mundi/#jerusalem) | Palestine (occupied East Jerusalem) | since 1982 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Old City of Sana'a](https://youssef-da.github.io/vestigia-mundi/#sanaa) | Yemen | since 2015 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Old Walled City of Shibam](https://youssef-da.github.io/vestigia-mundi/#shibam) | Yemen | since 2015 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Rachid Karami International Fair, Tripoli](https://youssef-da.github.io/vestigia-mundi/#tripoli-fair) | Lebanon | since 2023 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Saint Hilarion Monastery (Tell Umm Amer)](https://youssef-da.github.io/vestigia-mundi/#saint-hilarion) | Palestine (Gaza) | since 2024 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Samarra Archaeological City](https://youssef-da.github.io/vestigia-mundi/#samarra) | Iraq | since 2007 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Sebastia](https://youssef-da.github.io/vestigia-mundi/#sebastia) | Palestine (occupied West Bank) | since 2026 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Site of Palmyra](https://youssef-da.github.io/vestigia-mundi/#palmyra) | Syria | since 2013 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Tyre](https://youssef-da.github.io/vestigia-mundi/#tyre) | Lebanon | since 2026 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Diyarbakır Fortress and Hevsel Gardens](https://youssef-da.github.io/vestigia-mundi/#diyarbakir) | Turkey | since 2023 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Socotra Archipelago](https://youssef-da.github.io/vestigia-mundi/#socotra) | Yemen | since 2018 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Lifta](https://youssef-da.github.io/vestigia-mundi/#lifta) | Israel (West Jerusalem) | since 2018 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Al-Hadi Mosque](https://youssef-da.github.io/vestigia-mundi/#al-hadi-mosque) | Yemen | 2015 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Al-Qahira Castle](https://youssef-da.github.io/vestigia-mundi/#al-qahira-castle) | Yemen | 2015 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Anthedon Harbour](https://youssef-da.github.io/vestigia-mundi/#anthedon) | Palestine (Gaza) | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Apamea](https://youssef-da.github.io/vestigia-mundi/#apamea) | Syria | 2012 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Armenian Genocide Memorial Church](https://youssef-da.github.io/vestigia-mundi/#der-zor-memorial) | Syria | 2014 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Baalbek](https://youssef-da.github.io/vestigia-mundi/#baalbek) | Lebanon | 2024 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Babylon](https://youssef-da.github.io/vestigia-mundi/#babylon) | Iraq | 2003 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Baraqish](https://youssef-da.github.io/vestigia-mundi/#baraqish) | Yemen | 2015 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Barquq Castle](https://youssef-da.github.io/vestigia-mundi/#barquq-castle) | Palestine (Gaza) | 2024 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Central Archives of Gaza City](https://youssef-da.github.io/vestigia-mundi/#gaza-archives) | Palestine (Gaza) | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Chehel Sotoun](https://youssef-da.github.io/vestigia-mundi/#chehel-sotoun) | Iran | 2026 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Church of Saint Porphyrius](https://youssef-da.github.io/vestigia-mundi/#saint-porphyrius) | Palestine (Gaza) | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Deir ez-Zor Suspension Bridge](https://youssef-da.github.io/vestigia-mundi/#deir-ez-zor-bridge) | Syria | 2013 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Dur-Sharrukin (Khorsabad)](https://youssef-da.github.io/vestigia-mundi/#khorsabad) | Iraq | 2015 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Dura-Europos](https://youssef-da.github.io/vestigia-mundi/#dura-europos) | Syria | 2014 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Ebla](https://youssef-da.github.io/vestigia-mundi/#ebla) | Syria | 2013 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Falak-ol-Aflak](https://youssef-da.github.io/vestigia-mundi/#falak-ol-aflak) | Iran | 2026 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Gaza War Cemetery](https://youssef-da.github.io/vestigia-mundi/#gaza-war-cemetery) | Palestine (Gaza) | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Golestan Palace](https://youssef-da.github.io/vestigia-mundi/#golestan) | Iran | 2026 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Great Omari Mosque](https://youssef-da.github.io/vestigia-mundi/#omari-mosque) | Palestine (Gaza) | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Hammam al-Sammara](https://youssef-da.github.io/vestigia-mundi/#hammam-sammara) | Palestine (Gaza) | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Hasankeyf](https://youssef-da.github.io/vestigia-mundi/#hasankeyf) | Turkey | 2020 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Ibn Uthman Mosque](https://youssef-da.github.io/vestigia-mundi/#ibn-uthman) | Palestine (Gaza) | 2024 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Iraq National Library and Archive](https://youssef-da.github.io/vestigia-mundi/#iraq-library) | Iraq | 2003 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Jameh Mosque of Isfahan](https://youssef-da.github.io/vestigia-mundi/#jameh-isfahan) | Iran | 2026 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Jobar Synagogue](https://youssef-da.github.io/vestigia-mundi/#jobar-synagogue) | Syria | 2013 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Kawkaban](https://youssef-da.github.io/vestigia-mundi/#kawkaban) | Yemen | 2016 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Maaloula](https://youssef-da.github.io/vestigia-mundi/#maaloula) | Syria | 2013 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Mamilla Cemetery](https://youssef-da.github.io/vestigia-mundi/#mamilla-cemetery) | Israel (West Jerusalem) | 2010 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Mari](https://youssef-da.github.io/vestigia-mundi/#mari) | Syria | 2013 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Melkite Church of Derdghaya](https://youssef-da.github.io/vestigia-mundi/#derdghaya-church) | Lebanon | 2024 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Monastery of Saint Elijah](https://youssef-da.github.io/vestigia-mundi/#st-elijah) | Iraq | 2014 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Mosque of the Prophet Yunus](https://youssef-da.github.io/vestigia-mundi/#nabi-yunus) | Iraq | 2014 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Mosul Museum](https://youssef-da.github.io/vestigia-mundi/#mosul-museum) | Iraq | 2015 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Moussa Sursock Palace](https://youssef-da.github.io/vestigia-mundi/#sursock-palace) | Lebanon | 2020 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Nimrud](https://youssef-da.github.io/vestigia-mundi/#nimrud) | Iraq | 2015 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Nineveh](https://youssef-da.github.io/vestigia-mundi/#nineveh) | Iraq | 2015 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Old market of Nabatieh](https://youssef-da.github.io/vestigia-mundi/#nabatieh-souk) | Lebanon | 2024 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Pasha's Palace (Qasr al-Basha)](https://youssef-da.github.io/vestigia-mundi/#pashas-palace) | Palestine (Gaza) | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Rafah Museum](https://youssef-da.github.io/vestigia-mundi/#rafah-museum) | Palestine (Gaza) | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Raqqa Museum](https://youssef-da.github.io/vestigia-mundi/#raqqa-museum) | Syria | 2013 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Rashad al-Shawa Cultural Centre](https://youssef-da.github.io/vestigia-mundi/#rashad-shawa) | Palestine (Gaza) | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Sayed al-Hashim Mosque](https://youssef-da.github.io/vestigia-mundi/#sayed-hashim) | Palestine (Gaza) | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Tal Afar Citadel](https://youssef-da.github.io/vestigia-mundi/#tal-afar) | Iraq | 2014 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Taq Kasra](https://youssef-da.github.io/vestigia-mundi/#taq-kasra) | Iraq | 2019 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Tell es-Sakan](https://youssef-da.github.io/vestigia-mundi/#tell-es-sakan) | Palestine (Gaza) | 2017 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Temple of Ain Dara](https://youssef-da.github.io/vestigia-mundi/#ain-dara) | Syria | 2018 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Uwais al-Qarni Mosque](https://youssef-da.github.io/vestigia-mundi/#uwais-al-qarni) | Syria | 2014 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Zeugma](https://youssef-da.github.io/vestigia-mundi/#zeugma) | Turkey | 2000 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Al-Tahera Church](https://youssef-da.github.io/vestigia-mundi/#al-tahera) | Iraq | 2017, back in 2025 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Church of the Multiplication](https://youssef-da.github.io/vestigia-mundi/#tabgha) | Israel (Tabgha) | 2015, back in 2017 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Great Mosque of al-Nuri](https://youssef-da.github.io/vestigia-mundi/#al-nuri) | Iraq | 2017, back in 2025 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Iraq Museum](https://youssef-da.github.io/vestigia-mundi/#iraq-museum) | Iraq | 2003, back in 2015 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Khalid ibn al-Walid Mosque](https://youssef-da.github.io/vestigia-mundi/#khalid-ibn-al-walid) | Syria | 2013, back in 2019 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Mar Behnam Monastery](https://youssef-da.github.io/vestigia-mundi/#mar-behnam) | Iraq | 2015, back in 2018 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Monastery of Mar Elian](https://youssef-da.github.io/vestigia-mundi/#mar-elian) | Syria | 2015, back in 2022 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Our Lady of the Hour](https://youssef-da.github.io/vestigia-mundi/#our-lady-hour) | Iraq | 2016, back in 2024 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Seiyun Palace](https://youssef-da.github.io/vestigia-mundi/#seiyun-palace) | Yemen | 2020, back in 2022 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Surp Giragos Church](https://youssef-da.github.io/vestigia-mundi/#st-giragos) | Turkey | 2016, back in 2022 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Sursock Museum](https://youssef-da.github.io/vestigia-mundi/#sursock) | Lebanon | 2020, back in 2023 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Bahla Fort](https://youssef-da.github.io/vestigia-mundi/#bahla) | Oman | 1988 to 2004 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Bam and its Cultural Landscape](https://youssef-da.github.io/vestigia-mundi/#bam) | Iran | 2004 to 2013 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Birthplace of Jesus, Bethlehem](https://youssef-da.github.io/vestigia-mundi/#bethlehem) | Palestine | 2012 to 2019 |
| <img src="docs/img/glyph-delisted.svg" width="12" alt="Delisted"> | [Arabian Oryx Sanctuary](https://youssef-da.github.io/vestigia-mundi/#oman-oryx) | Oman | delisted in 2007 |

</details>

<details>
<summary><b>Africa</b>, 40 sites</summary>

| | Site | Country | When |
|:-:|---|---|---|
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Aïr and Ténéré Natural Reserves](https://youssef-da.github.io/vestigia-mundi/#air-tenere) | Niger | since 1992 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Boma-Badingilo Migratory Landscape](https://youssef-da.github.io/vestigia-mundi/#boma-badingilo) | South Sudan | since 2026 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Garamba National Park](https://youssef-da.github.io/vestigia-mundi/#garamba) | DR Congo | since 1996 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Kahuzi-Biega National Park](https://youssef-da.github.io/vestigia-mundi/#kahuzi-biega) | DR Congo | since 1997 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Lake Turkana National Parks](https://youssef-da.github.io/vestigia-mundi/#turkana) | Kenya | since 2018 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Manovo-Gounda St Floris National Park](https://youssef-da.github.io/vestigia-mundi/#manovo) | Central African Republic | since 1997 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Mount Nimba Strict Nature Reserve](https://youssef-da.github.io/vestigia-mundi/#nimba) | Guinea and Côte d'Ivoire | since 1992 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Okapi Wildlife Reserve](https://youssef-da.github.io/vestigia-mundi/#okapi) | DR Congo | since 1997 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Old Towns of Djenné](https://youssef-da.github.io/vestigia-mundi/#djenne) | Mali | since 2016 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Selous Game Reserve](https://youssef-da.github.io/vestigia-mundi/#selous) | Tanzania | since 2014 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Timbuktu](https://youssef-da.github.io/vestigia-mundi/#timbuktu) | Mali | since 2012 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Tomb of Askia](https://youssef-da.github.io/vestigia-mundi/#askia) | Mali | since 2012 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Virunga National Park](https://youssef-da.github.io/vestigia-mundi/#virunga) | DR Congo | since 1994 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Gebel Barkal and the Napatan Sites](https://youssef-da.github.io/vestigia-mundi/#gebel-barkal) | Sudan | since 2019 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Island of Meroe](https://youssef-da.github.io/vestigia-mundi/#meroe) | Sudan | since 2024 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [W-Arly-Pendjari Complex](https://youssef-da.github.io/vestigia-mundi/#w-arly-pendjari) | Benin, Burkina Faso, Niger | since 2023 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Bunce Island](https://youssef-da.github.io/vestigia-mundi/#bunce-island) | Sierra Leone | since 2016 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Cliff of Bandiagara](https://youssef-da.github.io/vestigia-mundi/#bandiagara) | Mali | since 2021 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Island of Saint-Louis](https://youssef-da.github.io/vestigia-mundi/#saint-louis) | Senegal | since 2008 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Fort Prinzenstein](https://youssef-da.github.io/vestigia-mundi/#fort-prinzenstein) | Ghana | 1980 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [House of Wonders](https://youssef-da.github.io/vestigia-mundi/#house-of-wonders) | Tanzania | 2020 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Jagger Library](https://youssef-da.github.io/vestigia-mundi/#jagger-library) | South Africa | 2021 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Khalifa House Museum](https://youssef-da.github.io/vestigia-mundi/#khalifa-house) | Sudan | 2024 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Mogadishu Cathedral](https://youssef-da.github.io/vestigia-mundi/#mogadishu-cathedral) | Somalia | 2008 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [National Museum of Sudan](https://youssef-da.github.io/vestigia-mundi/#sudan-museum) | Sudan | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Republican Palace](https://youssef-da.github.io/vestigia-mundi/#khartoum-palace) | Sudan | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Rova of Antananarivo](https://youssef-da.github.io/vestigia-mundi/#rova) | Madagascar | 1995 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Sultan Ali Dinar Palace](https://youssef-da.github.io/vestigia-mundi/#ali-dinar-palace) | Sudan | 2025 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Al-Nejashi Mosque](https://youssef-da.github.io/vestigia-mundi/#al-nejashi) | Ethiopia | 2020, back in 2025 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Comoé National Park](https://youssef-da.github.io/vestigia-mundi/#comoe) | Côte d'Ivoire | 2003 to 2017 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Djoudj National Bird Sanctuary](https://youssef-da.github.io/vestigia-mundi/#djoudj) | Senegal | 2000 to 2006 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Ngorongoro Conservation Area](https://youssef-da.github.io/vestigia-mundi/#ngorongoro) | Tanzania | 1984 to 1989 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Niokolo-Koba National Park](https://youssef-da.github.io/vestigia-mundi/#niokolo-koba) | Senegal | 2007 to 2024 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Rainforests of the Atsinanana](https://youssef-da.github.io/vestigia-mundi/#atsinanana) | Madagascar | 2010 to 2025 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Royal Palaces of Abomey](https://youssef-da.github.io/vestigia-mundi/#abomey) | Benin | 1985 to 2007 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Ruins of Kilwa Kisiwani and Songo Mnara](https://youssef-da.github.io/vestigia-mundi/#kilwa) | Tanzania | 2004 to 2014 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Rwenzori Mountains National Park](https://youssef-da.github.io/vestigia-mundi/#rwenzori) | Uganda | 1999 to 2004 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Salonga National Park](https://youssef-da.github.io/vestigia-mundi/#salonga) | DR Congo | 1999 to 2021 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Simien National Park](https://youssef-da.github.io/vestigia-mundi/#simien) | Ethiopia | 1996 to 2017 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Tombs of Buganda Kings at Kasubi](https://youssef-da.github.io/vestigia-mundi/#kasubi) | Uganda | 2010 to 2023 |

</details>

<details>
<summary><b>Asia and the Pacific</b>, 50 sites</summary>

| | Site | Country | When |
|:-:|---|---|---|
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Cultural Landscape of the Bamiyan Valley](https://youssef-da.github.io/vestigia-mundi/#bamiyan) | Afghanistan | since 2003 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [East Rennell](https://youssef-da.github.io/vestigia-mundi/#rennell) | Solomon Islands | since 2013 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Historic Centre of Shakhrisyabz](https://youssef-da.github.io/vestigia-mundi/#shakhrisyabz) | Uzbekistan | since 2016 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Minaret and Archaeological Remains of Jam](https://youssef-da.github.io/vestigia-mundi/#jam) | Afghanistan | since 2002 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Nan Madol](https://youssef-da.github.io/vestigia-mundi/#nan-madol) | Micronesia | since 2016 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Tropical Rainforest Heritage of Sumatra](https://youssef-da.github.io/vestigia-mundi/#sumatra) | Indonesia | since 2011 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Great Barrier Reef](https://youssef-da.github.io/vestigia-mundi/#great-barrier-reef) | Australia | since 2021 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Lake Baikal](https://youssef-da.github.io/vestigia-mundi/#baikal) | Russia | since 2005 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Volcanoes of Kamchatka](https://youssef-da.github.io/vestigia-mundi/#kamchatka) | Russia | since 2024 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Erdene Zuu Monastery](https://youssef-da.github.io/vestigia-mundi/#erdene-zuu) | Mongolia | since 2025 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Maijishan Grottoes](https://youssef-da.github.io/vestigia-mundi/#maijishan) | China | since 2025 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Mes Aynak](https://youssef-da.github.io/vestigia-mundi/#mes-aynak) | Afghanistan | since 2007 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Murujuga](https://youssef-da.github.io/vestigia-mundi/#murujuga) | Australia | since 2004 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Ai-Khanoum](https://youssef-da.github.io/vestigia-mundi/#ai-khanoum) | Afghanistan | 1979 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Babri Masjid](https://youssef-da.github.io/vestigia-mundi/#babri-masjid) | India | 1992 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Bangabandhu Memorial Museum](https://youssef-da.github.io/vestigia-mundi/#dhanmondi-32) | Bangladesh | 2024 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Cathedral of the Blessed Sacrament](https://youssef-da.github.io/vestigia-mundi/#blessed-sacrament) | New Zealand | 2011 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Charar-e-Sharief Shrine](https://youssef-da.github.io/vestigia-mundi/#charar-e-sharief) | India (Jammu and Kashmir) | 1995 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [ChristChurch Cathedral](https://youssef-da.github.io/vestigia-mundi/#christchurch) | New Zealand | 2011 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Gondwana Rainforests](https://youssef-da.github.io/vestigia-mundi/#gondwana) | Australia | 2019 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Gounsa](https://youssef-da.github.io/vestigia-mundi/#gounsa) | South Korea | 2025 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Great Mosque of Herat](https://youssef-da.github.io/vestigia-mundi/#herat-mosque) | Afghanistan | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Juukan Gorge](https://youssef-da.github.io/vestigia-mundi/#juukan) | Australia | 2020 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Kumamoto Castle](https://youssef-da.github.io/vestigia-mundi/#kumamoto) | Japan | 2016 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Lahaina](https://youssef-da.github.io/vestigia-mundi/#lahaina) | United States (Hawaii) | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Larung Gar](https://youssef-da.github.io/vestigia-mundi/#larung-gar) | China | 2016 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Maha Aungmye Bonzan Monastery](https://youssef-da.github.io/vestigia-mundi/#inwa-monastery) | Myanmar | 2025 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Mandalay Palace](https://youssef-da.github.io/vestigia-mundi/#mandalay-palace) | Myanmar | 2025 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Manila Central Post Office](https://youssef-da.github.io/vestigia-mundi/#manila-post-office) | Philippines | 2023 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Maritime Museum](https://youssef-da.github.io/vestigia-mundi/#jakarta-maritime) | Indonesia | 2018 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [National Museum of Afghanistan](https://youssef-da.github.io/vestigia-mundi/#kabul-museum) | Afghanistan | 1993 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Old City of Kashgar](https://youssef-da.github.io/vestigia-mundi/#kashgar) | China | 2009 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Rapa Nui](https://youssef-da.github.io/vestigia-mundi/#rapa-nui) | Chile | 2022 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Singha Durbar](https://youssef-da.github.io/vestigia-mundi/#singha-durbar) | Nepal | 2025 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Temple of Preah Vihear](https://youssef-da.github.io/vestigia-mundi/#preah-vihear) | Cambodia | 2025 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Wajima and the Noto Peninsula](https://youssef-da.github.io/vestigia-mundi/#noto) | Japan | 2024 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Bagan](https://youssef-da.github.io/vestigia-mundi/#bagan) | Myanmar | 2016, back in 2020 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Buddhist Temples of Ramu](https://youssef-da.github.io/vestigia-mundi/#ramu) | Bangladesh | 2012, back in 2013 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Dharahara](https://youssef-da.github.io/vestigia-mundi/#dharahara) | Nepal | 2015, back in 2021 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Jaffna Public Library](https://youssef-da.github.io/vestigia-mundi/#jaffna-library) | Sri Lanka | 1981, back in 2001 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Loon Church](https://youssef-da.github.io/vestigia-mundi/#loon-church) | Philippines | 2013, back in 2021 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Quaid-e-Azam Residency](https://youssef-da.github.io/vestigia-mundi/#ziarat) | Pakistan | 2013, back in 2014 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Shuri Castle](https://youssef-da.github.io/vestigia-mundi/#shuri) | Japan | 2019, back in 2026 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Sungnyemun](https://youssef-da.github.io/vestigia-mundi/#namdaemun) | South Korea | 2008, back in 2013 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Angkor](https://youssef-da.github.io/vestigia-mundi/#angkor) | Cambodia | 1992 to 2004 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Fort and Shalamar Gardens in Lahore](https://youssef-da.github.io/vestigia-mundi/#lahore) | Pakistan | 2000 to 2012 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Group of Monuments at Hampi](https://youssef-da.github.io/vestigia-mundi/#hampi) | India | 1999 to 2006 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Kathmandu Valley](https://youssef-da.github.io/vestigia-mundi/#kathmandu) | Nepal | 2003 to 2007 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Manas Wildlife Sanctuary](https://youssef-da.github.io/vestigia-mundi/#manas) | India | 1992 to 2011 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Rice Terraces of the Philippine Cordilleras](https://youssef-da.github.io/vestigia-mundi/#cordilleras) | Philippines | 2001 to 2012 |

</details>

<details>
<summary><b>Americas</b>, 38 sites</summary>

| | Site | Country | When |
|:-:|---|---|---|
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Chan Chan Archaeological Zone](https://youssef-da.github.io/vestigia-mundi/#chan-chan) | Peru | since 1986 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [City of Potosí](https://youssef-da.github.io/vestigia-mundi/#potosi) | Bolivia | since 2014 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Coro and its Port](https://youssef-da.github.io/vestigia-mundi/#coro) | Venezuela | since 2005 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Everglades National Park](https://youssef-da.github.io/vestigia-mundi/#everglades) | United States | since 2010 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Fortifications of Portobelo and San Lorenzo](https://youssef-da.github.io/vestigia-mundi/#portobelo) | Panama | since 2012 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Historic Inner City of Paramaribo](https://youssef-da.github.io/vestigia-mundi/#paramaribo) | Suriname | since 2026 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Islands and Protected Areas of the Gulf of California](https://youssef-da.github.io/vestigia-mundi/#gulf-california) | Mexico | since 2019 |
| <img src="docs/img/glyph-in-danger.svg" width="12" alt="In danger"> | [Río Plátano Biosphere Reserve](https://youssef-da.github.io/vestigia-mundi/#rio-platano) | Honduras | since 2011 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [Churches of Chiloé](https://youssef-da.github.io/vestigia-mundi/#chiloe) | Chile | since 2014 |
| <img src="docs/img/glyph-watched.svg" width="12" alt="Under watch"> | [El Pinacate and Gran Desierto de Altar](https://youssef-da.github.io/vestigia-mundi/#pinacate) | Mexico | since 2023 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Bears Ears](https://youssef-da.github.io/vestigia-mundi/#bears-ears) | United States | since 2017 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Canaima National Park](https://youssef-da.github.io/vestigia-mundi/#canaima) | Venezuela | since 2021 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Wood Buffalo National Park](https://youssef-da.github.io/vestigia-mundi/#wood-buffalo) | Canada | since 2022 |
| <img src="docs/img/glyph-at-risk.svg" width="12" alt="At risk"> | [Yasuní National Park](https://youssef-da.github.io/vestigia-mundi/#yasuni) | Ecuador | since 2016 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Arecibo Telescope](https://youssef-da.github.io/vestigia-mundi/#arecibo) | United States (Puerto Rico) | 2020 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Black River](https://youssef-da.github.io/vestigia-mundi/#black-river) | Jamaica | 2025 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Cathedral of Our Lady of the Assumption](https://youssef-da.github.io/vestigia-mundi/#port-au-prince-cathedral) | Haiti | 2010 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Church and Convent of São Francisco](https://youssef-da.github.io/vestigia-mundi/#sao-francisco) | Brazil | 2025 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Grand Canyon Lodge](https://youssef-da.github.io/vestigia-mundi/#grand-canyon-lodge) | United States | 2025 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Hotel Oloffson](https://youssef-da.github.io/vestigia-mundi/#oloffson) | Haiti | 2025 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Jasper National Park](https://youssef-da.github.io/vestigia-mundi/#jasper) | Canada | 2024 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Monasteries of Popocatépetl](https://youssef-da.github.io/vestigia-mundi/#popocatepetl) | Mexico | 2017 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [National Museum of Brazil](https://youssef-da.github.io/vestigia-mundi/#brazil-museum) | Brazil | 2018 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [National Palace](https://youssef-da.github.io/vestigia-mundi/#haiti-palace) | Haiti | 2010 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Nazca Lines](https://youssef-da.github.io/vestigia-mundi/#nazca) | Peru | 2014 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Pantanal](https://youssef-da.github.io/vestigia-mundi/#pantanal) | Brazil | 2020 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Royal Chapel of Milot](https://youssef-da.github.io/vestigia-mundi/#milot-church) | Haiti | 2020 |
| <img src="docs/img/glyph-damaged.svg" width="12" alt="Damaged"> | [Will Rogers Ranch](https://youssef-da.github.io/vestigia-mundi/#will-rogers) | United States | 2025 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Kuélap](https://youssef-da.github.io/vestigia-mundi/#kuelap) | Peru | 2022, back in 2026 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Mission San Gabriel](https://youssef-da.github.io/vestigia-mundi/#san-gabriel) | United States | 2020, back in 2023 |
| <img src="docs/img/glyph-restored.svg" width="12" alt="Restored"> | [Museum of the Portuguese Language](https://youssef-da.github.io/vestigia-mundi/#lingua-portuguesa) | Brazil | 2015, back in 2021 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Belize Barrier Reef Reserve System](https://youssef-da.github.io/vestigia-mundi/#belize-reef) | Belize | 2009 to 2018 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Galápagos Islands](https://youssef-da.github.io/vestigia-mundi/#galapagos) | Ecuador | 2007 to 2010 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Humberstone and Santa Laura Saltpeter Works](https://youssef-da.github.io/vestigia-mundi/#humberstone) | Chile | 2005 to 2019 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Iguaçu National Park](https://youssef-da.github.io/vestigia-mundi/#iguacu) | Brazil | 1999 to 2001 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Los Katíos National Park](https://youssef-da.github.io/vestigia-mundi/#los-katios) | Colombia | 2009 to 2015 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Sangay National Park](https://youssef-da.github.io/vestigia-mundi/#sangay) | Ecuador | 1992 to 2005 |
| <img src="docs/img/glyph-recovered.svg" width="12" alt="Recovered"> | [Yellowstone National Park](https://youssef-da.github.io/vestigia-mundi/#yellowstone) | United States | 1995 to 2003 |

</details>
<!-- /register -->

## Open data

Nobody owns the memory of these places. Take the register and do something with it:

| File | |
|---|---|
| [`data/sites.json`](data/sites.json) | the full register, with sources |
| [`data/sites.csv`](data/sites.csv) | the same as a spreadsheet |
| [`data/sites.geojson`](data/sites.geojson) | the same for QGIS, Leaflet and other map tools |
| [`data/heritage.json`](data/heritage.json), [`data/parts.json`](data/parts.json) | the World Heritage List and the parts of its serial sites, CC BY-SA 4.0 as UNESCO publishes it |

Please keep the `sources` of each record with it: they did the reporting. Photos are not included; each one belongs to its author on Wikimedia Commons.

## Found a mistake?

Every dossier ends with a link to report it. A sentence and a source are enough, in any language: [open an issue](https://github.com/Youssef-Da/vestigia-mundi/issues/new).

To change it yourself, edit `data/sites.json`. A record looks like this:

```json
{
  "id": "mostar",
  "name": "Stari Most",
  "country": "Bosnia and Herzegovina",
  "region": "europe",
  "lat": 43.3373, "lon": 17.815,
  "inscribed": 2005,
  "damaged": 1993, "restored": 2004,
  "status": "damaged",
  "threats": ["conflict"],
  "whc": 946,
  "wiki": "Stari Most",
  "kind": "cultural",
  "summary": "The Ottoman bridge of 1566 that gave Mostar its name…",
  "sources": [{ "title": "UNESCO World Heritage List: site page", "url": "https://whc.unesco.org/en/list/946/" }]
}
```

`status` is `in-danger`, `watched`, `at-risk`, `damaged`, `recovered` or `delisted`, and each needs its year: `endangered`, `watched`, `risk`, `damaged` or `removed`. Use `within` instead of `whc` when the place is only a part of a World Heritage site. The checker explains anything that is missing.

## Running it

There is no build step and nothing to install beyond Python 3.

```bash
git clone https://github.com/Youssef-Da/vestigia-mundi.git
cd vestigia-mundi
python3 -m http.server 8000     # then open http://localhost:8000
```

After changing the data:

```bash
python3 tools/data/check.py             # shape, years, vocabulary, danger list
python3 tools/data/export.py            # rebuilds the CSV, the GeoJSON and the tables above
python3 -m unittest discover tests
node --test tests/model.test.js         # the rules of the timeline, needs Node 22
python3 tools/data/audit.py links       # visits every source; slow, needs a network
```

```text
index.html, css/     the page
js/model.js          statuses, threats and the rules of the timeline
js/app.js            map, register, timeline and dossiers
data/                the register and the World Heritage List
tools/data/          check, export and audit of the register
tools/heritage/      rebuilds the World Heritage List from UNESCO's open data
```

## Credits

Data by the [UNESCO World Heritage Centre](https://whc.unesco.org) and the sources of each record. Photos by contributors to [Wikimedia Commons](https://commons.wikimedia.org), named in each dossier. Satellite imagery by Esri, Maxar and Earthstar Geographics, drawn with [Leaflet](https://leafletjs.com). Type: Cormorant Garamond and IBM Plex.

UNESCO, the press and the organisations cited here have no part in this project, and its choices and mistakes are its own.

<p align="center">
  <img src="assets/mark.svg" width="56" alt=""><br>
  <sub>Made by <a href="https://github.com/Youssef-Da">Youssef-Da</a> · sister project of <a href="https://github.com/Youssef-Da/oculus-mundi">Oculus Mundi</a></sub>
</p>
