{
const FP = window.FOOTPRINTS || {};
for (const s of window.STADIUMS) if (FP[s.id]) { s.lat = FP[s.id].lat; s.lon = FP[s.id].lon; }
const S = window.STADIUMS, BYID = Object.fromEntries(S.map(s => [s.id, s]));
const LS = 'guia-aficionado-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(LS)) || null; } catch (e) { return null; } };
const state = Object.assign({visited:{betis:9,sevilla:2,'real-madrid':1,athletic:1}, queue:['real-sociedad','osasuna','celta'], follows:{}, recs:{}, side:'visitante'}, load() || {}, {tab:'bares', cat:'oficial', ptab:'cola', q:'', filter:'todos', hl:-1});
const save = () => { try { const {visited,queue,follows,recs,side} = state; localStorage.setItem(LS, JSON.stringify({visited,queue,follows,recs,side})); } catch (e) {} };

const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => n.toLocaleString('es-ES');
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const rng = seed => { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) % 2147483647; s = s || 7; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const status = id => state.visited[id] ? 'v' : state.queue.includes(id) ? 'q' : '';
const COL = {v:'#1E8E4E', q:'#D9560F', '':'#2457E6'};

const ICON = {
  back:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
  search:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  x:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  stadium:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="10" rx="9" ry="5"/><path d="M3 10v4c0 2.8 4 5 9 5s9-2.2 9-5v-4"/></svg>',
  check:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
  flag:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4h11l-2 4 2 4H5"/></svg>',
  people:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14.5c2.3 0 4 1.5 4.5 4"/></svg>',
  route:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 3 21l9-5 9 5-9-19Z"/></svg>',
  star:'<svg width="14" height="14" viewBox="0 0 24 24" fill="#F2A007" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8L12 2Z"/></svg>'
};
const pinSVG = c => `<svg width="34" height="44" viewBox="0 0 34 44" aria-hidden="true"><path d="M17 1C8.2 1 1 8 1 16.7 1 28 17 43 17 43s16-15 16-26.3C33 8 25.8 1 17 1Z" fill="${c}" stroke="#fff" stroke-width="2"/><circle cx="17" cy="16.5" r="9" fill="#fff"/><ellipse cx="17" cy="15.5" rx="5.5" ry="3" fill="none" stroke="${c}" stroke-width="1.8"/><path d="M11.5 15.5v2.2c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-2.2" fill="none" stroke="${c}" stroke-width="1.8"/></svg>`;

// Sitios de ejemplo alrededor de cada estadio
const places = (s, key) => {
  const r = rng(s.id + key), pool = POOL[key].slice(), out = [];
  for (let i = 0; i < 4; i++) {
    const [name, type] = pool.splice(Math.floor(r() * pool.length), 1)[0];
    const min = 3 + Math.floor(r() * 18), walk = min <= 12, m = walk ? min * 75 : 900 + (min - 12) * 70, a = r() * Math.PI * 2;
    out.push({name, type, min, dist: walk ? `${min} min andando` : `${min} min en transporte`, rating: (4 + r() * .9).toFixed(1).replace('.', ','), votes: 20 + Math.floor(r() * 220), tag: TAGS[key][Math.floor(r() * 4)], c: key === 'visitante' ? 'o' : 'g',
      lat: s.lat + Math.sin(a) * m / 111000, lon: s.lon + Math.cos(a) * m / (111000 * Math.cos(s.lat * Math.PI / 180))});
  }
  const mine = (state.recs[s.id + ':' + key] || []).map((x, i) => { const a = i * 2.1 + 1; return {...x, mine: true, lat: s.lat + Math.sin(a) * x.min * 80 / 111000, lon: s.lon + Math.cos(a) * x.min * 80 / 90000}; });
  return mine.concat(out).sort((a, b) => a.min - b.min);
};
const accounts = (s, cat) => {
  const n = s.short;
  const d = {
    oficial:[[s.club,'X · Noticias y convocatorias'],[s.club,'Instagram · Fotos y vídeo'],[`${s.club} Femenino`,'X · Equipo femenino'],[`Cantera ${n}`,'Instagram · Fútbol base']],
    economia:[[`${n} en Números`,'YouTube · Cuentas anuales'],[`Límite Salarial ${n}`,'X · Fichajes y masa salarial'],[`El Balance ${n}`,'Newsletter · Gestión del club'],[`Mercado ${n}`,'TikTok · Rumores de mercado']],
    aficion:[[`Peña ${n} Viajera`,'Instagram · Desplazamientos'],[`Grada ${n}`,'X · Ambiente en el estadio'],[`${n} por el Mundo`,'Instagram · Peñas fuera de casa'],[`Desplazados ${n}`,'X · Partidos fuera']],
    analisis:[[`Pizarra ${n}`,'X · Análisis táctico'],[`Datos ${n}`,'X · Estadística avanzada'],[`El Córner ${n}`,'Pódcast · Previas y post-partido'],[`Scouting ${n}`,'X · Cantera y promesas']],
    humor:[[`Memes ${n}`,'Instagram · Memes del partido'],[`${n} y tal`,'X · Humor de grada'],[`Parodia ${n}`,'TikTok · Sketches'],[`Tertulia Absurda ${n}`,'YouTube · Humor y fútbol']]
  };
  return d[cat].map(([name, meta], i) => ({name, meta, key: `${s.id}:${cat}:${i}`, ini: name.split(/\s+/).filter(w => /^[A-ZÁÉÍÓÚ]/.test(w)).slice(0, 2).map(w => w[0]).join('') || n.slice(0, 2).toUpperCase()}));
};

// ---------- Mapa ----------
// Mapa vectorial 3D: MapLibre + OpenFreeMap (gratis, sin clave). Contornos de estadios de OpenStreetMap.
const lg = s => s.league || 'LaLiga';
const SPAIN = [[Math.min(...S.map(s => s.lon)) - .6, Math.min(...S.map(s => s.lat)) - .4], [Math.max(...S.map(s => s.lon)) + .6, Math.max(...S.map(s => s.lat)) + .4]];
const pad = () => innerWidth >= 860 ? {top: 60, bottom: 60, left: 440, right: 60} : {top: 70, bottom: innerHeight * (panel.classList.contains('full') ? .88 : .46) + 20, left: 30, right: 30};
const map = new maplibregl.Map({container: 'map', style: 'https://tiles.openfreemap.org/styles/liberty', bounds: SPAIN, fitBoundsOptions: {padding: innerWidth >= 860 ? {top: 40, bottom: 40, left: 420, right: 40} : {top: 60, bottom: innerHeight * .46, left: 20, right: 20}}, maxPitch: 70, attributionControl: {compact: true}});
map.addControl(new maplibregl.NavigationControl({visualizePitch: true}), 'bottom-right');
const fp = () => ({type: 'FeatureCollection', features: S.filter(s => FP[s.id]).map(s => ({type: 'Feature', properties: {id: s.id, color: COL[status(s.id)], h: s.id === selected ? 46 : 32}, geometry: {type: 'Polygon', coordinates: [FP[s.id].ring]}}))});
let selected = null, ready = false;
map.on('load', () => {
  ready = true;
  map.addSource('stadiums', {type: 'geojson', data: fp()});
  map.addLayer({id: 'stadium-3d', type: 'fill-extrusion', source: 'stadiums', paint: {'fill-extrusion-color': ['get', 'color'], 'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 12, 0, 14, ['get', 'h']], 'fill-extrusion-opacity': .62, 'fill-extrusion-vertical-gradient': true}});
  map.addLayer({id: 'stadium-line', type: 'line', source: 'stadiums', paint: {'line-color': ['get', 'color'], 'line-width': ['interpolate', ['linear'], ['zoom'], 10, 1, 16, 3]}});
  map.on('click', 'stadium-3d', e => { location.hash = 'estadio-' + e.features[0].properties.id; });
  map.on('mouseenter', 'stadium-3d', () => { map.getCanvas().style.cursor = 'pointer'; });
  map.on('mouseleave', 'stadium-3d', () => { map.getCanvas().style.cursor = ''; });
});
const refreshFP = () => { if (ready) map.getSource('stadiums').setData(fp()); };
const pins = {};
for (const s of S) {
  const el = document.createElement('button');
  el.className = 'pinbtn'; el.setAttribute('aria-label', `${s.name}, ${s.city}`);
  el.addEventListener('click', e => { e.stopPropagation(); location.hash = 'estadio-' + s.id; });
  pins[s.id] = new maplibregl.Marker({element: el, anchor: 'bottom'}).setLngLat([s.lon, s.lat]).addTo(map);
}
let spotMarkers = [];
const clearSpots = () => { spotMarkers.forEach(m => m.remove()); spotMarkers = []; };
function paintPins(selId, matchFn) {
  selected = selId; refreshFP();
  for (const s of S) {
    const sel = s.id === selId, dim = matchFn && !matchFn(s), el = pins[s.id].getElement();
    el.innerHTML = `<div class="pin${sel ? ' sel' : ''}${dim ? ' dim' : ''}">${pinSVG(COL[status(s.id)])}${sel ? `<span class="pin-label">${esc(s.name)}</span>` : ''}</div>`;
    el.style.zIndex = sel ? 3 : 1;
  }
}
const overview = () => map.fitBounds(SPAIN, {padding: pad(), pitch: 0, bearing: 0, duration: 1200});
const flyTo3D = (pts, zoomMax) => {
  if (!ready) { map.once('load', () => flyTo3D(pts, zoomMax)); return; }
  const b = pts.reduce((bb, p) => bb.extend(p), new maplibregl.LngLatBounds(pts[0], pts[0]));
  const cam = map.cameraForBounds(b, {padding: pad(), maxZoom: zoomMax});
  map.flyTo({...cam, zoom: Math.max(14.6, Math.min(cam.zoom - .2, zoomMax)), pitch: 58, bearing: -18, duration: 1600, essential: true});
};

// ---------- Panel ----------
const panel = document.getElementById('panel'), body = document.getElementById('pbody'), head = document.getElementById('phead');
document.getElementById('grab').addEventListener('click', () => { panel.classList.toggle('full'); });
const NOTE = '<p class="note">Bares, alojamientos, valoraciones y cuentas no oficiales son datos de ejemplo. Equipos de la temporada 2026-27; capacidades aproximadas.</p>';

function headSearch() {
  head.hidden = false;
  head.innerHTML = `<label class="search" for="q">${ICON.search}<span hidden>Buscar</span><input id="q" type="text" placeholder="Busca estadio, club o ciudad" value="${esc(state.q)}" autocomplete="off">${state.q ? `<button class="ibtn" id="qx" aria-label="Borrar búsqueda">${ICON.x}</button>` : ''}</label>
    <div class="chips">${[['todos','Todos'],['v','Visitados'],['q','En la cola'],['no','Sin visitar']].map(([k, l]) => `<button class="chip" data-f="${k}" aria-pressed="${state.filter === k}">${l}</button>`).join('')}</div>`;
  const qi = document.getElementById('q');
  qi.addEventListener('input', () => { state.q = qi.value; listBody(); });
  document.getElementById('qx')?.addEventListener('click', () => { state.q = ''; renderList(); });
  head.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { state.filter = b.dataset.f; head.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); listBody(); }));
}
function listBody() {
  const q = norm(state.q);
  const match = s => (!q || norm(`${s.name} ${s.club} ${s.city}`).includes(q)) && (state.filter === 'todos' || (state.filter === 'no' ? !status(s.id) : status(s.id) === state.filter));
  const shown = S.filter(match).sort((a, b) => a.club.localeCompare(b.club, 'es'));
  body.innerHTML = `<div class="sec" style="padding-bottom:4px"><h2 style="font-size:18px">${shown.length === S.length ? 'Estadios' : `${shown.length} resultado${shown.length === 1 ? '' : 's'}`}</h2></div>
    ${shown.map(s => `<a class="row" href="#estadio-${s.id}"><span class="badge ${status(s.id)}">${status(s.id) === 'v' ? ICON.check : ICON.stadium}</span><span class="t"><b>${esc(s.name)}</b><span class="mute small">${esc(s.club)} · ${esc(s.city)} · ${esc(lg(s))}</span></span><span class="cap">${fmt(s.cap)}</span></a>`).join('') || '<div class="empty">Ningún estadio coincide.</div>'}${NOTE}`;
  paintPins(null, match);
}
function renderList() {
  clearSpots();
  headSearch(); listBody();
}

function cover(s) {
  const r = rng(s.id);
  const stripes = Array.from({length: 9}, (_, i) => `<rect x="${i * 50}" y="0" width="25" height="140" fill="#fff" opacity=".04"/>`).join('');
  return `<div class="cover" style="background:linear-gradient(160deg,hsl(${140 + r() * 30} 45% 32%),hsl(${150 + r() * 20} 50% 20%))"><svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${stripes}<ellipse cx="300" cy="138" rx="190" ry="70" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><ellipse cx="300" cy="138" rx="150" ry="48" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="2"/><circle cx="300" cy="138" r="22" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/></svg><a class="back" href="#" aria-label="Volver a la lista">${ICON.back}</a></div>`;
}

const GT = {local: ['Afición local', 'g'], visitante: ['Afición visitante', 'o'], aviso: ['Aviso', '']};
function guideHTML(s) {
  const g = (window.GUIDES || {})[s.id];
  if (!g) return '';
  return `<div class="sec guide"><h3>Previa y afición</h3><p class="mute small" style="margin:2px 0 10px">Datos investigados con su fuente. Nivel de confianza: alta, media o baja.</p>
    ${g.map(x => `<div class="gi"><span class="tag ${GT[x.type][1]}">${GT[x.type][0]}</span><p>${esc(x.text)}</p><div class="gm"><span class="conf c-${esc(x.conf)}">Confianza ${esc(x.conf)}</span>${x.src ? `<a href="${esc(x.src)}" target="_blank" rel="noopener">Fuente</a>` : '<span class="mute">Sin fuente</span>'}</div></div>`).join('')}</div>`;
}
function renderStadium(s, fly) {
  head.hidden = true;
  const key = state.tab === 'bares' ? state.side : state.tab;
  const list = places(s, key), st = status(s.id);
  const sub = {local: 'Donde se reúne la afición local', visitante: 'Bares donde los visitantes son bienvenidos', dormir: 'Alojamiento valorado por aficionados', comer: 'Para comer antes o después del partido'}[key];
  body.innerHTML = `${cover(s)}
    <div class="title"><h1>${esc(s.name)}</h1><div class="sub">${esc(s.club)} · ${esc(s.city)} · ${esc(lg(s))}</div></div>
    <div class="facts"><div><b>${fmt(s.cap)}</b><span>Capacidad</span></div><div><b>${s.year}</b><span>Inauguración</span></div><div><b>${list.length}</b><span>Sitios cerca</span></div></div>
    <div class="acts">
      <button class="act v" id="tv" aria-pressed="${st === 'v'}"><i>${ICON.check}</i>${st === 'v' ? 'Visitado' : 'Marcar visitado'}</button>
      <button class="act q" id="tq" aria-pressed="${st === 'q'}" ${st === 'v' ? 'disabled style="opacity:.4"' : ''}><i>${ICON.flag}</i>${st === 'q' ? 'En la cola' : 'A la cola'}</button>
      <a class="act" href="#club-${s.id}"><i>${ICON.people}</i>Redes del club</a>
      <a class="act" href="https://www.openstreetmap.org/directions?to=${s.lat}%2C${s.lon}" target="_blank" rel="noopener"><i>${ICON.route}</i>Cómo llegar</a>
    </div>
    ${guideHTML(s)}
    <div class="sec">
      <div class="seg" role="group" aria-label="¿Cómo vas al partido?"><button data-side="local" aria-pressed="${state.side === 'local'}">Soy local</button><button data-side="visitante" aria-pressed="${state.side === 'visitante'}">Soy visitante</button></div>
      <div class="tabs" role="tablist" style="margin-top:12px">${[['bares','Bares'],['dormir','Dormir'],['comer','Comer']].map(([k, l]) => `<button class="tab" role="tab" data-tab="${k}" aria-selected="${state.tab === k}">${l}</button>`).join('')}</div>
      <p class="mute small" style="margin:10px 0 0">${sub}</p>
      <div>${list.map((p, i) => `<button class="place" data-i="${i}"><span class="num">${i + 1}</span><span class="t"><b>${esc(p.name)}</b><span class="stars">${p.mine ? '<span class="mute">Tu recomendación</span>' : `<b>${esc(p.rating)}</b>${ICON.star}<span class="mute">(${p.votes})</span>`}<span class="mute">· ${esc(p.type)}</span></span><span class="mute small">${esc(p.dist)}</span><span class="tag ${p.c}">${esc(p.tag)}</span></span></button>`).join('')}</div>
    </div>
    <div class="sec"><h3 style="font-size:17px;margin-bottom:4px">Recomendar un sitio</h3><p class="mute small" style="margin:0 0 10px">De momento se guarda solo en este navegador.</p>
      <form class="rec" id="rec"><label for="rn">Nombre<input id="rn" type="text" required maxlength="60"></label>
      <label for="rt">Categoría<select id="rt"><option value="local">Bar · afición local</option><option value="visitante">Bar · visitantes</option><option value="dormir">Dormir</option><option value="comer">Comer</option></select></label>
      <label for="rm">Minutos andando<input id="rm" type="text" inputmode="numeric" value="5" maxlength="3"></label>
      <button class="btn pri" type="submit">Añadir</button></form></div>${NOTE}`;
  document.getElementById('rt').value = key;
  paintPins(s.id);
  clearSpots();
  const ms = list.map((p, i) => { const el = document.createElement('button'); el.className = 'spotbtn'; el.setAttribute('aria-label', p.name); el.innerHTML = `<div class="spot ${p.c === 'o' ? 'o' : ''}">${i + 1}</div>`; el.addEventListener('click', e => { e.stopPropagation(); body.querySelector(`[data-i="${i}"]`)?.scrollIntoView({block: 'center', behavior: 'smooth'}); }); return new maplibregl.Marker({element: el}).setLngLat([p.lon, p.lat]).addTo(map); });
  spotMarkers = ms;
  if (fly) flyTo3D([[s.lon, s.lat], ...list.map(p => [p.lon, p.lat])], 16.2);
  body.querySelectorAll('.place').forEach(b => b.addEventListener('click', () => { const p = list[+b.dataset.i]; map.flyTo({center: [p.lon, p.lat], zoom: 17.3, pitch: 60, duration: 900}); ms.forEach((m, j) => m.getElement()?.firstChild.classList.toggle('hl', j === +b.dataset.i)); }));
  body.querySelectorAll('[data-side]').forEach(b => b.addEventListener('click', () => { state.side = b.dataset.side; state.tab = 'bares'; save(); renderStadium(s, true); }));
  body.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { state.tab = b.dataset.tab; renderStadium(s, true); }));
  document.getElementById('tv').addEventListener('click', () => { if (state.visited[s.id]) delete state.visited[s.id]; else { state.visited[s.id] = 1; state.queue = state.queue.filter(x => x !== s.id); } save(); renderStadium(s); });
  document.getElementById('tq').addEventListener('click', () => { state.queue = state.queue.includes(s.id) ? state.queue.filter(x => x !== s.id) : state.queue.concat(s.id); save(); renderStadium(s); });
  document.getElementById('rec').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('rn').value.trim(); if (!name) return;
    const k = document.getElementById('rt').value, min = Math.max(1, Math.min(60, parseInt(document.getElementById('rm').value, 10) || 5)), id = s.id + ':' + k;
    state.recs[id] = (state.recs[id] || []).concat({name, type: 'Recomendado por ti', dist: `${min} min andando`, min, tag: k === 'visitante' ? 'Acepta visitantes' : 'Nuevo', c: k === 'visitante' ? 'o' : 'g'});
    if (k === 'local' || k === 'visitante') { state.tab = 'bares'; state.side = k; } else state.tab = k;
    save(); renderStadium(s, true);
  });
}

