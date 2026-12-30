/* הזמנות שבהן הקישוט זז, ו"עיצוב לבד" של כל הזמנה וכל ברכה.
   כל קישוט הוא תמונה שקופה בתיקייה a/z, והתנועה והצבע נעשים כאן, בקוד. לכן אפשר להחליף צבע באמת.
   אותו ציור בדיוק משמש למסך העיצוב, לברכה שנפתחת ולסרטון שנשמר. התנועה תלויה רק במספר התמונה, ולכן התוצאה תמיד זהה.
   המידות לפי פריים של 1080 על 1920 */
const K = 1.40625, TAU = Math.PI * 2, cl = (v) => Math.max(0, Math.min(1, v));
const rnd = (i, n) => { const v = Math.sin((i + 1) * n) * 43758.5453; return v - Math.floor(v); };

/* ---------- הבחירות. נשמרות במילים, כדי שיהיה אפשר לקרוא אותן גם במסך הניהול: "קישוט בורדו, גופן מודפס, נצנצים הרבה" ---------- */
export const COLORS = { ורוד: '#E89AA8', שמנת: '#F6EEDF', בורדו: '#8A2340', אדום: '#C8302F', אפרסק: '#F3AE86', צהוב: '#F2C54B', זית: '#6F8A4C', טורקיז: '#3FA7A6', תכלת: '#8DB6DB', כחול: '#2F5FA8', לילך: '#B08CD0', סגול: '#7A3C96', זהב: '#C99A3E', כסף: '#C9CCD2', שוקולד: '#5A3A26', לבן: '#FFFFFF', לילה: '#1C2F52', יער: '#214A3A', שזיף: '#5B2450' };
export const FONTS = { דק: 'belle', מודפס: 'frank', 'כתב יד': 'hand', עגול: 'handn', נקי: 'heebo' };
export const MUCH = ['בלי', 'מעט', 'הרבה'], FALLS = ['כלום', 'נצנצים', 'קונפטי', 'לבבות', 'עלי ורד'];
const WORD = { c: 'קישוט', f: 'גופן', t: 'כתב', g: 'נצנצים', n: 'יורד', q: 'כמות' };
/* צבע חופשי נכתב בזוגות עם נקודות, 8a.23.40 */
const dot = (h) => h.slice(1).toLowerCase().match(/../g).join('.'), undot = (v) => (/^([0-9a-f]{2}\.){2}[0-9a-f]{2}$/.test(v) ? '#' + v.replaceAll('.', '') : '');
export const hexOf = (v) => (!v ? '' : v[0] === '#' ? v : Object.hasOwn(COLORS, v) ? COLORS[v] : '');
export const write = (d) => Object.keys(WORD).filter((k) => d?.[k]).map((k) => `${WORD[k]} ${d[k][0] === '#' ? dot(d[k]) : d[k]}`).join(', ');
const memo = new Map();
export function read(t) {
  t = String(t ?? '').trim(); if (!t) return null; if (memo.has(t)) return memo.get(t); const d = {};
  for (const p of t.split(',')) { const [w, ...r] = p.trim().split(/\s+/), v = r.join(' '), k = Object.keys(WORD).find((x) => WORD[x] === w); if (!k || !v) continue;
    if (k === 'c' || k === 't') { const h = Object.hasOwn(COLORS, v) ? v : undot(v); if (h) d[k] = h; } else if (k === 'f') { if (Object.hasOwn(FONTS, v)) d.f = v; } else if (k === 'n') { if (FALLS.includes(v)) d.n = v; } else if (MUCH.includes(v)) d[k] = v; }
  if (memo.size > 200) memo.clear(); memo.set(t, Object.keys(d).length ? d : null); return memo.get(t);
}

/* ---------- ההזמנות. p: הקישוטים. [שם הקובץ, x, y, גודל, מאיפה הוא תלוי, כמה הוא זז, חלק מהתמונה].
   hue: אילו גוונים מתחלפים בצבע שבוחרים. c: הצבע שאיתו ההזמנה מוצגת, ריק = כמו בתמונה. כל השאר (עלים, חוטים, זהב) נשאר כמו שהוא ---------- */
