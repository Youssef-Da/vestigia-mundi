'use strict';

const FIRST_YEAR = 1979;
const THIS_YEAR = 2026;

const STATUSES = {
  'in-danger': 'In danger',
  watched: 'Under watch',
  recovered: 'Recovered',
  delisted: 'Delisted',
  damaged: 'Damaged, unlisted',
};
const REGIONS = {
  all: 'All', europe: 'Europe', mediterranean: 'Mediterranean', 'middle-east': 'Middle East',
  africa: 'Africa', 'asia-pacific': 'Asia & Pacific', americas: 'Americas',
};
const THREATS = {
  conflict: 'Armed conflict', looting: 'Looting', development: 'Development',
  climate: 'Climate & disaster', neglect: 'Neglect', tourism: 'Tourism',
  poaching: 'Poaching', extraction: 'Mining, oil & dams',
};

const $ = (sel) => document.querySelector(sel);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fold = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const glyph = (status) => `<i class="glyph ${status}"></i>`;

const state = {
  statuses: new Set(Object.keys(STATUSES)),
  region: 'all',
  threats: new Set(),
  query: '',
  year: THIS_YEAR,
  selected: null,
};
let sites = [];
let heritage = [];
let showHeritage = true;
const heritageLayer = L.layerGroup();
let photos = {};
const markers = new Map();

// A site's status in a given year, or null if it was not on any list yet.
function statusIn(site, year) {
  const start = site.endangered ?? site.watched ?? site.damaged ?? site.removed;
  if (year < start) return null;
  if (site.status === 'damaged') return 'damaged';
  if (site.removed && year >= site.removed) return site.status;
  return site.status === 'watched' ? 'watched' : 'in-danger';
}

function filtered() {
  const q = fold(state.query.trim());
  return sites.filter((s) => {
    const st = statusIn(s, state.year);
    if (!st || !state.statuses.has(st)) return false;
    if (state.region !== 'all' && s.region !== state.region) return false;
    if (state.threats.size && !s.threats.some((t) => state.threats.has(t))) return false;
    return !q || fold(`${s.name} ${s.country}`).includes(q);
  });
}

/* ---------------- Map ---------------- */

const map = L.map('map', { preferCanvas: true, zoomControl: true, minZoom: 2, maxZoom: 15, worldCopyJump: true, attributionControl: true })
  .setView([20, 20], 2);
map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  attribution: 'Imagery &copy; Esri, Maxar, Earthstar Geographics',
  maxZoom: 15,
}).addTo(map);

function markerIcon(status, selected) {
  const cls = ['marker', status === 'in-danger' ? 'pulse' : '', selected ? 'selected' : ''].join(' ');
  return L.divIcon({ className: '', iconSize: [22, 22], html: `<div class="${cls}">${glyph(status)}</div>` });
}

function drawMap(visible) {
  const ids = new Set(visible.map((s) => s.id));
  for (const s of sites) {
    let m = markers.get(s.id);
    if (!ids.has(s.id)) { m?.remove(); continue; }
    const icon = markerIcon(statusIn(s, state.year), state.selected === s.id);
    if (!m) {
      m = L.marker([s.lat, s.lon], { icon, riseOnHover: true, keyboard: false })
        .bindTooltip(esc(s.name), { className: 'label', direction: 'top', offset: [0, -10] })
        .on('click', () => open(s.id));
      markers.set(s.id, m);
    } else {
      m.setIcon(icon);
    }
    m.addTo(map);
  }
}

// Every other World Heritage site, drawn as a fine dot under the main markers.
function buildHeritage() {
  const known = new Set(sites.map((s) => s.whc));
  heritage = heritage.filter((h) => !known.has(h.whc));
  for (const h of heritage) {
    L.circleMarker([h.lat, h.lon], { radius: 2.6, stroke: false, fillColor: '#ebe3d3', fillOpacity: 0.5, bubblingMouseEvents: false })
      .bindTooltip(esc(h.name), { className: 'label', direction: 'top', offset: [0, -4] })
      .on('click', () => openHeritage(h.whc))
      .addTo(heritageLayer);
  }
  $('#heritage-n').textContent = heritage.length.toLocaleString('en');
  heritageLayer.addTo(map);
}

$('#heritage-toggle').addEventListener('click', () => {
  showHeritage = !showHeritage;
  $('#heritage-toggle').classList.toggle('on', showHeritage);
  $('#heritage-toggle').setAttribute('aria-pressed', showHeritage);
  showHeritage ? heritageLayer.addTo(map) : heritageLayer.remove();
});

