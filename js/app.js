'use strict';

const $ = (sel) => document.querySelector(sel);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const glyph = (status) => `<i class="glyph ${status}"></i>`;

const GRAVITY = ['in-danger', 'damaged', 'at-risk', 'watched', 'delisted', 'restored', 'recovered'];

const state = {
  statuses: new Set(Object.keys(STATUSES)),
  region: 'all',
  threats: new Set(),
  query: '',
  sort: 'region',
  year: THIS_YEAR,
  selected: null,
};
let sites = [];
let heritage = [];
let showHeritage = true;
const heritageLayer = L.layerGroup();
let photos = {};
const markers = new Map();

function filtered() {
  const list = sites.filter((s) => {
    const st = statusIn(s, state.year);
    if (!st || !state.statuses.has(st)) return false;
    if (state.region !== 'all' && s.region !== state.region) return false;
    return !state.threats.size || s.threats.some((t) => state.threats.has(t));
  });
  const words = fold(state.query).split(/\s+/).filter(Boolean);
  const found = (field) => list.filter((s) => words.every((w) => s[field].includes(w)));
  // Names and countries first; the summaries only when those say nothing.
  const byName = found('text');
  return byName.length || heritageMatches().length ? byName : found('prose');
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

// Sites closer than a glyph's width are drawn as one, with their number, until the zoom separates them.
function clusters(visible) {
  const zoom = map.getZoom();
  const reach = zoom >= 14 ? 0 : 15;
  const groups = [];
  for (const s of visible) {
    const p = map.project([s.lat, s.lon], zoom);
    const near = s.id !== state.selected && groups.find((g) => !g.alone && Math.hypot(g.p.x - p.x, g.p.y - p.y) < reach);
    if (near) near.sites.push(s);
    else groups.push({ p, sites: [s], alone: s.id === state.selected });
  }
  return groups;
}

// A group takes the shape of its gravest status, in the order of the legend.
const worst = (group) => {
  const present = new Set(group.map((s) => statusIn(s, state.year)));
  return GRAVITY.find((k) => present.has(k));
};

function clusterTip(group) {
  const n = {};
  for (const s of group) { const st = statusIn(s, state.year); n[st] = (n[st] ?? 0) + 1; }
  return `<b>${group.length} sites</b><br>${Object.keys(STATUSES).filter((k) => n[k]).map((k) => `${n[k]} ${STATUSES[k].toLowerCase()}`).join(' · ')}`;
}

// Markers are kept between renders and only touched when their look changes.
function drawMap(visible) {
  const wanted = new Map();
  for (const g of clusters(visible)) {
    if (g.sites.length === 1) {
      const s = g.sites[0];
      const status = statusIn(s, state.year);
      const selected = state.selected === s.id;
      wanted.set(s.id, { look: `${status} ${selected}`, make: () => L.marker([s.lat, s.lon], { icon: markerIcon(status, selected), riseOnHover: true, keyboard: false, zIndexOffset: selected ? 1000 : 0 })
        .bindTooltip(esc(s.name), { className: 'label', direction: 'top', offset: [0, -10] })
        .on('click', () => open(s.id)) });
    } else {
      const lat = g.sites.reduce((t, s) => t + s.lat, 0) / g.sites.length;
      const lon = g.sites.reduce((t, s) => t + s.lon, 0) / g.sites.length;
      const tip = clusterTip(g.sites);
      wanted.set(`+${g.sites.map((s) => s.id).join()}`, { look: tip, make: () => L.marker([lat, lon], { keyboard: false, riseOnHover: true,
        icon: L.divIcon({ className: '', iconSize: [22, 22], html: `<div class="marker cluster">${glyph(worst(g.sites))}<b>${g.sites.length}</b></div>` }) })
        .bindTooltip(tip, { className: 'label', direction: 'top', offset: [0, -12] })
        .on('click', () => map.fitBounds(g.sites.map((s) => [s.lat, s.lon]), { padding: [90, 90], maxZoom: 14, animate: !calm.matches })) });
    }
  }
  for (const [key, m] of markers) {
    if (wanted.get(key)?.look !== m.look) { m.marker.remove(); markers.delete(key); }
  }
  for (const [key, w] of wanted) {
    if (!markers.has(key)) markers.set(key, { look: w.look, marker: w.make().addTo(map) });
  }
}
map.on('zoomend', () => drawMap(filtered()));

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

// The tally doubles as the status filter and the legend.
function drawTally() {
  const n = Object.fromEntries(Object.keys(STATUSES).map((k) => [k, 0]));
  for (const s of sites) { const st = statusIn(s, state.year); if (st) n[st]++; }
  for (const b of $('#tally').children) {
    const k = b.dataset.k;
    b.querySelector('b').textContent = k === 'all' ? Object.values(n).reduce((a, v) => a + v, 0) : n[k];
    b.setAttribute('aria-pressed', k === 'all' ? state.statuses.size === Object.keys(STATUSES).length : state.statuses.has(k));
  }
}

function buildControls() {
  $('#tally').innerHTML = Object.entries(STATUSES).map(([k, label]) =>
    `<button data-k="${k}" title="${MEANING[k]}"><b></b><span>${glyph(k)}${label.replace(/^(In|Under) /, '')}</span></button>`).join('')
    + '<button data-k="all" title="Show every status"><b></b><span>All</span></button>';
  $('#regions').innerHTML = Object.entries(REGIONS).map(([k, label]) => `<button class="tab" data-k="${k}">${label}</button>`).join('');
  $('#threats').innerHTML = Object.entries(THREATS).map(([k, label]) => `<button class="threat" data-k="${k}">${esc(label)}</button>`).join('');
}

function drawControls() {
  for (const b of $('#regions').children) b.setAttribute('aria-pressed', state.region === b.dataset.k);
  for (const b of $('#threats').children) b.setAttribute('aria-pressed', state.threats.has(b.dataset.k));
  $('#threat-label').textContent = [...state.threats].map((t) => THREATS[t]).join(', ') || 'any';
}

const toggle = (set, k) => (set.has(k) ? set.delete(k) : set.add(k));
// The first click on a status shows it alone; further clicks add or take away.
$('#tally').addEventListener('click', (e) => {
  const k = e.target.closest('[data-k]')?.dataset.k;
  if (!k) return;
  const all = Object.keys(STATUSES);
  if (k === 'all') state.statuses = new Set(all);
  else if (state.statuses.size === all.length) state.statuses = new Set([k]);
  else {
    toggle(state.statuses, k);
    if (!state.statuses.size) state.statuses = new Set(all);
  }
  render();
});
$('#threats').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) { toggle(state.threats, b.dataset.k); render(); } });
$('#regions').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) { state.region = b.dataset.k; render(); } });