const at = (n, x, y, o = {}) => ({ n, x: x * K + (o.dx ?? 0), y: y * K + (o.dy ?? 0), s: K * (o.s ?? 1), from: o.from ?? 't', amp: o.amp ?? 14, ph: o.ph ?? rnd(x + y, 7.7) * TAU, ...(o.cut && { cut: o.cut }), kind: o.kind ?? 'sway' });
const WIS = [[0, 0], [113, 0], [274, 0], [370, 0], [457, 0], [610, 0]], KNIT = [[6, 0], [109, 0], [215, 0], [311, 0], [420, 0], [521, 0], [602, 0]], BULB = [[33, 835], [96, 743], [159, 655], [222, 580], [285, 507], [392, 507], [455, 580], [518, 655], [578, 743], [641, 835]];
export const DECO = {
  zh1: { what: 'הפרחים', hue: [318, 22], ref: '#EC9FAA', pal: ['', 'שמנת', 'בורדו', 'אפרסק', 'לילך', 'תכלת', 'צהוב'], fall: ['עלי ורד', 'מעט'], twk: [], p: [at('d1-0', 0, 0, { amp: 15, dy: -14 }), at('d1-1', 0, 977, { from: 'b', amp: 11, dy: 24 })] },
  zh2: { what: 'הבד והפרחים', hue: [4, 42], ref: '#F6B795', pal: ['', 'שמנת', 'ורוד', 'לילך', 'תכלת', 'בורדו', 'זית'], fall: ['עלי ורד', 'מעט'], twk: [[452, 1330], [490, 1322], [545, 1385]], p: [at('d7', 0, 0, { s: 1.3, dx: -171, dy: -70, amp: 20 })] },
  zer: { what: 'הפריחה', hue: [270, 350], ref: '#DD8FCB', pal: ['', 'שמנת', 'לילך', 'אפרסק', 'תכלת', 'בורדו', 'צהוב'], fall: ['נצנצים', 'מעט'], twk: [[884, 1652], [893, 1640], [872, 1646]], fire: [[122, 975, 1], [213, 1128, 1], [303, 1040, 1]], p: WIS.map(([x, y], i) => at('d2-' + i, x, y, { dy: -340, amp: 24, ph: i * 1.1 })) },
  zbt: { what: 'הפרחים, הפרפרים והפיות', hue: [248, 325], ref: '#A65AC6', pal: ['', 'ורוד', 'בורדו', 'שמנת', 'תכלת', 'אפרסק', 'טורקיז'], fall: ['נצנצים', 'מעט'], twk: [[540, 1572], [470, 1590], [612, 1590], [402, 1585], [680, 1585], [505, 1600], [577, 1600], [128, 1500], [110, 1620]],
    p: [{ n: 'd3-0', x: -46, y: -70, s: K * .86, from: 't', amp: 12, ph: 0, kind: 'corner', px: 0 }, { n: 'd3-1', x: 1080 - 365 * K * .86 + 46, y: -70, s: K * .86, from: 't', amp: 12, ph: 2.4, kind: 'corner', px: 1 }],
    fly: [['d3b-0', 250, 700, 118, 60, 34, 0], ['d3b-1', 852, 800, 96, 46, 60, 1.9], ['d3b-2', 700, 330, 82, 70, 26, 3.4], ['d3b-3', 330, 1290, 88, 50, 30, 4.8]], pix: [['fe-0', 150, 1195, 330, 0], ['fe-1', 925, 1140, 330, 2.6]] },
  zbm: { what: 'ענפי הזית', hue: [52, 170], ref: '#6E8F55', pal: ['', 'יער', 'זהב', 'כסף', 'טורקיז', 'שמנת'], fall: ['נצנצים', 'מעט'], twk: [[790, 1505], [900, 1480]], glow: [[], '#FFD27A'], p: [at('d4', 0, 0, { dy: -545, amp: 22, ph: .3, cut: [0, 384] }), at('d4', 384, 0, { dy: -545, amp: 22, ph: 2.6, cut: [384, 384] }), at('d4b-0', 98, 0, { dx: -88, dy: -300, amp: 20, kind: 'swing', ph: .4 }), at('d4b-2', 530, 0, { dx: 150, dy: -215, amp: 20, kind: 'swing', ph: 2.1 })] },
  zbr: { what: 'הקישוטים הסרוגים', hue: [330, 24], ref: '#C9868B', c: 'תכלת', pal: ['', 'ורוד', 'שמנת', 'צהוב', 'זית', 'לילך', 'כסף'], fall: ['נצנצים', 'מעט'], twk: [], p: KNIT.map(([x, y], i) => at('d5-' + i, x, y, { dy: -225, amp: 26, kind: 'swing', ph: i * 1.35 })) },
  zy1: { what: 'הבלונים', hue: [348, 24], ref: '#F0604A', pal: ['', 'טורקיז', 'ורוד', 'כחול', 'סגול', 'שמנת', 'זהב'], fall: ['קונפטי', 'מעט'], twk: [], p: [['d6-1', 178, -46, .72, 0], ['d6-3', 742, -30, .74, 2], ['d6-0', -34, 36, 1.02, 1], ['d6-2', 850, 74, 1.04, 3.1], ['d6-3', -44, 640, .9, 4.2], ['d6-1', 930, 700, .86, 5.3]].map(([n, x, y, s, ph]) => ({ n, x, y, s: s * K, ph, amp: 15, kind: 'float' })) },
  zy2: { what: 'האור של הנורות', hue: [18, 62], ref: '#F0B45C', pal: ['', 'ורוד', 'אדום', 'תכלת', 'לילך', 'זית'], fall: ['נצנצים', 'מעט'], twk: [[690, 1395], [812, 1370], [260, 1590]], fire: [[930, 1572, .9]], p: BULB.map(([x, h], i) => at('d8-' + i, x, 0, { dy: -360, amp: 13, kind: 'swing', ph: i * .9 })), bulb: BULB.map(([, h]) => h - 46) },
};
const PETAL = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => 'd1b-' + i);