const fmtCoord = (v, pos, neg) => `${Math.abs(v).toFixed(2)}°${v >= 0 ? pos : neg}`;
map.on('mousemove', (e) => {
  $('#cursor').textContent = `${fmtCoord(e.latlng.lat, 'N', 'S')}  ${fmtCoord(e.latlng.wrap().lng, 'E', 'W')}`;
});

/* ---------------- Register ---------------- */

function drawTally() {
  const n = Object.fromEntries(Object.keys(STATUSES).map((k) => [k, 0]));
  for (const s of sites) { const st = statusIn(s, state.year); if (st) n[st]++; }
  $('#tally').innerHTML = Object.entries(STATUSES).map(([k, label]) =>
    `<div><dd>${n[k]}</dd><dt>${glyph(k)}${{ 'in-danger': 'Danger', watched: 'Watch', damaged: 'Damaged' }[k] ?? label}</dt></div>`).join('');
  return n;
}

function drawControls(counts) {
  $('#statuses').innerHTML = Object.entries(STATUSES).map(([k, label]) =>
    `<button class="status${state.statuses.has(k) ? ' on' : ''}" data-k="${k}" aria-pressed="${state.statuses.has(k)}">
      ${glyph(k)}${label}<span class="n">${counts[k]}</span></button>`).join('');
  $('#regions').innerHTML = Object.entries(REGIONS).map(([k, label]) =>
    `<button class="tab" role="tab" data-k="${k}" aria-selected="${state.region === k}">${label}</button>`).join('');
  $('#threats').innerHTML = Object.entries(THREATS).map(([k, label]) =>
    `<button class="threat${state.threats.has(k) ? ' on' : ''}" data-k="${k}" aria-pressed="${state.threats.has(k)}">${label}</button>`).join('');
}

const toggle = (set, k) => (set.has(k) ? set.delete(k) : set.add(k));
$('#statuses').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) { toggle(state.statuses, b.dataset.k); render(); } });
$('#threats').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) { toggle(state.threats, b.dataset.k); render(); } });
$('#regions').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) { state.region = b.dataset.k; render(); } });

const ORDER = { 'in-danger': 0, damaged: 1, watched: 2, delisted: 3, recovered: 4 };

function heritageMatches() {
  const q = fold(state.query.trim());
  if (q.length < 2) return [];
  return heritage.filter((h) => fold(`${h.name} ${h.country}`).includes(q)).slice(0, 40);
}

function drawList(visible) {
  const extra = heritageMatches();
  const extraHtml = extra.length ? `<li><h3><span>Other World Heritage</span><span>${extra.length}</span></h3><ol class="group">${extra.map((h) =>
    `<li class="item${state.selected === `whc-${h.whc}` ? ' selected' : ''}" data-id="whc-${h.whc}">
      <span class="no"></span>
      <span class="thumb"${h.image ? ` style="background-image:url('${commonsThumb(h.image, 250)}')"` : ''}></span>
      <span><b>${esc(h.name)}</b><small><i class="glyph heritage"></i>${esc(h.country)}</small></span></li>`).join('')}</ol></li>` : '';
  if (!visible.length && !extra.length) { $('#list').innerHTML = '<li class="empty">No sites match these filters.</li>'; return; }
  const groups = Object.keys(REGIONS).filter((r) => r !== 'all');
  $('#list').innerHTML = groups.map((r) => {
    const rows = visible.filter((s) => s.region === r).sort((a, b) =>
      ORDER[statusIn(a, state.year)] - ORDER[statusIn(b, state.year)] || a.name.localeCompare(b.name));
    if (!rows.length) return '';
    return `<li><h3><span>${REGIONS[r]}</span><span>${rows.length}</span></h3><ol class="group">${rows.map((s) => {
      const p = photos[s.id];
      return `<li class="item${state.selected === s.id ? ' selected' : ''}" data-id="${s.id}">
        <span class="no">${String(s.no).padStart(2, '0')}</span>
        <span class="thumb"${p ? ` style="background-image:url('${p.thumb}')"` : ''}></span>
        <span><b>${esc(s.name)}</b><small>${glyph(statusIn(s, state.year))}${esc(s.country)}</small></span></li>`;
    }).join('')}</ol></li>`;
  }).join('') + extraHtml;
}

$('#list').addEventListener('click', (e) => {
  const li = e.target.closest('.item');
  if (!li) return;
  const id = li.dataset.id;
  id.startsWith('whc-') ? openHeritage(+id.slice(4), { fly: true }) : open(id, { fly: true });
  $('#register').classList.remove('open');
});
$('#search').addEventListener('input', (e) => { state.query = e.target.value; render(); });
$('#menu').addEventListener('click', () => $('#register').classList.toggle('open'));