const ORDER = Object.fromEntries(Object.keys(STATUSES).map((k, i) => [k, i]));
function heritageMatches() {
  const q = fold(state.query.trim());
  if (q.length < 2) return [];
  return heritage.filter((h) => q.split(/\s+/).every((w) => h.text.includes(w)));
}

const row = (id, no, thumb, name, icon, small) => `<li><button class="item${state.selected === id ? ' selected' : ''}" data-id="${id}">
  <span class="no">${no}</span><span class="thumb">${thumb ? `<img src="${esc(thumb)}" alt="" loading="lazy" decoding="async">` : ''}</span>
  <span><b>${esc(name)}</b><small>${glyph(icon)}${esc(small)}</small></span></button></li>`;
const group = (title, count, rows) => `<li><h3><span>${title}</span><span>${count}</span></h3><ol class="group">${rows.join('')}</ol></li>`;

function drawList(visible) {
  const line = (s) => {
    const st = statusIn(s, state.year);
    return row(s.id, String(s.no).padStart(3, '0'), photos[s.id]?.thumb, s.name, st, `${s.country} · ${since(s, state.year)}`);
  };
  const byName = (a, b) => a.name.localeCompare(b.name);
  let html;
  if (state.sort === 'region') {
    html = Object.keys(REGIONS).map((r) => {
      const rows = visible.filter((s) => s.region === r).sort((a, b) => ORDER[statusIn(a, state.year)] - ORDER[statusIn(b, state.year)] || byName(a, b));
      return rows.length ? group(REGIONS[r], rows.length, rows.map(line)) : '';
    }).join('');
  } else {
    const rows = [...visible].sort(state.sort === 'name' ? byName : (a, b) => since(b, state.year) - since(a, state.year) || byName(a, b));
    html = rows.length ? group(state.sort === 'name' ? 'By name' : 'Most recent first', rows.length, rows.map(line)) : '';
  }
  const extra = heritageMatches();
  if (extra.length) {
    html += group('Other World Heritage', extra.length > 40 ? `40 of ${extra.length}` : extra.length,
      extra.slice(0, 40).map((h) => row(`whc-${h.whc}`, '', h.image && commonsThumb(h.image, 250), h.name, 'heritage', h.country)));
  }
  $('#count').textContent = `${visible.length} ${visible.length === 1 ? 'site' : 'sites'}`;
  $('#reset').hidden = !(state.query || state.threats.size || state.region !== 'all' || state.statuses.size < Object.keys(STATUSES).length);
  html ||= '<li class="empty">No sites match these filters.</li>';
  if (html === drawList.last) return;
  drawList.last = html;
  const focused = $('#list').contains(document.activeElement) ? document.activeElement.dataset.id : null;
  $('#list').innerHTML = html;
  if (focused) $(`#list [data-id="${focused}"]`)?.focus({ preventScroll: true });
}

