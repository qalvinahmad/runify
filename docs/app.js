// Kecepatan contoh, km/jam. Di lintasan waktu dipercepat supaya perbandingannya terlihat.
const LANES = [
  { en: 'Run', id: 'Lari', kmh: 10 },
  { en: 'Walk', id: 'Jalan', kmh: 5 },
  { en: 'Ride', id: 'Sepeda', kmh: 20 },
  { en: 'Hike', id: 'Mendaki', kmh: 4 },
];
const SPEEDUP = 9;
const T = {
  en: { lap: (k, t) => `At ${k} km/h, a 400 m lap takes ${t}.`, stop: 'Pause track', go: 'Start track' },
  id: { lap: (k, t) => `Dengan ${k} km/jam, satu putaran 400 m butuh ${t}.`, stop: 'Hentikan lintasan', go: 'Jalankan lintasan' },
};
const $ = (id) => document.getElementById(id);
const svg = $('track'), NS = 'http://www.w3.org/2000/svg';
let lang = 'en', lane = 0, running = !matchMedia('(prefers-reduced-motion: reduce)').matches, visible = true;
try { lang = localStorage.getItem('lang') || (/^(id|in)\b/i.test(navigator.language) ? 'id' : 'en'); } catch { /* penyimpanan diblokir */ }

const add = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
/** Stadion dengan jarak d dari tepi luar, mulai dari garis start di sisi bawah. */
function oval(w, h, d) {
  const W = w - 2 * d, H = h - 2 * d, r = Math.min(W, H) / 2, x = d, y = d, sx = w * 0.5;
  const a = (ex, ey) => `A${r} ${r} 0 0 0 ${ex} ${ey}`;
  return `M${sx} ${y + H}H${x + W - r}${a(x + W, y + H - r)}V${y + r}${a(x + W - r, y)}H${x + r}${a(x, y + r)}V${y + H - r}${a(x + r, y + H)}Z`;
}
let dots = [], done = [0.02, 0.05, 0.08, 0.035];
function build() {
  const { width: w, height: h } = svg.getBoundingClientRect(), band = w < 780 ? 62 : 104, step = band / 4;
  svg.replaceChildren(); svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  add('path', { d: oval(w, h, band / 2), fill: 'none', stroke: '#0A8FC7', 'stroke-width': band });
  const mid = [];
  for (let i = 0; i < 4; i++) mid.push(add('path', { d: oval(w, h, step * (i + 0.5)), fill: 'none', stroke: i === lane ? '#2A2944' : 'none', 'stroke-width': step }));
  for (let i = 0; i <= 4; i++) add('path', { d: oval(w, h, step * i), fill: 'none', stroke: '#fff', 'stroke-width': 2 });
  add('path', { d: `M${w / 2} ${h - band}V${h}`, stroke: '#fff', 'stroke-width': 6 });
  dots = mid.map((p, i) => ({ p, len: p.getTotalLength(), e: add('circle', { r: step * (i === lane ? 0.36 : 0.27), fill: i === lane ? '#74F3FB' : '#fff' }) }));
  place();
}
const place = () => dots.forEach((d, i) => { const q = d.p.getPointAtLength((done[i] % 1) * d.len); d.e.setAttribute('cx', q.x); d.e.setAttribute('cy', q.y); });
let last = 0, frame = 0;
function tick(now) {
  const dt = last ? Math.min(now - last, 60) / 1000 : 0; last = now;
  done = done.map((v, i) => v + (dt * SPEEDUP * LANES[i].kmh) / 3.6 / 400); place();
  frame = running && visible ? requestAnimationFrame(tick) : 0;
}
function play() { if (running && visible && !frame) { last = 0; frame = requestAnimationFrame(tick); } }

function controls() {
  const t = T[lang], sec = Math.round(400 / (LANES[lane].kmh / 3.6));
  if (!$('lanes').children.length) LANES.forEach((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.onclick = () => { lane = i; controls(); build(); }; $('lanes').append(b); });
  [...$('lanes').children].forEach((b, i) => { b.textContent = LANES[i][lang]; b.setAttribute('aria-pressed', i === lane); });
  $('lap').textContent = t.lap(LANES[lane].kmh, `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`);
  $('hold').textContent = running ? t.stop : t.go;
}
$('hold').onclick = () => { running = !running; controls(); play(); };

const title = { en: document.title, id: 'Runify: setiap lari tercatat' };
function setLang(next) {
  lang = next; document.documentElement.lang = lang; document.title = title[lang];
  for (const [attr, key] of [['id', null], ['idLabel', 'aria-label'], ['idAlt', 'alt']]) {
    for (const e of document.querySelectorAll(`[data-${attr.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}]`)) {
      const save = `en${attr}`; e.dataset[save] ??= key ? e.getAttribute(key) : e.textContent;
      const v = lang === 'id' ? e.dataset[attr] : e.dataset[save];
      if (key) e.setAttribute(key, v); else e.textContent = v;
    }
  }
  const b = $('lang'); b.textContent = lang === 'id' ? 'EN' : 'ID'; b.lang = lang === 'id' ? 'en' : 'id'; b.setAttribute('aria-label', lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia');
  controls();
}
$('lang').onclick = () => { setLang(lang === 'id' ? 'en' : 'id'); try { localStorage.setItem('lang', lang); } catch { /* penyimpanan diblokir */ } };
setLang(lang);
new ResizeObserver(build).observe($('stadium'));
new IntersectionObserver(([e]) => { visible = e.isIntersecting; play(); }).observe($('stadium'));
