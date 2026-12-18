// Vestigia Mundi: mapa del patrimonio en peligro
const ESTADOS = {
  'en-peligro': { nombre: 'En peligro', color: 'var(--peligro)' },
  'vigilado':   { nombre: 'Vigilado', color: 'var(--vigilado)' },
  'recuperado': { nombre: 'Recuperado', color: 'var(--recuperado)' },
  'perdido':    { nombre: 'Perdido', color: 'var(--perdido)' },
};
const REGIONES = { todas: 'Todas', europa: 'Europa', mediterraneo: 'Mediterráneo', 'oriente-medio': 'Oriente Medio' };
const AMENAZAS = {
  conflicto: '⚔️ Conflicto', expolio: '⛏️ Expolio', urbanismo: '🏗️ Urbanismo',
  clima: '🌊 Clima y desastres', abandono: '🕸️ Abandono', turismo: '🧳 Turismo',
};
const ANIO_MAX = 2026;

const $ = (s) => document.querySelector(s);
const filtro = { estados: new Set(Object.keys(ESTADOS)), region: 'todas', amenazas: new Set(), texto: '', anio: ANIO_MAX };
let sitios = [];
let fotos = {};
let seleccionado = null;
const marcadores = {};

// Estado de un sitio en un año concreto (null si aún no estaba en la lista)
function estadoEn(s, anio) {
  const desde = s.peligro ?? s.desde;
  if (anio < desde) return null;
  if (s.retirado && anio >= s.retirado) return s.estado;
  return s.estado === 'vigilado' ? 'vigilado' : 'en-peligro';
}

const sinAcentos = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function visibles() {
  const q = sinAcentos(filtro.texto);
  return sitios.filter((s) => {
    const e = estadoEn(s, filtro.anio);
    if (!e || !filtro.estados.has(e)) return false;
    if (filtro.region !== 'todas' && s.region !== filtro.region) return false;
    if (filtro.amenazas.size && !s.amenazas.some((a) => filtro.amenazas.has(a))) return false;
    return !q || sinAcentos(`${s.nombre} ${s.pais}`).includes(q);
  });
}

// ---------- Mapa ----------
const mapa = L.map('mapa', { zoomControl: true, worldCopyJump: true, minZoom: 3 }).setView([38, 25], 4);
const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
L.tileLayer(`${ESRI}World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`, {
  attribution: 'Mapa base &copy; <a href="https://www.esri.com">Esri</a>, HERE, Garmin, &copy; OpenStreetMap', maxZoom: 16,
}).addTo(mapa);

function icono(estado, sel) {
  const pulso = estado === 'en-peligro' ? ' pulso' : '';
  return L.divIcon({
    className: '', iconSize: [16, 16],
    html: `<div class="punto${pulso}${sel ? ' sel' : ''}" style="--c:${ESTADOS[estado].color}"></div>`,
  });
}

function pintarMapa(lista) {
  const ids = new Set(lista.map((s) => s.id));
  for (const s of sitios) {
    const m = marcadores[s.id];
    if (!ids.has(s.id)) { if (m) m.remove(); continue; }
    const e = estadoEn(s, filtro.anio);
    if (m) { m.setIcon(icono(e, seleccionado === s.id)); m.addTo(mapa); continue; }
    marcadores[s.id] = L.marker([s.lat, s.lon], { icon: icono(e, false), riseOnHover: true })
      .bindTooltip(s.nombre, { className: 'etiqueta', direction: 'top', offset: [0, -10] })
      .on('click', () => abrir(s.id))
      .addTo(mapa);
  }
}

// ---------- Panel ----------
function pintarCifras() {
  const cuenta = { 'en-peligro': 0, vigilado: 0, recuperado: 0, perdido: 0 };
  for (const s of sitios) { const e = estadoEn(s, filtro.anio); if (e) cuenta[e]++; }
  $('#cifras').innerHTML = Object.entries(ESTADOS).map(([k, v]) =>
    `<div class="cifra"><b style="color:${v.color}">${cuenta[k]}</b><span>${v.nombre}</span></div>`).join('');
}