function openAny(id, options) {
  if (id.startsWith('whc-')) {
    const main = sites.find((s) => s.whc === +id.slice(4));
    return main ? open(main.id, options) : openHeritage(+id.slice(4), options);
  }
  return open(id, options);
}
$('#list').addEventListener('click', (e) => {
  const item = e.target.closest('.item');
  if (!item) return;
  openAny(item.dataset.id, { fly: true });
  toggleRegister(false);
});
// A photo that fails to load leaves the plain frame.
$('#list').addEventListener('error', (e) => { if (e.target.tagName === 'IMG') e.target.remove(); }, true);
$('#sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); $('#list').scrollTop = 0; });
$('#reset').addEventListener('click', () => {
  Object.assign(state, { statuses: new Set(Object.keys(STATUSES)), region: 'all', query: '' });
  state.threats.clear();
  $('#search').value = '';
  render();
  $('#search').focus();
});
$('#search').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#list .item')?.click(); });
$('#search').addEventListener('input', (e) => { state.query = e.target.value; render(); });
function toggleRegister(on) {
  $('#register').classList.toggle('open', on);
  $('#menu').setAttribute('aria-expanded', $('#register').classList.contains('open'));
}
$('#menu').addEventListener('click', () => toggleRegister());

/* ---------------- Timeline ---------------- */

function drawBars() {
  const years = THIS_YEAR - FIRST_YEAR + 1;
  const counts = Array.from({ length: years }, (_, i) => sites.filter((s) => statusIn(s, FIRST_YEAR + i) === 'in-danger').length);
  const max = Math.max(...counts);
  const svg = $('#bars');
  svg.setAttribute('viewBox', `0 0 ${years} ${max}`);
  if (drawBars.max === max) {
    [...svg.children].forEach((b, i) => b.classList.toggle('on', FIRST_YEAR + i <= state.year));
    return;
  }
  drawBars.max = max;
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

// The address always leads back to what is on screen: the year and the open dossier.
function setAddress() {
  const q = new URLSearchParams(location.search);
  state.year === THIS_YEAR ? q.delete('year') : q.set('year', state.year);
  history.replaceState(null, '', `${location.pathname}${q.size ? `?${q}` : ''}${state.selected ? `#${state.selected}` : ''}`);
}

let timer = null;
function stop() { clearInterval(timer); timer = null; playIcon(false); setAddress(); }
$('#year').addEventListener('input', (e) => { if (timer) stop(); setYear(+e.target.value); });
$('#year').addEventListener('change', setAddress);

function playIcon(playing) {
  $('#play').innerHTML = playing
    ? '<svg viewBox="0 0 16 16"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>'
    : '<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>';
  $('#play').setAttribute('aria-label', playing ? 'Pause the timeline' : 'Play the timeline');
}
$('#play').addEventListener('click', () => {
  if (timer) { stop(); return; }
  if (state.year >= THIS_YEAR) setYear(FIRST_YEAR);
  playIcon(true);
  timer = setInterval(() => {
    setYear(state.year + 1);
    if (state.year >= THIS_YEAR) stop();
  }, calm.matches ? 900 : 240);
});

/* ---------------- Dossier ---------------- */

function lifeline(s) {
  if (!s.inscribed || !(s.endangered || s.watched || s.removed)) return '';
  const span = THIS_YEAR - s.inscribed || 1;
  const x = (y) => ((y - s.inscribed) / span) * 100;
  const from = s.endangered ?? s.watched ?? s.removed;
  const to = s.removed ?? THIS_YEAR;
  const color = { 'in-danger': 'var(--danger)', watched: 'var(--watched)', recovered: 'var(--danger)', delisted: 'var(--danger)' }[s.status];
  const after = s.status === 'recovered' ? `<rect x="${x(to)}%" y="11" width="${100 - x(to)}%" height="4" fill="var(--recovered)"/>` : '';
  const end = s.status === 'delisted'
    ? `<line x1="${x(to)}%" x2="${x(to)}%" y1="6" y2="20" stroke="var(--delisted)" stroke-width="2"/>` : '';
  return `<svg aria-hidden="true">
    <rect x="0" y="12" width="${s.status === 'delisted' ? x(to) : 100}%" height="2" fill="var(--rule)"/>
    <rect x="${x(from)}%" y="11" width="${Math.max(x(to) - x(from), 0.8)}%" height="4" fill="${color}"/>${after}${end}
    <text x="0" y="32">${s.inscribed}</text>
    ${from > s.inscribed + span * 0.12 && from < THIS_YEAR - span * 0.12 ? `<text x="${x(from)}%" y="32" text-anchor="middle">${from}</text>` : ''}
    ${s.removed && s.removed < THIS_YEAR - span * 0.12 ? `<text x="${x(to)}%" y="32" text-anchor="middle">${to}</text>` : ''}
    <text x="100%" y="32" text-anchor="end">${s.status === 'delisted' ? '' : THIS_YEAR}</text></svg>`;
}

function facts(s, status) {
  const host = s.within && heritage.concat(sites).find((h) => h.whc === s.within);
  const list = [
    s.inscribed ? ['Inscribed', s.inscribed] : host ? ['Part of', `<button class="inline" data-open="whc-${host.whc}">${esc(host.name)}</button>`] : ['World Heritage', 'Not inscribed'],
  ];
  if (s.damaged) list.push(['Damaged', s.damaged]);
  if (s.restored) list.push(['Restored', s.restored]);
  if (s.risk) list.push(['At risk since', s.risk]);
  if (s.watched) list.push(['Under watch since', s.watched]);
  if (s.endangered) list.push(['On danger list', s.endangered]);
  if (s.removed) list.push([status === 'delisted' ? 'Delisted' : 'Off danger list', s.removed]);
  else if (s.endangered) list.push(['Years on list', THIS_YEAR - s.endangered || 'Added this year']);
  return list;
}

const where = (s) => ['Coordinates', `${fmtCoord(s.lat, 'N', 'S')} ${fmtCoord(s.lon, 'E', 'W')}`];
const factList = (list) => `<dl class="facts">${list.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const KINDS = { natural: 'Natural', cultural: 'Cultural', mixed: 'Mixed' };
const wikipedia = (title) => `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;
const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${text}</a>`;
const hostOf = (url) => new URL(url).hostname.replace(/^www\./, '');

function sourceList(s) {
  const rows = s.sources.filter((x) => /^https?:/.test(x.url));
  const report = `https://github.com/Youssef-Da/vestigia-mundi/issues/new?title=${encodeURIComponent(`Correction: ${s.name} (${s.id})`)}`;
  return `<section class="sources"><h3>Sources</h3><ol>${rows.map((x) =>
    `<li>${link(x.url, esc(x.title))}<small>${esc(hostOf(x.url))}</small></li>`).join('')}</ol>
    <p>${link(report, 'Report an error in this record')}</p></section>`;
}

// Width and height of the map that the open dossier hides.
const covered = () => (innerWidth <= 860 ? [0, $('#dossier').offsetHeight] : [$('#dossier').offsetWidth, 0]);

// Shared by both kinds of dossier: address, focus, map and the parts of serial sites.
function show(id, place, html, fly) {
  state.selected = id;
  setAddress();
  $('#dossier-body').innerHTML = html;
  $('#copy').onclick = async () => {
    try { await navigator.clipboard.writeText(location.href); $('#copy').textContent = 'Copied'; }
    catch { $('#copy').textContent = 'Copy it from the address bar'; }
  };
  $('#dossier').hidden = false;
  $('#dossier').setAttribute('aria-label', place.name);
  document.body.classList.add('reading');
  $('#dossier').scrollTop = 0;
  $('#dossier').focus({ preventScroll: true });
  if (fly) {
    // The dossier covers part of the map, so the place goes to the middle of what is left.
    const zoom = Math.max(map.getZoom(), 7);
    const centre = map.unproject(map.project([place.lat, place.lon], zoom).add(covered().map((v) => v / 2)), zoom);
    calm.matches ? map.setView(centre, zoom, { animate: false }) : map.flyTo(centre, zoom, { duration: 0.9 });
  }
  drawParts(id, place.whc);
  render();
}
$('#dossier').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openAny(b.dataset.open, { fly: true }); });