function renderClub(s) {
  head.hidden = true; clearSpots(); paintPins(s.id);
  const list = accounts(s, state.cat);
  const blurb = {oficial: 'Los canales del propio club: noticias, convocatorias y entradas.', economia: 'Fichajes, límite salarial, cuentas anuales y gestión del club.', aficion: 'Peñas, grupos de animación y el día a día de la grada.', analisis: 'Táctica, datos y opinión con argumentos.', humor: 'Memes, ironía y piques sanos.'}[state.cat];
  body.innerHTML = `${cover(s).replace('href="#"', `href="#estadio-${s.id}"`).replace('Volver a la lista', 'Volver al estadio')}
    <div class="title"><h1>${esc(s.club)}</h1><div class="sub">Cuentas que merece la pena seguir</div></div>
    <div class="sec"><div class="chips">${CATS.map(([k, l]) => `<button class="chip" data-cat="${k}" aria-pressed="${state.cat === k}">${l}</button>`).join('')}</div>
      <p style="margin:12px 0 4px">${blurb}</p>
      ${list.map(a => { const on = !!state.follows[a.key]; return `<div class="acc"><div class="ini" aria-hidden="true">${esc(a.ini)}</div><div class="t"><b>${esc(a.name)}</b><span class="mute small">${esc(a.meta)}</span></div><button class="btn ${on ? 'on' : ''}" data-fl="${esc(a.key)}" aria-pressed="${on}">${on ? 'Siguiendo' : 'Seguir'}</button></div>`; }).join('')}
    </div>${NOTE}`;
  body.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => { state.cat = b.dataset.cat; renderClub(s); }));
  body.querySelectorAll('[data-fl]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.fl; if (state.follows[k]) delete state.follows[k]; else state.follows[k] = 1; save(); renderClub(s); }));
}