function chips(contenedor, opciones, activo, alPulsar, conColor) {
  const el = $(contenedor);
  el.innerHTML = Object.entries(opciones).map(([k, v]) => {
    const nombre = typeof v === 'string' ? v : v.nombre;
    const punto = conColor ? `<i style="background:${v.color}"></i>` : '';
    return `<button class="chip${activo(k) ? ' on' : ''}" data-k="${k}">${punto}${nombre}</button>`;
  }).join('');
  el.onclick = (ev) => { const b = ev.target.closest('.chip'); if (b) { alPulsar(b.dataset.k); pintarFiltros(); pintar(); } };
}

function pintarFiltros() {
  chips('#f-estado', ESTADOS, (k) => filtro.estados.has(k), (k) => {
    filtro.estados.has(k) ? filtro.estados.delete(k) : filtro.estados.add(k);
  }, true);
  chips('#f-region', REGIONES, (k) => filtro.region === k, (k) => { filtro.region = k; });
  chips('#f-amenaza', AMENAZAS, (k) => filtro.amenazas.has(k), (k) => {
    filtro.amenazas.has(k) ? filtro.amenazas.delete(k) : filtro.amenazas.add(k);
  });
}

function pintarLista(lista) {
  if (!lista.length) { $('#lista').innerHTML = '<li class="vacio">Ningún sitio con estos filtros.</li>'; return; }
  const orden = { 'en-peligro': 0, vigilado: 1, perdido: 2, recuperado: 3 };
  lista = [...lista].sort((a, b) =>
    orden[estadoEn(a, filtro.anio)] - orden[estadoEn(b, filtro.anio)] || a.nombre.localeCompare(b.nombre, 'es'));
  $('#lista').innerHTML = lista.map((s) => {
    const f = fotos[s.id];
    const fondo = f ? `background-image:url('${f.mini}')` : '';
    return `<li data-id="${s.id}" class="${seleccionado === s.id ? 'sel' : ''}">
      <div class="miniatura" style="--c:${ESTADOS[estadoEn(s, filtro.anio)].color};${fondo}"></div>
      <div><b>${s.nombre}</b><small>${s.pais}</small></div></li>`;
  }).join('');
}

$('#lista').onclick = (ev) => {
  const li = ev.target.closest('li[data-id]');
  if (li) { abrir(li.dataset.id, true); $('#panel').classList.remove('abierto'); }
};
$('#buscar').oninput = (ev) => { filtro.texto = ev.target.value; pintar(); };
$('#abrir-panel').onclick = () => $('#panel').classList.toggle('abierto');

// ---------- Línea del tiempo ----------
function pintarBarras() {
  const svg = $('#barras');
  const n = ANIO_MAX - 1979 + 1;
  const datos = Array.from({ length: n }, (_, i) =>
    sitios.filter((s) => estadoEn(s, 1979 + i) === 'en-peligro').length);
  const max = Math.max(...datos);
  svg.setAttribute('viewBox', `0 0 ${n} ${max}`);
  svg.innerHTML = datos.map((v, i) =>
    `<rect x="${i + 0.12}" y="${max - v}" width="0.76" height="${v}" class="${1979 + i <= filtro.anio ? 'on' : ''}"><title>${1979 + i}: ${v} en peligro</title></rect>`).join('');
}

$('#anio').oninput = (ev) => { filtro.anio = +ev.target.value; pintar(); };
let reloj = null;
$('#play').onclick = () => {
  if (reloj) { clearInterval(reloj); reloj = null; $('#play').textContent = '▶'; return; }
  if (filtro.anio >= ANIO_MAX) filtro.anio = 1979;
  $('#play').textContent = '❚❚';
  reloj = setInterval(() => {
    filtro.anio++;
    $('#anio').value = filtro.anio;
    pintar();
    if (filtro.anio >= ANIO_MAX) $('#play').click();
  }, 260);
};