// The parts of a serial site, drawn only while its dossier is open.
const partsLayer = L.layerGroup().addTo(map);
let partsFile;
async function drawParts(id, whc) {
  partsLayer.clearLayers();
  if (!whc) return;
  partsFile ??= fetch('data/parts.json').then((r) => r.json()).then((j) => j.parts).catch(() => { partsFile = undefined; return {}; });
  const list = (await partsFile)[whc];
  if (!list || state.selected !== id) return;
  for (const [lat, lon, name] of list) {
    L.circleMarker([lat, lon], { radius: 4, weight: 1.2, color: '#c9a45f', fillColor: '#c9a45f', fillOpacity: 0.35 })
      .bindTooltip(esc(name), { className: 'label', direction: 'top', offset: [0, -4] }).addTo(partsLayer);
  }
  $('#dossier-body .facts').insertAdjacentHTML('beforeend',
    `<div><dt>Parts</dt><dd><button class="inline" id="fit-parts">${list.length}, show on map</button></dd></div>`);
  $('#fit-parts').onclick = () => map.fitBounds(list.map(([lat, lon]) => [lat, lon]), { paddingTopLeft: [60, 60], paddingBottomRight: covered().map((v) => v + 60), maxZoom: 13, animate: !calm.matches });
}

function open(id, { fly = false } = {}) {
  const s = sites.find((x) => x.id === id);
  if (!s) return false;
  const status = statusIn(s, THIS_YEAR);
  drawPhoto(id, s.name, photos[id]);
  show(id, s, `
    <div class="eyebrow">${glyph(status)}${STATUSES[status]} · ${KINDS[s.kind]} site · No. ${String(s.no).padStart(3, '0')}</div>
    <h2>${esc(s.name)}</h2>
    <p class="country">${esc(s.country)}</p>
    ${factList([...facts(s, status), where(s)])}
    <div class="lifeline">${lifeline(s)}</div>
    <p class="summary">${esc(s.summary)}</p>
    <div class="tags">${s.threats.map((t) => `<span>${esc(THREATS[t])}</span>`).join('')}</div>
    <div class="links">
      ${s.whc ? link(`https://whc.unesco.org/en/list/${s.whc}/`, 'UNESCO ↗') : ''}
      ${link(wikipedia(s.wiki), 'Wikipedia ↗')}
      <button id="copy">Copy link</button>
    </div>
    ${sourceList(s)}`, fly);
  return true;
}

const commonsThumb = (file, w) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`;

function openHeritage(whc, { fly = false } = {}) {
  const h = heritage.find((x) => x.whc === whc);
  if (!h) return false;
  const id = `whc-${whc}`;
  drawPhoto(id, h.name, h.image && { file: h.image, large: commonsThumb(h.image, 960) });
  const related = sites.filter((s) => s.within === whc);
  show(id, h, `
    <div class="eyebrow">${glyph('heritage')}World Heritage · ${KINDS[h.kind]} site</div>
    <h2>${esc(h.name)}</h2>
    <p class="country">${esc(h.country)}</p>
    ${factList([
      ['Inscribed', h.year],
      ['Criteria', h.criteria.map((c) => `(${esc(c)})`).join(' ')],
      ...(h.ha ? [['Area', `${h.ha.toLocaleString('en')} ha`]] : []),
      where(h),
    ])}
    <p class="summary muted">Not on the danger list, like ${(heritage.length - 1).toLocaleString('en')} other World Heritage sites on this map.</p>
    ${related.length ? `<p class="related">In this atlas: ${related.map((s) => `<button class="inline" data-open="${s.id}">${esc(s.name)}</button>`).join(', ')}</p>` : ''}
    <div class="links">
      ${link(`https://whc.unesco.org/en/list/${h.whc}/`, 'UNESCO ↗')}
      ${h.wiki ? link(wikipedia(h.wiki), 'Wikipedia ↗') : ''}
      <button id="copy">Copy link</button>
    </div>`, fly);
  return true;
}

function drawPhoto(id, name, p) {
  const fig = $('#photo');
  const none = () => {
    fig.className = 'photo none';
    fig.innerHTML = '<div class="img"><img src="assets/mark.svg" alt=""></div>';
  };
  if (!p) return none();
  fig.className = 'photo';
  const page = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file)}`;
  fig.innerHTML = `<div class="img"><img src="${esc(p.large)}" alt="${esc(name)}"></div>
    <figcaption>${link(page, 'Wikimedia Commons')}</figcaption>`;
  fig.querySelector('img').onerror = none;
  credit(p.file).then((c) => {
    const caption = fig.querySelector('figcaption');
    if (c && caption && (state.selected === id)) caption.innerHTML = `Photo: ${esc(c.artist)} · ${link(page, esc(c.license))}`;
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
    const tidy = new DOMParser().parseFromString(meta?.Artist?.value ?? 'Unknown author', 'text/html').body;
    credits[file] = { artist: tidy.textContent.replace(/\s+/g, ' ').trim().slice(0, 80), license: meta?.LicenseShortName?.value ?? 'See licence' };
  } catch {
    return null; // asked again the next time
  }
  return credits[file];
}

function close() {
  const id = state.selected;
  $('#dossier').hidden = true;
  document.body.classList.remove('reading');
  state.selected = null;
  partsLayer.clearLayers();
  setAddress();
  render();
  $(`#list [data-id="${id}"]`)?.focus({ preventScroll: true });
}
$('#close').addEventListener('click', close);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!$('#dossier').hidden) close();
    else toggleRegister(false);
  }
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)) {
    e.preventDefault();
    toggleRegister(true);
    $('#search').focus();
  }
});
addEventListener('hashchange', () => {
  const id = decodeURIComponent(location.hash.slice(1));
  if (id && id !== state.selected && !openAny(id, { fly: true })) setAddress();
  else if (!id && state.selected) close();
});