/* ---------- טעינה וצביעה ---------- */
const pics = {}, dyed = new Map();
const get = (n) => (pics[n] ??= (() => { const i = new Image(), o = { i, ok: false }; i.src = `a/z/${n}.webp`; o.p = i.decode().then(() => { o.ok = true; }).catch(() => { delete pics[n]; }); return o; })());
const need = (id, d) => { const g = DECO[id], f = d?.n ?? g?.fall?.[0]; return [...new Set([...(g ? [...g.p.map((x) => x.n), ...(g.fly ?? []).map((x) => x[0]), ...(g.pix ?? []).map((x) => x[0])] : []), ...(f === 'עלי ורד' ? PETAL : [])])]; };
/* כל התמונות שהסרטון הזה צריך. בלי זה לא מציירים, ולא מכינים סרטון */
export const load = (id, d) => Promise.all(need(id, d).map((n) => get(n).p));
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/* צובע רק את הגוונים של הקישוט. האור והצל נשארים מהתמונה, ולכן זה נראה כמו פרח אמיתי בצבע אחר */
function dye(n, hex, hue, ref) {
  const key = n + hex, src = pics[n].i; if (dyed.has(key)) { const v = dyed.get(key); dyed.delete(key); dyed.set(key, v); return v; }
  const c = document.createElement('canvas'); c.width = src.naturalWidth; c.height = src.naturalHeight; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0);
  const im = x.getImageData(0, 0, c.width, c.height), p = im.data, [R, G, B] = rgb(hex), lum = (r, g, b) => .3 * r + .59 * g + .11 * b, L0 = lum(...rgb(ref)), [a, z] = hue ?? [0, 360], span = hue ? (z - a + 360) % 360 : 360;
  for (let i = 0; i < p.length; i += 4) {
    if (!p[i + 3]) continue; const r = p[i], g = p[i + 1], b = p[i + 2], hi = Math.max(r, g, b), lo = Math.min(r, g, b), ch = hi - lo; let m = 1;
    if (hue) { if (ch < 10) continue; let h = hi === r ? ((g - b) / ch + 6) % 6 : hi === g ? (b - r) / ch + 2 : (r - g) / ch + 4; h *= 60; const q = (h - a + 360) % 360; const e = q <= span ? Math.min(q, span - q) + 8 : 8 - Math.min(360 - q, q - span); m = cl(e / 14) * cl((ch - 10) / 26); if (m <= 0) continue; }
    const l = lum(r, g, b), q = l / L0; let nr, ng, nb; if (q <= 1) { const w = Math.pow(q, .92); nr = R * w; ng = G * w; nb = B * w; } else { const w = Math.min(1, (l - L0) / (255 - L0)); nr = R + (255 - R) * w; ng = G + (255 - G) * w; nb = B + (255 - B) * w; }
    p[i] = r + (nr - r) * m; p[i + 1] = g + (ng - g) * m; p[i + 2] = b + (nb - b) * m;
  }
  x.putImageData(im, 0, 0); dyed.set(key, c); if (dyed.size > 60) dyed.delete(dyed.keys().next().value); return c;
}