/* ---------------- Timeline ---------------- */

function drawBars() {
  const years = THIS_YEAR - FIRST_YEAR + 1;
  const counts = Array.from({ length: years }, (_, i) => sites.filter((s) => statusIn(s, FIRST_YEAR + i) === 'in-danger').length);
  const max = Math.max(...counts);
  const svg = $('#bars');
  svg.setAttribute('viewBox', `0 0 ${years} ${max}`);
  svg.innerHTML = counts.map((v, i) =>
    `<rect x="${i + 0.15}" y="${max - v}" width="0.7" height="${v}" class="${FIRST_YEAR + i <= state.year ? 'on' : ''}"><title>${FIRST_YEAR + i}: ${v} in danger</title></rect>`).join('');
}

function setYear(y) {
  state.year = Math.min(THIS_YEAR, Math.max(FIRST_YEAR, y));
  $('#year').value = state.year;
  render();
}
function drawTicks() {
  const pos = (y) => ((y - FIRST_YEAR) / (THIS_YEAR - FIRST_YEAR)) * 100;
  $('#ticks').innerHTML = [FIRST_YEAR, 1990, 2000, 2010, THIS_YEAR].map((y) => `<span style="left:${pos(y)}%">${y}</span>`).join('');
}

$('#year').addEventListener('input', (e) => setYear(+e.target.value));

let timer = null;
const playIcon = (playing) => ($('#play').innerHTML = playing
  ? '<svg viewBox="0 0 16 16"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>'
  : '<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>');
$('#play').addEventListener('click', () => {
  if (timer) { clearInterval(timer); timer = null; playIcon(false); return; }
  if (state.year >= THIS_YEAR) setYear(FIRST_YEAR);
  playIcon(true);
  timer = setInterval(() => {
    setYear(state.year + 1);
    if (state.year >= THIS_YEAR) { clearInterval(timer); timer = null; playIcon(false); }
  }, 240);
});

/* ---------------- Dossier ---------------- */

function lifeline(s) {
  if (s.status === 'damaged') return '';
  const span = THIS_YEAR - s.inscribed || 1;
  const x = (y) => ((y - s.inscribed) / span) * 100;
  const from = s.endangered ?? s.watched ?? s.removed;
  const to = s.removed ?? THIS_YEAR;
  const color = { 'in-danger': 'var(--danger)', watched: 'var(--watched)', recovered: 'var(--danger)', delisted: 'var(--danger)' }[s.status];
  const after = s.status === 'recovered' ? `<rect x="${x(to)}%" y="11" width="${100 - x(to)}%" height="4" fill="var(--recovered)"/>` : '';
  const end = s.status === 'delisted'
    ? `<line x1="${x(to)}%" x2="${x(to)}%" y1="6" y2="20" stroke="var(--delisted)" stroke-width="2"/>` : '';
  return `<svg role="img" aria-label="Timeline of the site">
    <rect x="0" y="12" width="${s.status === 'delisted' ? x(to) : 100}%" height="2" fill="var(--rule)"/>
    <rect x="${x(from)}%" y="11" width="${Math.max(x(to) - x(from), 0.8)}%" height="4" fill="${color}"/>${after}${end}
    <text x="0" y="32">${s.inscribed}</text>
    ${from > s.inscribed + span * 0.12 && from < THIS_YEAR - span * 0.12 ? `<text x="${x(from)}%" y="32" text-anchor="middle">${from}</text>` : ''}
    ${s.removed && s.removed < THIS_YEAR - span * 0.12 ? `<text x="${x(to)}%" y="32" text-anchor="middle">${to}</text>` : ''}
    <text x="100%" y="32" text-anchor="end">${s.status === 'delisted' ? '' : THIS_YEAR}</text></svg>`;
}