// ---------- Ficha ----------
function abrir(id, volar) {
  const s = sitios.find((x) => x.id === id);
  if (!s) return;
  seleccionado = id;
  history.replaceState(null, '', `#${id}`);
  const e = estadoEn(s, ANIO_MAX);
  const f = fotos[s.id];
  const foto = $('#ficha-foto');
  if (f) {
    foto.className = 'foto';
    foto.style.backgroundImage = `url('${f.grande}')`;
    foto.innerHTML = `<a class="credito" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.archivo)}" target="_blank" rel="noopener">📷 Wikimedia Commons</a>`;
  } else {
    foto.className = 'foto sin';
    foto.style.backgroundImage = '';
    foto.innerHTML = '<img src="assets/logo.svg" alt="">';
  }
  const anios = s.retirado
    ? `${s.peligro} – ${s.retirado}`
    : s.peligro ? `desde ${s.peligro}` : `vigilado desde ${s.desde}`;
  const fuera = s.retirado ? `${s.retirado - s.peligro} años` : s.peligro ? `${ANIO_MAX - s.peligro} años` : '—';
  $('#ficha-cuerpo').innerHTML = `
    <h2>${s.nombre}</h2>
    <p class="pais">${s.pais} · ${REGIONES[s.region]}</p>
    <span class="estado" style="--c:${ESTADOS[e].color}">${ESTADOS[e].nombre} · ${anios}</span>
    <div class="datos">
      <div><b>${s.inscrito}</b><span>Patrimonio</span></div>
      <div><b>${s.peligro ?? '—'}</b><span>En peligro</span></div>
      <div><b>${fuera}</b><span>En la lista</span></div>
    </div>
    <div class="amenazas">${s.amenazas.map((a) => `<span>${AMENAZAS[a]}</span>`).join('')}</div>
    <p>${s.resumen}</p>
    <div class="enlaces">
      <a href="${s.whc ? `https://whc.unesco.org/es/list/${s.whc}/` : 'https://whc.unesco.org/es/peligro/'}" target="_blank" rel="noopener">Ficha UNESCO</a>
      <a href="https://en.wikipedia.org/wiki/${encodeURIComponent(s.wiki.replace(/ /g, '_'))}" target="_blank" rel="noopener">Wikipedia</a>
    </div>`;
  $('#ficha').hidden = false;
  if (volar) mapa.flyTo([s.lat, s.lon], Math.max(mapa.getZoom(), 6), { duration: 0.8 });
  pintar();
}

function cerrar() {
  $('#ficha').hidden = true;
  seleccionado = null;
  history.replaceState(null, '', location.pathname);
  pintar();
}
$('#cerrar').onclick = cerrar;
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') cerrar(); });

// ---------- Fotos (Wikipedia, una sola petición, con caché) ----------
async function cargarFotos() {
  const CLAVE = 'vestigia-fotos-v1';
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) || 'null');
    if (guardado && Date.now() - guardado.t < 7 * 864e5) { fotos = guardado.fotos; return; }
  } catch { /* caché dañada: se vuelve a pedir */ }
  const params = new URLSearchParams({
    action: 'query', format: 'json', origin: '*', prop: 'pageimages', piprop: 'thumbnail|name',
    pithumbsize: '960', redirects: '1', titles: sitios.map((s) => s.wiki).join('|'),
  });
  const r = await fetch(`https://en.wikipedia.org/w/api.php?${params}`);
  const j = await r.json();
  const alias = {};
  for (const x of [...(j.query.normalized || []), ...(j.query.redirects || [])]) alias[x.from] = x.to;
  const paginas = {};
  for (const p of Object.values(j.query.pages)) paginas[p.title] = p;
  for (const s of sitios) {
    let t = s.wiki;
    while (alias[t]) t = alias[t];
    const p = paginas[t];
    if (p?.thumbnail) {
      const grande = p.thumbnail.source;
      fotos[s.id] = { grande, mini: grande.replace(/\/\d+px-/, '/250px-'), archivo: p.pageimage };
    }
  }
  localStorage.setItem(CLAVE, JSON.stringify({ t: Date.now(), fotos }));
}

// ---------- Arranque ----------
function pintar() {
  const lista = visibles();
  pintarCifras();
  pintarLista(lista);
  pintarMapa(lista);
  pintarBarras();
  $('#anio-txt').textContent = filtro.anio;
}

(async () => {
  const datos = await (await fetch('data/sitios.json')).json();
  sitios = datos.sitios;
  $('#actualizado').textContent = `revisado el ${new Date(datos.actualizado).toLocaleDateString('es-ES')}`;
  pintarFiltros();
  pintar();
  mapa.fitBounds(sitios.map((s) => [s.lat, s.lon]), { padding: [40, 40] });
  try { await cargarFotos(); } catch (e) { console.warn('Sin fotos de Wikipedia', e); }
  pintar();
  const id = location.hash.slice(1);
  if (id) abrir(id, true);
})();