// Previous and next follow the register as it stands: its filters, its order.
const order = () => [...$('#list').querySelectorAll('.item')].map((b) => b.dataset.id);
function drawStep() {
  if ($('#dossier').hidden) return;
  const ids = order();
  const i = ids.indexOf(state.selected);
  $('#step').hidden = ids.length < (i < 0 ? 1 : 2);
  $('#step-n').textContent = i < 0 ? `Not in the list · ${ids.length}` : `${i + 1} of ${ids.length}`;
}
function step(by) {
  const ids = order();
  if (!ids.length) return;
  const i = ids.indexOf(state.selected);
  const next = i < 0 ? ids[0] : ids[(i + by + ids.length) % ids.length];
  if (next !== state.selected) openAny(next, { fly: true });
  $(`#list [data-id="${next}"]`)?.scrollIntoView({ block: 'nearest' });
}
$('#prev').addEventListener('click', () => step(-1));
$('#next').addEventListener('click', () => step(1));
document.addEventListener('keydown', (e) => {
  if ($('#dossier').hidden || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  // Arrows still pan the map when it has the focus, and move the slider.
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName) || $('#map').contains(document.activeElement)) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1); }
});

/* ---------------- Photos ---------------- */

// Lead images from Wikipedia, kept for a week under the title of each article.
// Requests go one after another and wait when Wikipedia asks to slow down.
async function wikiQuery(params, tries = 3) {
  const res = await fetch(`https://en.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', origin: '*', ...params })}`);
  if (res.status === 429 && tries > 1) {
    await new Promise((ok) => setTimeout(ok, Math.min(+res.headers.get('retry-after') || 5, 30) * 1000));
    return wikiQuery(params, tries - 1);
  }
  if (!res.ok) throw new Error(`Wikipedia answered ${res.status}`);
  const j = await res.json();
  if (!j.query) throw new Error(j.error?.info ?? 'empty answer');
  return j.query;
}