function open(id, { fly = false } = {}) {
  const s = sites.find((x) => x.id === id);
  if (!s) return;
  state.selected = id;
  history.replaceState(null, '', `${location.search}#${id}`);
  const status = s.status;
  const facts = s.status === 'damaged' ? [
    ['World Heritage', 'Not inscribed'],
    ['Damaged', s.damaged],
  ] : [
    ['Inscribed', s.inscribed],
    s.endangered ? ['On danger list', s.endangered] : s.watched ? ['Under watch since', s.watched] : ['On danger list', 'Never'],
    [s.status === 'delisted' ? 'Delisted' : s.removed ? 'Removed from list' : 'Years on list',
      s.removed ?? (s.endangered ? (THIS_YEAR > s.endangered ? `${THIS_YEAR - s.endangered}` : 'Added this year') : '—')],
  ];
  facts.push(['Coordinates', `${fmtCoord(s.lat, 'N', 'S')} ${fmtCoord(s.lon, 'E', 'W')}`]);
  $('#dossier-body').innerHTML = `
    <div class="eyebrow">${glyph(status)}${STATUSES[status]} · ${s.kind === 'natural' ? 'Natural' : 'Cultural'} site · No. ${String(s.no).padStart(2, '0')}</div>
    <h2>${esc(s.name)}</h2>
    <p class="country">${esc(s.country)}</p>
    <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <div class="lifeline">${lifeline(s)}</div>
    <p class="summary">${esc(s.summary)}</p>
    <div class="tags">${s.threats.map((t) => `<span>${THREATS[t]}</span>`).join('')}</div>
    <div class="links">
      ${s.whc ? `<a href="https://whc.unesco.org/en/list/${s.whc}/" target="_blank" rel="noopener">UNESCO ↗</a>` : ''}
      <a href="https://en.wikipedia.org/wiki/${encodeURIComponent(s.wiki.replace(/ /g, '_'))}" target="_blank" rel="noopener">Wikipedia ↗</a>
      <button id="copy">Copy link</button>
    </div>`;
  $('#copy').onclick = async () => {
    await navigator.clipboard?.writeText(location.href);
    $('#copy').textContent = 'Copied';
  };
  drawPhoto(s);
  $('#dossier').hidden = false;
  document.body.classList.add('reading');
  $('#dossier').scrollTop = 0;
  if (fly) map.flyTo([s.lat, s.lon], Math.max(map.getZoom(), 7), { duration: 0.9 });
  render();
}

const commonsThumb = (file, w) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`;

function openHeritage(whc, { fly = false } = {}) {
  const h = heritage.find((x) => x.whc === whc);
  if (!h) return;
  state.selected = `whc-${whc}`;
  history.replaceState(null, '', `${location.search}#whc-${whc}`);
  $('#dossier-body').innerHTML = `
    <div class="eyebrow"><i class="glyph heritage"></i>World Heritage · not on the danger list</div>
    <h2>${esc(h.name)}</h2>
    <p class="country">${esc(h.country)}</p>
    <dl class="facts">
      <div><dt>UNESCO No.</dt><dd>${h.whc}</dd></div>
      <div><dt>Coordinates</dt><dd>${fmtCoord(h.lat, 'N', 'S')} ${fmtCoord(h.lon, 'E', 'W')}</dd></div>
    </dl>
    <p class="summary muted">On the World Heritage List and not in danger today, like ${heritage.length.toLocaleString('en')} other sites on this map.</p>
    <div class="links">
      <a href="https://whc.unesco.org/en/list/${h.whc}/" target="_blank" rel="noopener">UNESCO ↗</a>
      <a href="https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(h.name)}" target="_blank" rel="noopener">Wikipedia ↗</a>
      <button id="copy">Copy link</button>
    </div>`;
  $('#copy').onclick = async () => { await navigator.clipboard?.writeText(location.href); $('#copy').textContent = 'Copied'; };
  const fig = $('#photo');
  if (h.image) {
    const page = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(h.image)}`;
    fig.className = 'photo';
    fig.innerHTML = `<div class="img" role="img" aria-label="${esc(h.name)}" style="background-image:url('${commonsThumb(h.image, 960)}')"></div>
      <figcaption><a href="${page}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption>`;
    credit(h.image).then((c) => {
      if (c && state.selected === `whc-${whc}`) {
        fig.querySelector('figcaption').innerHTML = `Photo: ${esc(c.artist)} · <a href="${page}" target="_blank" rel="noopener">${esc(c.license)}</a>`;
      }
    });
  } else {
    fig.className = 'photo none';
    fig.innerHTML = '<div class="img"><img src="assets/mark.svg" alt=""></div>';
  }
  $('#dossier').hidden = false;
  document.body.classList.add('reading');
  $('#dossier').scrollTop = 0;
  if (fly) map.flyTo([h.lat, h.lon], Math.max(map.getZoom(), 7), { duration: 0.9 });
  render();
}

