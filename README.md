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
  <img src="docs/img/timeline.gif" alt="The timeline plays from 1979 to 2026 and the world map fills with sites in danger, densest across the Middle East, the Sahel and the Congo basin" width="100%">
</p>

---

**Vestigia Mundi** (Latin for "traces of the world") maps the places UNESCO considers at risk of losing what made them World Heritage in the first place: cities shelled in civil wars, temples blown up on camera, rock art chipped off for collectors, historic centres crowded by towers. It also keeps the other side of the story: the sites that were restored and left the list, and the two that were stripped of their status altogether.

It covers **138 sites in more than 60 countries**, cultural and natural: 58 in danger today, 42 that recovered, 2 under watch, the 3 that were delisted, and 33 places wrecked outside the official list, from the Great Omari Mosque and the last Ottoman bathhouse in Gaza to the theatre of Mariupol. Armed conflict is a threat at 40 of the 58. Behind them, the rest of the World Heritage List shows as a field of fine dots.

<table>
  <tr>
    <td width="33%" valign="top">
      <h4>Every site, with its history</h4>
      A dossier for each place: when it was inscribed, when it went on the danger list, when it came off, what threatens it, and a short account of what happened. A small lifeline shows those years at a glance.
    </td>
    <td width="33%" valign="top">
      <h4>Forty-seven years in one slider</h4>
      Drag the timeline or press play to watch the list grow, from Kotor after the 1979 earthquake to the Congo basin in the 1990s, Syria in 2013, Libya in 2016 and Ukraine in 2023.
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
    <td colspan="2"><img src="docs/img/dossier-virunga.png" alt="Dossier of Virunga National Park, a natural site in DR Congo"></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><sub>Natural sites too: Virunga, where more than 200 rangers have been killed</sub></td>
  </tr>
  <tr>
    <td width="68%"><img src="docs/img/year-2005.png" alt="The atlas set to 2005, with far fewer sites in danger"></td>
    <td width="32%" valign="middle">
      <sub>The same map in 2005: 24 sites in danger. Today there are 58, and most of the new ones are in war zones.</sub>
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
| <img src="docs/img/glyph-delisted.svg" width="14" alt=""> | **Delisted** | Lost World Heritage status for good (Oman's oryx sanctuary in 2007, Dresden in 2009, Liverpool in 2021). |
| <img src="docs/img/glyph-damaged.svg" width="14" alt=""> | **Damaged, unlisted** | Destroyed or badly damaged, but not on the danger list because it was never inscribed (Nimrud, the al-Nuri Mosque, the National Museum of Sudan…). |
| <img src="docs/img/glyph-heritage.svg" width="14" alt=""> | **World Heritage** | Every other site on the list, about 1,100 of them, as a fine dot. They can be hidden, and searching finds them too. |

Filters narrow the map by status, region and threat: armed conflict, looting, poaching, mining, oil and dams, development, climate and disaster, neglect and tourism. Press <kbd>/</kbd> to search and <kbd>Esc</kbd> to close a dossier. Every dossier has its own address (`#palmyra`, `#odesa`) and the timeline can be linked to a year (`?year=2005`).

## The sites

The atlas holds every site on the List of World Heritage in Danger, the ones that came off it, the three that lost their status, and heritage destroyed or damaged outside the list. Each name links to its UNESCO record, or to Wikipedia for sites that were never inscribed.

<details>
<summary><b>Europe</b> · 24 sites</summary>

| Site | Country | Type | Status | Years |
|---|---|---|---|---|
| [Medieval Monuments in Kosovo](https://whc.unesco.org/en/list/724/) | Kosovo | Cultural | In danger | since 2006 |
| [Roșia Montană Mining Landscape](https://whc.unesco.org/en/list/1552/) | Romania | Cultural | In danger | since 2021 |
| [Kyiv: Saint-Sophia Cathedral and Kyiv-Pechersk Lavra](https://whc.unesco.org/en/list/527/) | Ukraine | Cultural | In danger | since 2023 |
| [L'viv: the Ensemble of the Historic Centre](https://whc.unesco.org/en/list/865/) | Ukraine | Cultural | In danger | since 2023 |
| [The Historic Centre of Odesa](https://whc.unesco.org/en/list/1703/) | Ukraine | Cultural | In danger | since 2023 |
| [Ancient City of Tauric Chersonese and its Chora](https://whc.unesco.org/en/list/1411/) | Ukraine (occupied Crimea) | Cultural | In danger | since 2026 |
| [Armenian cemetery of Julfa](https://en.wikipedia.org/wiki/Armenian_cemetery_in_Julfa) | Azerbaijan (Nakhchivan) | Cultural | Damaged, unlisted | damaged 2005 |
| [Ghazanchetsots Cathedral](https://en.wikipedia.org/wiki/Ghazanchetsots_Cathedral) | Azerbaijan (Shusha) | Cultural | Damaged, unlisted | damaged 2020 |
| [Derzhprom](https://en.wikipedia.org/wiki/Derzhprom) | Ukraine | Cultural | Damaged, unlisted | damaged 2022 |
| [Hryhorii Skovoroda Literary Memorial Museum](https://en.wikipedia.org/wiki/Hryhorii_Skovoroda_Literary_Memorial_Museum) | Ukraine | Cultural | Damaged, unlisted | damaged 2022 |
| [Ivankiv Historical and Local History Museum](https://en.wikipedia.org/wiki/Ivankiv_Historical_and_Local_History_Museum) | Ukraine | Cultural | Damaged, unlisted | damaged 2022 |
| [Mariupol Drama Theatre](https://en.wikipedia.org/wiki/Donetsk_Academic_Regional_Drama_Theatre) | Ukraine | Cultural | Damaged, unlisted | damaged 2022 |
| [Sviatohirsk Lavra](https://en.wikipedia.org/wiki/Sviatohirsk_Lavra) | Ukraine | Cultural | Damaged, unlisted | damaged 2022 |
| [Glasgow School of Art (Mackintosh Building)](https://en.wikipedia.org/wiki/Glasgow_School_of_Art) | United Kingdom | Cultural | Damaged, unlisted | damaged 2018 |
| [Dresden Elbe Valley](https://whc.unesco.org/en/list/1156/) | Germany | Cultural | Delisted | 2006–2009 |
| [Liverpool – Maritime Mercantile City](https://whc.unesco.org/en/list/1150/) | United Kingdom | Cultural | Delisted | 2012–2021 |
| [Historic Centre of Vienna](https://whc.unesco.org/en/list/1033/) | Austria | Cultural | Recovered | 2017–2026 |
| [Walled City of Baku](https://whc.unesco.org/en/list/958/) | Azerbaijan | Cultural | Recovered | 2003–2009 |
| [Srebarna Nature Reserve](https://whc.unesco.org/en/list/219/) | Bulgaria | Natural | Recovered | 1992–2003 |
| [Plitvice Lakes National Park](https://whc.unesco.org/en/list/98/) | Croatia | Natural | Recovered | 1992–1997 |
| [Gelati Monastery (formerly Bagrati Cathedral and Gelati)](https://whc.unesco.org/en/list/710/) | Georgia | Cultural | Recovered | 2010–2017 |
| [Historical Monuments of Mtskheta](https://whc.unesco.org/en/list/708/) | Georgia | Cultural | Recovered | 2009–2016 |
| [Cologne Cathedral](https://whc.unesco.org/en/list/292/) | Germany | Cultural | Recovered | 2004–2006 |
| [Wieliczka Salt Mine](https://whc.unesco.org/en/list/32/) | Poland | Cultural | Recovered | 1989–1998 |

</details>

<details>
<summary><b>Mediterranean</b> · 15 sites</summary>

| Site | Country | Type | Status | Years |
|---|---|---|---|---|
| [Archaeological Site of Cyrene](https://whc.unesco.org/en/list/190/) | Libya | Cultural | In danger | since 2016 |
| [Archaeological Site of Leptis Magna](https://whc.unesco.org/en/list/183/) | Libya | Cultural | In danger | since 2016 |
| [Archaeological Site of Sabratha](https://whc.unesco.org/en/list/184/) | Libya | Cultural | In danger | since 2016 |
| [Rock-Art Sites of Tadrart Acacus](https://whc.unesco.org/en/list/287/) | Libya | Cultural | In danger | since 2016 |
| [Tinmel Mosque](https://en.wikipedia.org/wiki/Tinmel_Mosque) | Morocco | Cultural | Damaged, unlisted | damaged 2023 |
| [Gaziantep Castle](https://en.wikipedia.org/wiki/Gaziantep_Castle) | Turkey | Cultural | Damaged, unlisted | damaged 2023 |
| [Habib-i Neccar Mosque](https://en.wikipedia.org/wiki/Habib-i_Neccar_Mosque) | Turkey | Cultural | Damaged, unlisted | damaged 2023 |
| [Venice and its Lagoon](https://whc.unesco.org/en/list/394/) | Italy | Cultural | Under watch | since 2021 |
| [Butrint](https://whc.unesco.org/en/list/570/) | Albania | Cultural | Recovered | 1997–2005 |
| [Tipasa](https://whc.unesco.org/en/list/193/) | Algeria | Cultural | Recovered | 2002–2006 |
| [Old City of Dubrovnik](https://whc.unesco.org/en/list/95/) | Croatia | Cultural | Recovered | 1991–1998 |
| [Abu Mena](https://whc.unesco.org/en/list/90/) | Egypt | Cultural | Recovered | 2001–2025 |
| [Old Town of Ghadamès](https://whc.unesco.org/en/list/362/) | Libya | Cultural | Recovered | 2016–2025 |
| [Natural and Culturo-Historical Region of Kotor](https://whc.unesco.org/en/list/125/) | Montenegro | Cultural | Recovered | 1979–2003 |
| [Ichkeul National Park](https://whc.unesco.org/en/list/8/) | Tunisia | Natural | Recovered | 1996–2006 |

</details>

<details>
<summary><b>Middle East</b> · 43 sites</summary>

| Site | Country | Type | Status | Years |
|---|---|---|---|---|
| [Ashur (Qal'at Sherqat)](https://whc.unesco.org/en/list/1130/) | Iraq | Cultural | In danger | since 2003 |
| [Hatra](https://whc.unesco.org/en/list/277/) | Iraq | Cultural | In danger | since 2015 |
| [Samarra Archaeological City](https://whc.unesco.org/en/list/276/) | Iraq | Cultural | In danger | since 2007 |
| [Mount Amel Castles](https://whc.unesco.org/en/list/1810/) | Lebanon | Cultural | In danger | since 2026 |
| [Rachid Karami International Fair, Tripoli](https://whc.unesco.org/en/list/1702/) | Lebanon | Cultural | In danger | since 2023 |
| [Tyre](https://whc.unesco.org/en/list/299/) | Lebanon | Cultural | In danger | since 2026 |
| [Battir: Land of Olives and Vines](https://whc.unesco.org/en/list/1492/) | Palestine | Cultural | In danger | since 2014 |
| [Hebron/Al-Khalil Old Town](https://whc.unesco.org/en/list/1565/) | Palestine | Cultural | In danger | since 2017 |
| [Saint Hilarion Monastery (Tell Umm Amer)](https://en.wikipedia.org/wiki/Saint_Hilarion_Monastery) | Palestine (Gaza) | Cultural | In danger | since 2024 |
| [Old City of Jerusalem and its Walls](https://whc.unesco.org/en/list/148/) | Palestine (occupied East Jerusalem) | Cultural | In danger | since 1982 |
| [Sebastia](https://whc.unesco.org/en/list/1809/) | Palestine (occupied West Bank) | Cultural | In danger | since 2026 |
| [Ancient City of Aleppo](https://whc.unesco.org/en/list/21/) | Syria | Cultural | In danger | since 2013 |
| [Ancient City of Bosra](https://whc.unesco.org/en/list/22/) | Syria | Cultural | In danger | since 2013 |
| [Ancient City of Damascus](https://whc.unesco.org/en/list/20/) | Syria | Cultural | In danger | since 2013 |
| [Ancient Villages of Northern Syria](https://whc.unesco.org/en/list/1348/) | Syria | Cultural | In danger | since 2013 |
| [Crac des Chevaliers and Qal'at Salah El-Din](https://whc.unesco.org/en/list/1229/) | Syria | Cultural | In danger | since 2013 |
| [Site of Palmyra](https://whc.unesco.org/en/list/23/) | Syria | Cultural | In danger | since 2013 |
| [Historic Town of Zabid](https://whc.unesco.org/en/list/611/) | Yemen | Cultural | In danger | since 2000 |
| [Landmarks of the Ancient Kingdom of Saba, Marib](https://whc.unesco.org/en/list/1700/) | Yemen | Cultural | In danger | since 2023 |
| [Old City of Sana'a](https://whc.unesco.org/en/list/385/) | Yemen | Cultural | In danger | since 2015 |
| [Old Walled City of Shibam](https://whc.unesco.org/en/list/192/) | Yemen | Cultural | In danger | since 2015 |
| [Dur-Sharrukin (Khorsabad)](https://en.wikipedia.org/wiki/Dur-Sharrukin) | Iraq | Cultural | Damaged, unlisted | damaged 2015 |
| [Great Mosque of al-Nuri](https://en.wikipedia.org/wiki/Great_Mosque_of_al-Nuri_(Mosul)) | Iraq | Cultural | Damaged, unlisted | damaged 2017 |
| [Mosque of the Prophet Yunus](https://en.wikipedia.org/wiki/Mosque_of_the_Prophet_Yunus) | Iraq | Cultural | Damaged, unlisted | damaged 2014 |
| [Mosul Museum](https://en.wikipedia.org/wiki/Mosul_Museum) | Iraq | Cultural | Damaged, unlisted | damaged 2015 |
| [Nimrud](https://en.wikipedia.org/wiki/Nimrud) | Iraq | Cultural | Damaged, unlisted | damaged 2015 |
| [Nineveh](https://en.wikipedia.org/wiki/Nineveh) | Iraq | Cultural | Damaged, unlisted | damaged 2015 |
| [Old market of Nabatieh](https://en.wikipedia.org/wiki/Nabatieh) | Lebanon | Cultural | Damaged, unlisted | damaged 2024 |
| [Sursock Museum](https://en.wikipedia.org/wiki/Sursock_Museum) | Lebanon | Cultural | Damaged, unlisted | damaged 2020 |
| [Anthedon Harbour](https://en.wikipedia.org/wiki/Anthedon) | Palestine (Gaza) | Cultural | Damaged, unlisted | damaged 2023 |
| [Church of Saint Porphyrius](https://en.wikipedia.org/wiki/Church_of_Saint_Porphyrius) | Palestine (Gaza) | Cultural | Damaged, unlisted | damaged 2023 |
| [Great Omari Mosque](https://en.wikipedia.org/wiki/Great_Mosque_of_Gaza) | Palestine (Gaza) | Cultural | Damaged, unlisted | damaged 2023 |
| [Hammam al-Sammara](https://en.wikipedia.org/wiki/Hamam_al-Sammara) | Palestine (Gaza) | Cultural | Damaged, unlisted | damaged 2023 |
| [Pasha's Palace (Qasr al-Basha)](https://en.wikipedia.org/wiki/Qasr_al-Basha) | Palestine (Gaza) | Cultural | Damaged, unlisted | damaged 2023 |
| [Rashad al-Shawa Cultural Centre](https://en.wikipedia.org/wiki/Rashad_Shawa_Cultural_Center) | Palestine (Gaza) | Cultural | Damaged, unlisted | damaged 2023 |
| [Apamea](https://en.wikipedia.org/wiki/Apamea,_Syria) | Syria | Cultural | Damaged, unlisted | damaged 2012 |
| [Dura-Europos](https://en.wikipedia.org/wiki/Dura-Europos) | Syria | Cultural | Damaged, unlisted | damaged 2014 |
| [Monastery of Mar Elian](https://en.wikipedia.org/wiki/Al-Qaryatayn) | Syria | Cultural | Damaged, unlisted | damaged 2015 |
| [Temple of Ain Dara](https://en.wikipedia.org/wiki/Ain_Dara_(archaeological_site)) | Syria | Cultural | Damaged, unlisted | damaged 2018 |
| [Arabian Oryx Sanctuary](https://whc.unesco.org/en/list/654/) | Oman | Natural | Delisted | delisted 2007 |
| [Bam and its Cultural Landscape](https://whc.unesco.org/en/list/1208/) | Iran | Cultural | Recovered | 2004–2013 |
| [Bahla Fort](https://whc.unesco.org/en/list/433/) | Oman | Cultural | Recovered | 1988–2004 |
| [Birthplace of Jesus, Bethlehem](https://whc.unesco.org/en/list/1433/) | Palestine | Cultural | Recovered | 2012–2019 |

</details>

<details>
<summary><b>Africa</b> · 26 sites</summary>

| Site | Country | Type | Status | Years |
|---|---|---|---|---|
| [Manovo-Gounda St Floris National Park](https://whc.unesco.org/en/list/475/) | Central African Republic | Natural | In danger | since 1997 |
| [Garamba National Park](https://whc.unesco.org/en/list/136/) | DR Congo | Natural | In danger | since 1996 |
| [Kahuzi-Biega National Park](https://whc.unesco.org/en/list/137/) | DR Congo | Natural | In danger | since 1997 |
| [Okapi Wildlife Reserve](https://whc.unesco.org/en/list/718/) | DR Congo | Natural | In danger | since 1997 |
| [Virunga National Park](https://whc.unesco.org/en/list/63/) | DR Congo | Natural | In danger | since 1994 |
| [Mount Nimba Strict Nature Reserve](https://whc.unesco.org/en/list/155/) | Guinea and Côte d'Ivoire | Natural | In danger | since 1992 |
| [Lake Turkana National Parks](https://whc.unesco.org/en/list/801/) | Kenya | Natural | In danger | since 2018 |
| [Old Towns of Djenné](https://whc.unesco.org/en/list/116/) | Mali | Cultural | In danger | since 2016 |
| [Timbuktu](https://whc.unesco.org/en/list/119/) | Mali | Cultural | In danger | since 2012 |
| [Tomb of Askia](https://whc.unesco.org/en/list/1139/) | Mali | Cultural | In danger | since 2012 |
| [Aïr and Ténéré Natural Reserves](https://whc.unesco.org/en/list/573/) | Niger | Natural | In danger | since 1992 |
| [Boma-Badingilo Migratory Landscape](https://whc.unesco.org/en/list/1808/) | South Sudan | Natural | In danger | since 2026 |
| [Selous Game Reserve](https://whc.unesco.org/en/list/199/) | Tanzania | Natural | In danger | since 2014 |
| [Al-Nejashi Mosque](https://en.wikipedia.org/wiki/Al_Nejashi_Mosque) | Ethiopia | Cultural | Damaged, unlisted | damaged 2020 |
| [National Museum of Sudan](https://en.wikipedia.org/wiki/National_Museum_of_Sudan) | Sudan | Cultural | Damaged, unlisted | damaged 2023 |
| [Royal Palaces of Abomey](https://whc.unesco.org/en/list/323/) | Benin | Cultural | Recovered | 1985–2007 |
| [Comoé National Park](https://whc.unesco.org/en/list/227/) | Côte d'Ivoire | Natural | Recovered | 2003–2017 |
| [Salonga National Park](https://whc.unesco.org/en/list/280/) | DR Congo | Natural | Recovered | 1999–2021 |
| [Simien National Park](https://whc.unesco.org/en/list/9/) | Ethiopia | Natural | Recovered | 1996–2017 |
| [Rainforests of the Atsinanana](https://whc.unesco.org/en/list/1257/) | Madagascar | Natural | Recovered | 2010–2025 |
| [Djoudj National Bird Sanctuary](https://whc.unesco.org/en/list/25/) | Senegal | Natural | Recovered | 2000–2006 |
| [Niokolo-Koba National Park](https://whc.unesco.org/en/list/153/) | Senegal | Natural | Recovered | 2007–2024 |
| [Ngorongoro Conservation Area](https://whc.unesco.org/en/list/39/) | Tanzania | Natural | Recovered | 1984–1989 |
| [Ruins of Kilwa Kisiwani and Songo Mnara](https://whc.unesco.org/en/list/144/) | Tanzania | Cultural | Recovered | 2004–2014 |
| [Rwenzori Mountains National Park](https://whc.unesco.org/en/list/684/) | Uganda | Natural | Recovered | 1999–2004 |
| [Tombs of Buganda Kings at Kasubi](https://whc.unesco.org/en/list/1022/) | Uganda | Cultural | Recovered | 2010–2023 |

</details>

<details>
<summary><b>Asia & Pacific</b> · 13 sites</summary>

| Site | Country | Type | Status | Years |
|---|---|---|---|---|
| [Cultural Landscape of the Bamiyan Valley](https://whc.unesco.org/en/list/208/) | Afghanistan | Cultural | In danger | since 2003 |
| [Minaret and Archaeological Remains of Jam](https://whc.unesco.org/en/list/211/) | Afghanistan | Cultural | In danger | since 2002 |
| [Tropical Rainforest Heritage of Sumatra](https://whc.unesco.org/en/list/1167/) | Indonesia | Natural | In danger | since 2011 |
| [Nan Madol](https://whc.unesco.org/en/list/1503/) | Micronesia | Cultural | In danger | since 2016 |
| [East Rennell](https://whc.unesco.org/en/list/854/) | Solomon Islands | Natural | In danger | since 2013 |
| [Historic Centre of Shakhrisyabz](https://whc.unesco.org/en/list/885/) | Uzbekistan | Cultural | In danger | since 2016 |
| [Great Barrier Reef](https://whc.unesco.org/en/list/154/) | Australia | Natural | Under watch | since 2021 |
| [Angkor](https://whc.unesco.org/en/list/668/) | Cambodia | Cultural | Recovered | 1992–2004 |
| [Group of Monuments at Hampi](https://whc.unesco.org/en/list/241/) | India | Cultural | Recovered | 1999–2006 |
| [Manas Wildlife Sanctuary](https://whc.unesco.org/en/list/338/) | India | Natural | Recovered | 1992–2011 |
| [Kathmandu Valley](https://whc.unesco.org/en/list/121/) | Nepal | Cultural | Recovered | 2003–2007 |
| [Fort and Shalamar Gardens in Lahore](https://whc.unesco.org/en/list/171/) | Pakistan | Cultural | Recovered | 2000–2012 |
| [Rice Terraces of the Philippine Cordilleras](https://whc.unesco.org/en/list/722/) | Philippines | Cultural | Recovered | 2001–2012 |

</details>

<details>
<summary><b>Americas</b> · 17 sites</summary>

| Site | Country | Type | Status | Years |
|---|---|---|---|---|
| [City of Potosí](https://whc.unesco.org/en/list/420/) | Bolivia | Cultural | In danger | since 2014 |
| [Río Plátano Biosphere Reserve](https://whc.unesco.org/en/list/196/) | Honduras | Natural | In danger | since 2011 |
| [Islands and Protected Areas of the Gulf of California](https://whc.unesco.org/en/list/1182/) | Mexico | Natural | In danger | since 2019 |
| [Fortifications of Portobelo and San Lorenzo](https://whc.unesco.org/en/list/135/) | Panama | Cultural | In danger | since 2012 |
| [Chan Chan Archaeological Zone](https://whc.unesco.org/en/list/366/) | Peru | Cultural | In danger | since 1986 |
| [Historic Inner City of Paramaribo](https://whc.unesco.org/en/list/940/) | Suriname | Cultural | In danger | since 2026 |
| [Everglades National Park](https://whc.unesco.org/en/list/76/) | United States | Natural | In danger | since 2010 |
| [Coro and its Port](https://whc.unesco.org/en/list/658/) | Venezuela | Cultural | In danger | since 2005 |
| [National Museum of Brazil](https://en.wikipedia.org/wiki/2018_National_Museum_of_Brazil_fire) | Brazil | Cultural | Damaged, unlisted | damaged 2018 |
| [Cathedral of Our Lady of the Assumption](https://en.wikipedia.org/wiki/Cathedral_of_Our_Lady_of_the_Assumption,_Port-au-Prince) | Haiti | Cultural | Damaged, unlisted | damaged 2010 |
| [Belize Barrier Reef Reserve System](https://whc.unesco.org/en/list/764/) | Belize | Natural | Recovered | 2009–2018 |
| [Iguaçu National Park](https://whc.unesco.org/en/list/355/) | Brazil | Natural | Recovered | 1999–2001 |
| [Humberstone and Santa Laura Saltpeter Works](https://whc.unesco.org/en/list/1178/) | Chile | Cultural | Recovered | 2005–2019 |
| [Los Katíos National Park](https://whc.unesco.org/en/list/711/) | Colombia | Natural | Recovered | 2009–2015 |
| [Galápagos Islands](https://whc.unesco.org/en/list/1/) | Ecuador | Natural | Recovered | 2007–2010 |
| [Sangay National Park](https://whc.unesco.org/en/list/260/) | Ecuador | Natural | Recovered | 1992–2005 |
| [Yellowstone National Park](https://whc.unesco.org/en/list/28/) | United States | Natural | Recovered | 1995–2003 |

</details>

## How it works

A static site with no server, no keys and no build step.

```
vestigia-mundi/
├── index.html
├── css/style.css          # layout and the archival look
├── js/app.js              # map, filters, timeline and dossiers
├── data/sites.json        # the sites in danger, written by hand
├── data/heritage.json     # every other World Heritage site, generated
├── assets/mark.svg        # the mark, also used as favicon
├── docs/img/              # README images
├── tools/heritage/        # builds heritage.json from Wikidata
└── tools/banner/          # source of the README banner
```

- **Map:** [Leaflet](https://leafletjs.com) over Esri World Imagery, toned down with a CSS filter so the markers carry the colour.
- **Photos:** the lead image of each Wikipedia article, asked for in **a single request** for all sites and cached in the browser for a week. Author and licence come from the Commons API when a dossier opens.
- **The rest of the list:** `tools/heritage/build.py` asks Wikidata for every item with a UNESCO World Heritage number (P757), keeps one point per site and writes `data/heritage.json`. Wikidata is used because UNESCO's own feed sits behind a bot challenge.
- **Data:** the sites in danger are written by hand from UNESCO's [danger list](https://whc.unesco.org/en/danger/) and the decisions of the World Heritage Committee. Each site links to its official UNESCO record.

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
| `status` | `in-danger`, `watched`, `recovered`, `delisted` or `damaged` |
| `endangered` / `removed` | year it went on and came off the danger list (`removed` is also the year a site was delisted) |
| `watched` | year a site came under watch, for sites that were never listed |
| `damaged` | year a place outside the list was destroyed or badly damaged (no `whc`; its name links to Wikipedia) |
| `kind` | `cultural` (the default) or `natural` |
| `whc` | number of the site on [whc.unesco.org](https://whc.unesco.org/en/list/) |
| `wiki` | title of the English Wikipedia article whose lead photo is used |

## Accuracy

The list was last checked on **19 December 2026** against UNESCO's records, including the decisions of the 48th session of the Committee (Busan, July 2026): six sites added, among them Tyre, Sebastia and Tauric Chersonese, and Vienna taken off. The Committee meets once a year, usually in July, and sites move on and off the list at each session. If something here is out of date, [open an issue](https://github.com/Youssef-Da/vestigia-mundi/issues) with a link to the decision.

## Roadmap

- [x] Europe, the Mediterranean and the Middle East
- [x] Africa, Asia and the Pacific, and the Americas
- [x] Heritage damaged outside the official list
- [x] The whole World Heritage List as a background layer
- [x] Every site that ever left the danger list
- [x] More damaged heritage: Gaza, Lebanon, Syria, the South Caucasus, Tigray, Ukraine
- [ ] Still more damaged heritage: Gaza's libraries and archives, Sudan and Yemen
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