/* ---------- תנועה ---------- */
/* רוח: כל שורה זזה קצת אחרת, ומה שרחוק מנקודת התלייה זז יותר. P: אורך הסיבוב, כדי שהסוף יתחבר להתחלה */
function sway(x, im, o, f, P) {
  const [cx, cw] = o.cut ?? [0, im.width], h = im.height, st = 14, t = f / P * TAU, up = o.from !== 'b', T0 = x.getTransform(), lin = o.kind === 'swing';
  const off = (y) => { const u = up ? y / h : 1 - y / h; return lin ? o.amp * u * (Math.sin(t * 2 + o.ph) + .3 * Math.sin(t * 3 + o.ph * 2)) : o.amp * Math.pow(u, 1.35) * (Math.sin(t * 3 + o.ph - u * 1.5) + .45 * Math.sin(t * 5 + o.ph * 1.7 - u * 2.6)); };
  /* כל רצועה מתחילה בדיוק בשורת פיקסלים שלמה, אחרת רואים קווים דקים בבד שקוף */
  const kk = T0.a * o.s, Y0 = Math.round((T0.f + o.y * T0.d)), H = Math.round(h * kk), sp = Math.max(6, Math.round(st * kk)), X0 = T0.e + o.x * T0.a;
  for (let y = Math.max(0, -Y0 - (-Y0 % sp)); y < H; y += sp) { if (Y0 + y > x.canvas.height) break; const n = Math.min(sp, H - y), a = off(y / kk) * T0.a, b = off((y + n) / kk) * T0.a; x.setTransform(1, 0, (b - a) / n, 1, X0 + a, Y0 + y); x.drawImage(im, cx, y / kk, cw, Math.min(n / kk, h - y / kk), 0, 0, cw * kk, n); }
  x.setTransform(T0);
}
function float(x, im, o, f, P) {
  const t = f / P * TAU, w = im.width, h = im.height, head = Math.round(w * 1.24), dx = o.amp * Math.sin(t * 2 + o.ph), dy = o.amp * 1.5 * Math.sin(t * 3 + o.ph * 1.9), T0 = x.getTransform();
  x.translate(o.x + dx + w * o.s / 2, o.y + dy + head * o.s); x.rotate(.05 * Math.sin(t * 2 + o.ph + .7)); x.drawImage(im, 0, 0, w, head, -w * o.s / 2, -head * o.s, w * o.s, head * o.s);
  const st = 10; for (let y = head; y < h; y += st) { const u = (y - head) / (h - head), a = 15 * u * Math.sin(t * 4 + o.ph - u * 4.2), n = Math.min(st, h - y); x.drawImage(im, 0, y, w, Math.min(n + .7, h - y), -w * o.s / 2 + a, (y - head) * o.s, w * o.s, Math.min(n + .7, h - y) * o.s); }
  x.setTransform(T0);
}
const star = (x, X, Y, r, c, a) => { x.globalAlpha = a; x.fillStyle = c; x.beginPath(); x.moveTo(X, Y - r); x.quadraticCurveTo(X, Y, X + r, Y); x.quadraticCurveTo(X, Y, X, Y + r); x.quadraticCurveTo(X, Y, X - r, Y); x.quadraticCurveTo(X, Y, X, Y - r); x.fill(); };
const halo = (x, X, Y, r, c, a) => { const [R, G, B] = rgb(c), g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, `rgba(${R},${G},${B},${a})`); g.addColorStop(.35, `rgba(${R},${G},${B},${a * .42})`); g.addColorStop(1, `rgba(${R},${G},${B},0)`); x.fillStyle = g; x.fillRect(X - r, Y - r, r * 2, r * 2); };
function flame(x, X, Y, s, f) {
  const w = Math.sin(f * .43 + X) * .5 + Math.sin(f * .71 + X * 2) * .5, h = 48 * s * (1 + .1 * w), v = 10.5 * s, d = 4 * w * s; halo(x, X, Y, 150 * s, '#FFD48A', .34 + .06 * w);
  const g = x.createLinearGradient(X, Y + h * .42, X, Y - h * .6); g.addColorStop(0, '#FFB347'); g.addColorStop(.35, '#FFE9A8'); g.addColorStop(.75, '#FFD46B'); g.addColorStop(1, 'rgba(255,170,60,.65)');
  x.fillStyle = g; x.beginPath(); x.moveTo(X, Y + h * .42); x.bezierCurveTo(X - v * 1.5, Y + h * .3, X - v, Y - h * .1, X + d, Y - h * .6); x.bezierCurveTo(X + v, Y - h * .1, X + v * 1.5, Y + h * .3, X, Y + h * .42); x.fill();
}
/* פרפר מלמעלה: הכנפיים נסגרות ונפתחות, והוא פונה לכיוון שאליו הוא עף */
function butterfly(x, im, [, X, Y, size, ax, ay, ph], f, P) {
  const t = f / P * TAU, px = (q) => X + ax * Math.sin(q + ph), py = (q) => Y + ay * Math.sin(q * 2 + ph * 1.3), a = Math.atan2(py(t + .02) - py(t - .02), px(t + .02) - px(t - .02)) + Math.PI / 2, tilt = Math.atan2(Math.sin(a), Math.cos(a)), z = .3 + .7 * Math.abs(Math.cos(f * .3 + ph)), h = size * im.height / im.width;
  x.save(); x.translate(px(t), py(t)); x.rotate(tilt * .55); x.shadowColor = 'rgba(60,25,70,.28)'; x.shadowBlur = 10; x.shadowOffsetY = 12; x.scale(z, 1); x.drawImage(im, -size / 2, -h / 2, size, h); x.restore();
}
/* פייה: מרחפת במקום, והנצנצים יוצאים מהשרביט */
function pixie(x, im, [n, X, Y, size, ph], f, P) {
  const t = f / P * TAU, dx = 16 * Math.sin(t * 2 + ph), dy = 26 * Math.sin(t * 3 + ph), h = size * im.height / im.width, right = n === 'fe-0', hx = X + dx + (right ? size * .47 : -size * .47), hy = Y + dy + (right ? -h * .02 : -h * .08);
  x.save(); x.translate(X + dx, Y + dy); x.rotate(.05 * Math.sin(t * 2 + ph + 1)); x.drawImage(im, -size / 2, -h / 2, size, h); x.restore();
  for (let i = 0; i < 16; i++) { const u = (rnd(i, 5.1) + f * 6 / P) % 1, sd = right ? 1 : -1, sx = hx + sd * u * (70 + 90 * rnd(i, 9.3)), sy = hy - 60 * Math.sin(u * 2.4) * rnd(i, 3.7) + u * u * 150; star(x, sx, sy, (4 + 9 * rnd(i, 2.2)) * (1 - u * .5), i % 3 ? '#FFF3CF' : '#E9BE5E', Math.sin(u * Math.PI) * .95); } x.globalAlpha = 1;
}
/* צל והילה מצוירים פעם אחת לתמונה קטנה ומועתקים, אחרת טלפון פשוט לא עומד בקצב */
const sprs = new Map(), spr = (key, w, h, put) => { let c = sprs.get(key); if (!c) { c = document.createElement('canvas'); c.width = w; c.height = h; put(c.getContext('2d')); if (sprs.size > 60) sprs.clear(); sprs.set(key, c); } return c; };
const glint = () => spr('star', 64, 64, (q) => { q.shadowColor = '#F7D98F'; q.shadowBlur = 11; star(q, 32, 32, 23, '#FFFDF4', 1); });
const HEART = (x, r) => { x.beginPath(); x.moveTo(0, r * .9); x.bezierCurveTo(-r * 1.5, -r * .1, -r * .75, -r * 1.15, 0, -r * .35); x.bezierCurveTo(r * .75, -r * 1.15, r * 1.5, -r * .1, 0, r * .9); x.fill(); };
/* מה שיורד על כל הסרטון */
function falls(x, kind, much, hex, f, P, side) {
  const n = { מעט: 16, רגיל: 28, הרבה: 54 }[much] ?? 0; if (!n || kind === 'כלום') return; const [R, G, B] = hex ? rgb(hex) : [0, 0, 0];
  const mix = hex ? [hex, `rgb(${[R, G, B].map((v) => Math.round(v + (255 - v) * .5))})`, '#FFF6E2', '#D9AE57'] : ['#E8848F', '#F3C65B', '#7DB6C9', '#FFF6E2', '#B99AD6'];
  for (let i = 0; i < n; i++) {
    const v = kind === 'קונפטי' ? 2 + (i % 2) : kind === 'נצנצים' ? 1 + (i % 2) : 1 + (i % 3 ? 0 : 1), u = (rnd(i, 12.9) + f * v / P) % 1, w0 = rnd(i, 78.2), w = !side ? w0 : w0 < .5 ? w0 * .34 : 1 - (1 - w0) * .34, z = rnd(i, 37.7), ph = rnd(i, 93.1) * TAU, X = -40 + 1160 * w + 55 * Math.sin(u * TAU * (1 + i % 2) + ph), Y = -70 + 2060 * u, turn = u * TAU * (1 + i % 3) + ph;
    x.save(); x.translate(X, Y);
    if (kind === 'עלי ורד') { const im = pics[PETAL[i % 8]]; if (im?.ok) { const q = hex ? dye(PETAL[i % 8], hex, null, '#F0B9B9') : im.i, s = 46 + 44 * z; x.rotate(turn * .5); x.scale(1, .45 + .55 * Math.abs(Math.cos(turn))); const h = 72 * q.height / q.width, c = spr('p' + PETAL[i % 8] + hex, 96, 108, (y) => { y.imageSmoothingQuality = 'high'; y.shadowColor = 'rgba(70,40,30,.22)'; y.shadowBlur = 8; y.shadowOffsetY = 7; y.drawImage(q, 12, 10, 72, h); }), m = s / 72; x.drawImage(c, -48 * m, -(10 + h / 2) * m, 96 * m, 108 * m); } }
    else if (kind === 'קונפטי') { x.rotate(turn); x.scale(1, Math.cos(turn * 2.3)); x.fillStyle = mix[i % mix.length]; const s = 10 + 9 * z; x.fillRect(-s / 2, -s, s, s * 2); }
    else if (kind === 'לבבות') { x.rotate(.35 * Math.sin(turn)); x.fillStyle = mix[i % 3 === 2 ? 1 : 0]; x.globalAlpha = .9; HEART(x, 12 + 15 * z); }
    else { const a = .35 + .65 * Math.abs(Math.sin(f * .16 + ph)); if (i % 3) star(x, 0, 0, 8 + 13 * z, hex && i % 2 ? mix[1] : i % 2 ? '#FFF6DC' : '#EFC76A', a); else { x.globalAlpha = a; x.fillStyle = '#F2D28A'; x.beginPath(); x.arc(0, 0, 3 + 3 * z, 0, 7); x.fill(); } }
    x.restore();
  }
  x.globalAlpha = 1;
}
/* נצנוצים שנדלקים ונכבים במקום */
function twinkle(x, spots, n, f, P) {
  const L = [...spots.map(([a, b]) => [a, b, 1]), ...Array.from({ length: n }, (_, i) => { const w = rnd(i, 21.7), h = rnd(i, 61.3); return [40 + 1000 * w, i % 2 ? 60 + 420 * h : 1240 + 600 * h, 0]; })];
  x.save(); const gl = glint(); L.forEach(([X, Y, big], i) => { const a = Math.sin((f / P * (4 + i % 4) + rnd(i, 47.1)) * TAU); if (a <= .15) return; const r = (big ? 34 : 15 + 17 * rnd(i, 8.8)) * a; const w = r * 64 / 23; x.globalAlpha = a; x.drawImage(gl, X - w / 2, Y - w / 2, w, w); }); x.restore(); x.globalAlpha = 1;
}
const AMT = { בלי: 0, מעט: 10, הרבה: 34 };
/* k: כמה גדול הקנבס. P: אורך הסרטון בתמונות. מצויר מתחת למילים */
export function paint(x, k, id, f, P, d) {
  const g = DECO[id]; if (!g && !d) return true; const list = need(id, d); let ok = true; for (const n of list) if (!get(n).ok) ok = false;
  const own = hexOf(d?.c) || hexOf(g?.c), S = (n) => (own && pics[n]?.ok && !/^d4b/.test(n) ? dye(n, own, g.hue, g.ref) : pics[n]?.i);
  x.save(); x.setTransform(k, 0, 0, k, 0, 0); x.imageSmoothingQuality = 'low';
  if (g) {
    (g.fire ?? []).forEach(([X, Y, s]) => flame(x, X, Y, s, f));
    for (const o of g.p) { if (!pics[o.n]?.ok) continue; const im = S(o.n);
      if (o.kind === 'corner') { const t = f / P * TAU, X = o.px ? o.x + im.width * o.s : o.x, r = .017 * Math.sin(t * 2 + o.ph) + .008 * Math.sin(t * 3 + o.ph); x.save(); x.translate(X, o.y); x.rotate(r); x.translate(-X, -o.y); x.shadowColor = 'rgba(70,40,80,.3)'; x.shadowBlur = 26 * k; x.shadowOffsetY = 16 * k; x.drawImage(im, o.x, o.y, im.width * o.s, im.height * o.s); x.restore(); }
      else if (o.kind === 'float') float(x, im, o, f, P); else sway(x, im, { ...o, kind: o.kind }, f, P); }
    /* האור של הנורות והפנסים זז יחד איתם */
    const t = f / P * TAU, move = (o, u) => o.amp * u * (Math.sin(t * 2 + o.ph) + .3 * Math.sin(t * 3 + o.ph * 2));
    if (g.bulb) { x.globalCompositeOperation = 'lighter'; g.p.forEach((o, i) => { const im = pics[o.n]?.i; if (!im?.naturalHeight) return; const Y = g.bulb[i], w = .82 + .18 * Math.sin(f * .11 + i * 2.1); halo(x, o.x + im.naturalWidth * o.s / 2 + move(o, Y / im.naturalHeight), o.y + Y * o.s, 150, own || '#FFB04A', .5 * w); }); x.globalCompositeOperation = 'source-over'; }
    if (g.glow) { x.globalCompositeOperation = 'lighter'; g.p.filter((o) => /^d4b/.test(o.n)).forEach((o, i) => { const im = pics[o.n]?.i; if (!im?.naturalHeight) return; halo(x, o.x + im.naturalWidth * o.s * .5 + move(o, .93), o.y + im.naturalHeight * o.s * .93, 150, '#FFC869', .4 + .07 * Math.sin(f * .37 + i * 2)); }); x.globalCompositeOperation = 'source-over'; }
    x.imageSmoothingQuality = 'medium'; (g.pix ?? []).forEach((o) => pics[o[0]]?.ok && pixie(x, S(o[0]), o, f, P)); (g.fly ?? []).forEach((o) => pics[o[0]]?.ok && butterfly(x, S(o[0]), o, f, P));
  }
  x.imageSmoothingQuality = 'low'; const kind = d?.n ?? g?.fall?.[0] ?? 'כלום', much = d?.q ?? (d?.n && !g ? 'מעט' : g?.fall?.[1]) ?? 'מעט'; falls(x, kind, much === 'בלי' ? '' : much, own, f, P, g && much === 'מעט'); /* מעט: רק בצדדים, כדי שלא יעברו על השם */
  const sp = d?.g ? AMT[d.g] : g ? 6 : 0; if (d?.g !== 'בלי' && (g || sp)) twinkle(x, g?.twk ?? [], sp, f, P);
  x.restore(); return ok;
}