function drawPhoto(s) {
  const fig = $('#photo');
  const p = photos[s.id];
  if (!p) {
    fig.className = 'photo none';
    fig.innerHTML = '<div class="img"><img src="assets/mark.svg" alt=""></div>';
    return;
  }
  fig.className = 'photo';
  const page = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file)}`;
  fig.innerHTML = `<div class="img" role="img" aria-label="${esc(s.name)}" style="background-image:url('${p.large}')"></div>
    <figcaption><a href="${page}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption>`;
  credit(p.file).then((c) => {
    if (c && state.selected === s.id) {
      fig.querySelector('figcaption').innerHTML = `Photo: ${esc(c.artist)} · <a href="${page}" target="_blank" rel="noopener">${esc(c.license)}</a>`;
    }
  });
}

// Author and licence of a Commons file, asked only when its dossier is opened.
const credits = {};
async function credit(file) {
  if (file in credits) return credits[file];
  try {
    const q = new URLSearchParams({ action: 'query', format: 'json', origin: '*', prop: 'imageinfo',
      iiprop: 'extmetadata', iiextmetadatafilter: 'Artist|LicenseShortName', titles: `File:${file}` });
    const j = await (await fetch(`https://commons.wikimedia.org/w/api.php?${q}`)).json();
    const meta = Object.values(j.query.pages)[0]?.imageinfo?.[0]?.extmetadata;
    const tmp = document.createElement('div');
    tmp.innerHTML = meta?.Artist?.value ?? 'Unknown';
    credits[file] = { artist: tmp.textContent.trim().slice(0, 80), license: meta?.LicenseShortName?.value ?? 'See licence' };
  } catch {
    credits[file] = null;
  }
  return credits[file];
}

function close() {
  $('#dossier').hidden = true;
  document.body.classList.remove('reading');
  state.selected = null;
  history.replaceState(null, '', location.pathname + location.search);
  render();
}
$('#close').addEventListener('click', close);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') close();
  if (e.key === '/' && document.activeElement !== $('#search')) { e.preventDefault(); $('#search').focus(); }
});

/* ---------------- Photos ---------------- */

// Lead images from Wikipedia, in as few requests as possible, cached for a week.
async function loadPhotos() {
  const KEY = 'vestigia:photos:v3';
  try {
    const cached = JSON.parse(localStorage.getItem(KEY));
    if (cached && Date.now() - cached.t < 7 * 864e5) { photos = cached.photos; return; }
  } catch { /* ignore a broken cache */ }
  // The API takes at most 50 titles per request.
  const alias = {};
  const pages = {};
  for (let i = 0; i < sites.length; i += 50) {
    const q = new URLSearchParams({ action: 'query', format: 'json', origin: '*', prop: 'pageimages', piprop: 'thumbnail|name',
      pithumbsize: '960', pilimit: '50', redirects: '1', titles: sites.slice(i, i + 50).map((s) => s.wiki).join('|') });
    const j = await (await fetch(`https://en.wikipedia.org/w/api.php?${q}`)).json();
    for (const r of [...(j.query.normalized ?? []), ...(j.query.redirects ?? [])]) alias[r.from] = r.to;
    for (const p of Object.values(j.query.pages)) pages[p.title] = p;
  }
  for (const s of sites) {
    let t = s.wiki;
    while (alias[t]) t = alias[t];
    const p = pages[t];
    if (p?.thumbnail) {
      const large = p.thumbnail.source;
      photos[s.id] = { large, thumb: large.replace(/\/\d+px-/, '/250px-'), file: p.pageimage };
    }
  }
  localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), photos }));
}

/* ---------------- Boot ---------------- */

function render() {
  const counts = drawTally();
  drawControls(counts);
  const visible = filtered();
  drawList(visible);
  drawMap(visible);
  drawBars();
  $('#year-label').textContent = state.year;
}

(async () => {
  const [data, all] = await Promise.all([
    fetch('data/sites.json').then((r) => r.json()),
    fetch('data/heritage.json').then((r) => r.json()).catch(() => ({ sites: [] })),
  ]);
  heritage = all.sites;
  sites = data.sites.map((s, i) => ({ ...s, no: i + 1 }));
  $('#reviewed').textContent = `Reviewed ${new Date(data.reviewed).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`;
  const y = +new URLSearchParams(location.search).get('year');
  if (y) { state.year = Math.min(THIS_YEAR, Math.max(FIRST_YEAR, y)); $('#year').value = state.year; }
  drawTicks();
  buildHeritage();
  render();
  map.fitBounds(sites.map((s) => [s.lat, s.lon]), { paddingTopLeft: [40, 60], paddingBottomRight: [40, 120] });
  try { await loadPhotos(); } catch (e) { console.warn('Photos unavailable', e); }
  render();
  const id = location.hash.slice(1);
  if (id.startsWith('whc-')) openHeritage(+id.slice(4), { fly: true });
  else if (id) open(id, { fly: true });
})();