async function loadPhotos() {
  const KEY = 'vestigia:photos:v4';
  let cache = { t: Date.now(), byTitle: {} };
  try {
    const old = JSON.parse(localStorage.getItem(KEY));
    if (old && Date.now() - old.t < 7 * 864e5) cache = old;
  } catch { /* ignore a broken cache */ }
  // A dossier opened from a link may be waiting for its photo.
  const spread = () => {
    for (const s of sites) if (cache.byTitle[s.wiki]) photos[s.id] = cache.byTitle[s.wiki];
    render();
    const s = sites.find((x) => x.id === state.selected);
    if (s && photos[s.id] && $('#photo').classList.contains('none')) drawPhoto(s.id, s.name, photos[s.id]);
  };
  spread();
  const missing = [...new Set(sites.map((s) => s.wiki))].filter((t) => !(t in cache.byTitle));
  // The API takes at most 50 titles per request.
  for (let i = 0; i < missing.length; i += 50) {
    const titles = missing.slice(i, i + 50);
    const q = await wikiQuery({ prop: 'pageimages', piprop: 'thumbnail|name', pithumbsize: '960', pilimit: '50', redirects: '1', titles: titles.join('|') });
    const alias = Object.fromEntries([...(q.normalized ?? []), ...(q.redirects ?? [])].map((r) => [r.from, r.to]));
    const pages = Object.fromEntries(Object.values(q.pages).map((p) => [p.title, p]));
    for (const title of titles) {
      let t = title;
      for (let hops = 0; alias[t] && hops < 5; hops++) t = alias[t];
      const p = pages[t];
      const large = p?.thumbnail?.source;
      cache.byTitle[title] = large ? { large, thumb: large.replace(/\/\d+px-/, '/250px-'), file: p.pageimage } : null;
    }
    try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* storage full or blocked */ }
    spread();
  }
}