function renderPassport() {
  head.hidden = true; clearSpots();
  const vis = Object.keys(state.visited).filter(id => BYID[id]).sort((a, b) => state.visited[b] - state.visited[a]);
  const que = state.queue.filter(id => BYID[id] && !state.visited[id]);
  const rows = state.ptab === 'cola' ? que : vis;
  body.innerHTML = `<div class="sec"><a class="btn" href="#" style="margin-bottom:12px">${ICON.back}Mapa</a><h1 style="font-size:26px">Mi pasaporte</h1><p class="mute" style="margin:4px 0 14px">Estadios en los que has visto fútbol y los que tienes pendientes.</p>
      <div class="counts"><div style="background:var(--green-bg);color:var(--green-ink)"><b>${vis.length}</b><span>Visitados</span></div><div style="background:var(--orange-bg);color:var(--orange-ink)"><b>${que.length}</b><span>En la cola</span></div><div><b>${vis.filter(id => lg(BYID[id]) === 'LaLiga').length}/${S.filter(s => lg(s) === 'LaLiga').length}</b><span class="mute">LaLiga</span><div class="meter" aria-hidden="true"><i style="width:${Math.round(vis.filter(id => lg(BYID[id]) === 'LaLiga').length / S.filter(s => lg(s) === 'LaLiga').length * 100)}%"></i></div></div></div></div>
    <div class="sec" style="padding-bottom:0"><div class="tabs" role="tablist">${[['cola', `En la cola (${que.length})`], ['visitados', `Visitados (${vis.length})`]].map(([k, l]) => `<button class="tab" role="tab" data-p="${k}" aria-selected="${state.ptab === k}">${l}</button>`).join('')}</div></div>
    ${rows.map(id => { const s = BYID[id]; return `<a class="row" href="#estadio-${s.id}"><span class="badge ${status(id)}">${status(id) === 'v' ? ICON.check : ICON.flag}</span><span class="t"><b>${esc(s.name)}</b><span class="mute small">${esc(s.club)} · ${esc(s.city)}</span></span>${state.ptab === 'visitados' ? `<span class="tag g">${state.visited[id]} partido${state.visited[id] === 1 ? '' : 's'}</span>` : '<span class="tag o">Planear viaje</span>'}</a>`; }).join('') || `<div class="empty">${state.ptab === 'cola' ? 'Tu cola está vacía. Añade estadios desde su ficha.' : 'Aún no has marcado ningún estadio como visitado.'}</div>`}
    <div class="sec"><button class="btn" id="reset">Vaciar pasaporte</button></div>
    <p class="note">El pasaporte se guarda solo en este navegador y empieza con estadios de ejemplo.</p>`;
  paintPins(null, s => !!status(s.id));
  overview();
  body.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { state.ptab = b.dataset.p; renderPassport(); }));
  document.getElementById('reset').addEventListener('click', e => {
    if (e.currentTarget.dataset.armed) { state.visited = {}; state.queue = []; save(); renderPassport(); }
    else { e.currentTarget.dataset.armed = 1; e.currentTarget.textContent = 'Pulsa otra vez para confirmar'; }
  });
}

// ---------- Rutas ----------
let prev = '';
function route() {
  const h = location.hash.slice(1);
  document.querySelector('[data-nav=pasaporte]').toggleAttribute('aria-current', h === 'pasaporte');
  const sid = h.startsWith('estadio-') ? h.slice(8) : h.startsWith('club-') ? h.slice(5) : '';
  if (h.startsWith('estadio-') && BYID[sid]) { if (!prev.endsWith(sid)) state.tab = 'bares'; renderStadium(BYID[sid], !prev.endsWith(sid)); }
  else if (h.startsWith('club-') && BYID[sid]) renderClub(BYID[sid]);
  else if (h === 'pasaporte') renderPassport();
  else { renderList(); if (prev) overview(); }
  body.scrollTop = 0; prev = h;
}
window.addEventListener('hashchange', route);
route();
}