/* ---------------- Boot ---------------- */

function render() {
  drawTally();
  drawControls();
  const visible = filtered();
  drawList(visible);
  drawMap(visible);
  drawBars();
  drawStep();
  $('#year-label').textContent = state.year;
}

(async () => {
  let data;
  let all;
  try {
    [data, all] = await Promise.all([
      fetch('data/sites.json').then((r) => r.json()),
      fetch('data/heritage.json').then((r) => r.json()).catch(() => ({ sites: [] })),
    ]);
  } catch {
    $('#list').innerHTML = '<li class="empty">The register could not be loaded. Check the connection and reload the page.</li>';
    return;
  }
  heritage = all.sites.map((h) => ({ ...h, text: fold(`${h.name} ${h.country}`) }));
  sites = data.sites.map((s, i) => ({ ...s, no: i + 1, prose: fold(`${s.name} ${s.country} ${s.summary}`), text: fold(`${s.name} ${s.country} ${s.wiki} ${s.threats.map((t) => THREATS[t]).join(' ')}`) }));
  $('#reviewed').textContent = `Reviewed ${new Date(data.reviewed).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`;
  const y = +new URLSearchParams(location.search).get('year');
  if (y) { state.year = Math.min(THIS_YEAR, Math.max(FIRST_YEAR, Math.round(y))); $('#year').value = state.year; }
  buildControls();
  drawTicks();
  buildHeritage();
  map.fitBounds(sites.map((s) => [s.lat, s.lon]), { paddingTopLeft: [40, 60], paddingBottomRight: [40, 120], animate: false });
  render();
  const id = decodeURIComponent(location.hash.slice(1));
  if (id && !openAny(id, { fly: true })) setAddress();
  loadPhotos().catch((e) => console.warn('Some photos are unavailable:', e.message));
})();
