/* הכניסה לחנות: עומדים בחוץ מול הדלת הסגורה, ושום דבר לא ממשיך לבד. לוחצים על הדלת, היא נפתחת, ונכנסים בתנועה אחת.
   פעם אחת בכל ביקור, ורק בדף הבית. קישור ישר לברכה או לשמחה נכנס בלי דלת.
   מי שביקש בלי תנועה: הדלת עומדת, ולחיצה מחליפה בעדינות לחנות. בבדיקות אוטומטיות מדלגים, חוץ מ-?knisa */

/* ⬇ להחליף תמונת חזית: שורה אחת לכל תמונה. כל המספרים הם חלקים מהתמונה (0 עד 1), לפי הסדר: שמאל, למעלה, ימין, למטה.
   delet: כנף הדלת עצמה, בלי המשקוף. shelet: השטח הריק של השלט. tzir: הצד של הצירים (left או right, הידית בצד השני). keshet: גובה הקשת שבראש הדלת, כחלק מגובה הדלת (0 = דלת ישרה) */
export const HAZIT = {
  wide: { src: 'a/dlt-w.webp?v=3', W: 1376, H: 768, delet: [.4446, .3616, .5567, .8633], shelet: [.13, .1224, .869, .2448], tzir: 'right', keshet: 0 },
  tall: { src: 'a/dlt-t.webp?v=3', W: 768, H: 1376, delet: [.3416, .3786, .6641, .8217], shelet: [.01, .15, .995, .254], tzir: 'right', keshet: 0 },
};

const mk = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; }, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), pick = () => (innerWidth / innerHeight < .95 ? HAZIT.tall : HAZIT.wide);
const load = (f) => (f.ok ??= (() => { const i = new Image(); i.src = f.src; return i.decode(); })());
const ASK = /[?&]knisa/.test(location.search), due = () => { let seen = false; try { seen = sessionStorage.getItem('nichnas') === '1'; } catch {} return /^#?(home)?$/.test(location.hash) && (ASK || (!seen && !navigator.webdriver)); };
const mark = () => { try { sessionStorage.setItem('nichnas', '1'); } catch {} };
if (due()) load(pick()).catch(() => {}); /* התמונה של הדלת מתחילה להיטען לפני כל השאר */

/* קו המתאר של הדלת באחוזים, עם הקשת אם יש */
const line = (k) => { if (!k) return [[0, 1], [0, 0], [1, 0], [1, 1]]; const p = [[0, 1]]; for (let i = 0; i <= 28; i++) { const a = Math.PI * (1 - i / 28); p.push([.5 + .5 * Math.cos(a), k - k * Math.sin(a)]); } return [...p, [1, 1]]; };
const pc = (l) => l.map(([x, y]) => `${(x * 100).toFixed(3)}% ${(y * 100).toFixed(3)}%`).join(',');

/* שלט העץ: מסמר, חוט, לוח אגוז ומסגרת זהב */
const SHELET = `<svg viewBox="0 0 200 172"><defs><linearGradient id="kzw" x1="0" y1="0" x2=".25" y2="1"><stop stop-color="#7A4B28"/><stop offset=".5" stop-color="#623819"/><stop offset="1" stop-color="#4E2A12"/></linearGradient><linearGradient id="kzg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#F0D594"/><stop offset=".45" stop-color="#C59A48"/><stop offset=".7" stop-color="#E9CC88"/><stop offset="1" stop-color="#A67C2D"/></linearGradient><radialGradient id="kzn" cx=".36" cy=".3" r=".8"><stop stop-color="#FFF0C4"/><stop offset=".5" stop-color="#C59A48"/><stop offset="1" stop-color="#6E4C16"/></radialGradient></defs>
<g class="kz-lu"><path d="M100 8 38 98M100 8l62 90" fill="none" stroke="#6E4E27" stroke-width="2.6"/><path d="M100 8 38 98M100 8l62 90" fill="none" stroke="#C9A566" stroke-width="1.2" stroke-dasharray="2.4 1.6"/>
<rect x="3" y="88" width="194" height="80" rx="5" fill="url(#kzw)"/><g fill="none" stroke="#2E1607" stroke-opacity=".2" stroke-width="1"><path d="M4 101q50-5 98 0t94-3M4 119q60 5 110-1t82 3M4 137q40-6 100-1t92-2M4 154q70 4 110 0t82 1"/></g><path d="M5 91.5Q5 89 8 89H192q3 0 3 2.5" fill="none" stroke="#C08B5C" stroke-width="1.4"/>
<path d="M18 95.5H182a7.5 7.5 0 0 0 7.5 7.5V153a7.5 7.5 0 0 0-7.5 7.5H18a7.5 7.5 0 0 0-7.5-7.5V103a7.5 7.5 0 0 0 7.5-7.5Z" fill="none" stroke="url(#kzg)" stroke-width="2"/>
<circle cx="38" cy="98" r="3.6" fill="url(#kzn)"/><circle cx="162" cy="98" r="3.6" fill="url(#kzn)"/><text x="103" y="144.5" text-anchor="middle" direction="ltr">OPEN</text></g><circle cx="100" cy="8" r="5" fill="url(#kzn)" class="kz-ms"/></svg>`;

export async function knisa(calm, shop, out = false) {
  if (!out && !due()) return mark();
  const V = document.getElementById('shop'), C = V.classList; let f = null, go = false, over = false, anims = [], svc = [];
  const wall = mk('img', { className: 'kz-kir', alt: '', draggable: false }), leaf = mk('span', { className: 'kz-kanaf' }), slice = mk('img', { alt: '', draggable: false }), shade = mk('span', { className: 'kz-tzel' }), axis = mk('span', { className: 'kz-tz' }, leaf), deep = mk('span', { className: 'kz-omek' }), glow = mk('span', { className: 'kz-or' }), ring = mk('span', { className: 'kz-hila' });
  const sign = mk('img', { className: 'kz-shelet', src: 'a/logo-dark.svg', alt: '', width: 671, height: 212 }), door = mk('button', { type: 'button', className: 'kz-delet' }), front = mk('div', { className: 'kz-hazit' }, deep, glow, axis, wall, ring, sign, door);
  /* השלט שתלוי על הדלת. הוא בתוך הכנף, ולכן הוא נפתח יחד איתה */
  const open1 = mk('span', { className: 'kz-open', innerHTML: SHELET }), remez = mk('span', { className: 'kz-remez', innerHTML: '<svg><path/><path/></svg><b>לחצו</b>' }); open1.setAttribute('aria-hidden', 'true'); remez.setAttribute('aria-hidden', 'true'); if (!calm) open1.classList.add('naa');
  const fast = mk('a', { href: '#hakol', textContent: 'ישר לכל הברכות' }), foot = mk('div', { className: 'kz-foot' }, fast), box = mk('div', { id: 'knisa' }, front, foot);
  leaf.append(slice, open1, shade); front.append(remez); door.setAttribute('aria-label', 'לוחצים על הדלת ונכנסים לחנות מאחלים בקליק'); if (!out) C.add('bahutz'); V.append(box);

  /* מה רואים מהחזית במסך הזה: השלט והדלת תמיד שלמים, הדלת באמצע וגדולה ככל שאפשר, ולמטה יש מקום לכיתוב */
  let P = null;
  const lay = () => {
    const vw = V.clientWidth, vh = V.clientHeight, [l, t, r, b] = f.delet, [sl, st, sr, sb] = f.shelet, logo = Math.min((sr - sl) * f.W, (sb - st) * f.H * 3.17), top = Math.min(t, st), room = vh - foot.offsetHeight * .8 - 10;
    const s = Math.max(vw / f.W, vh / f.H, Math.min(room / ((b - top) * f.H), vw * .94 / logo, vw * .72 / ((r - l) * f.W))), W = f.W * s, H = f.H * s;
    const x = clamp(vw / 2 - (l + r) / 2 * W, vw - W, 0), y = clamp(Math.max(8, (room - (b - top) * H) / 2) - top * H, vh - H, 0); P = { vw, vh, x, y, l: x + l * W, r: x + r * W, t: y + t * H, b: y + b * H };
    const put = (e, X, Y, w, h) => Object.assign(e.style, { left: X + 'px', top: Y + 'px', width: w + 'px', height: h + 'px' }), dw = (r - l) * W, dh = (b - t) * H, edge = line(f.keshet);
    put(front, x, y, W, H); for (const e of [axis, deep, glow, ring, door]) put(e, l * W, t * H, dw, dh); put(slice, -l * W, -t * H, W, H); put(sign, sl * W, st * H, (sr - sl) * W, (sb - st) * H);
    /* השלט תלוי על מסמר בקורה העליונה של הדלת, והגודל שלו לפי הדלת. לידו המילה לחצו, וחץ שיוצא ממנה אל השלט */
    const ow = dw * .7, k = ow / 200, oy = dh * .03 - 8 * k; put(open1, (dw - ow) / 2, oy, ow, 172 * k); open1.style.transformOrigin = `50% ${8 * k}px`;
    const fs = clamp(dw * .25, 30, vw < 600 ? 36 : 50), [arrow, tail] = remez.querySelectorAll('path'), word = remez.lastChild; word.style.fontSize = fs + 'px'; const ww = word.offsetWidth, sx = l * W + dw / 2 + ow / 2 + 3, sy = t * H + oy + 128 * k, wx = Math.min(r * W + dw * .3, vw - x - ww - fs * .5 - 8), wy = sy + fs * .3, ax = wx + ww * .52, ay = wy + fs * .1;
    Object.assign(word.style, { left: wx + 'px', top: wy + 'px' }); arrow.setAttribute('d', `M${ax} ${ay}C${ax + fs * .1} ${sy - fs * .35} ${sx + (ax - sx) * .5} ${sy - fs * .62} ${sx} ${sy}`); tail.setAttribute('d', `M${sx + fs * .1} ${sy - fs * .34}Q${sx + fs * .06} ${sy - fs * .12} ${sx} ${sy}Q${sx + fs * .2} ${sy + fs * .02} ${sx + fs * .37} ${sy + fs * .07}`);
    axis.style.perspective = dh * 2.1 + 'px'; leaf.style.transformOrigin = `${f.tzir} center`; leaf.style.clipPath = deep.style.clipPath = glow.style.clipPath = `polygon(${pc(edge)})`; ring.style.borderRadius = f.keshet ? `50% 50% 0 0/${f.keshet * 100}% ${f.keshet * 100}% 0 0` : '';
    wall.style.clipPath = `polygon(${pc([[0, 0], [0, 1], [l, 1], ...edge.map(([u, v]) => [l + u * (r - l), t + v * (b - t)]), [l, b], [l, 1], [1, 1], [1, 0]])})`;
  };
  const dress = async () => { const n = pick(); await load(n); if (n !== pick()) return dress(); if (f !== n) { f = n; wall.src = slice.src = f.src; box.dataset.tzir = f.tzir; } lay(); };
  const size = () => { if (!go) dress().catch(() => {}); }, key = (e) => { if (e.key === 'Enter' && !e.repeat && (document.activeElement === document.body || !document.activeElement)) open(); };
  const end = () => { if (over) return; over = true; mark(); const e = document.activeElement, keys = box.contains(e) && e.matches(':focus-visible'); removeEventListener('resize', size); removeEventListener('keydown', key); removeEventListener('hashchange', leave); anims.forEach((a) => a.cancel()); C.remove('bahutz'); box.remove(); svc.forEach((a) => { a.effect.target.animate([{ opacity: 0 }, { opacity: 1 }], 500); a.cancel(); }); if (keys) V.querySelector('.obj')?.focus({ preventScroll: true }); };
  /* יצאו מהדלת בקישור: מתחלף בעדינות, בלי הליכה */
  const fade = (ms) => { box.style.pointerEvents = 'none'; C.remove('bahutz'); box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'ease', fill: 'forwards' }).finished.then(end, end); }, leave = () => { if (!over && !go) { go = true; fade(320); } };

  /* התנועה פנימה. החזית גדלה סביב הדלת, והחדר גדל מגודל הפתח עד שהוא ממלא את המסך, ונעצר בדיוק במקום הקבוע שלו.
     מחפשים לבד את הקצב שבו החדר ממלא את הפתח בכל רגע, כך שאף פעם לא רואים קצה של תמונה */
  const path = (R) => {
    const { vw, vh, l, r, t, b } = P, need = Math.max(vw / (r - l), vh / (b - t)) * 1.02, Z = Math.min(need, 9), ax = ((l + r) / 2 * need - vw / 2) / (need - 1), ay = ((t + b) / 2 * need - vh / 2) / (need - 1);
    const hole = (e) => { const z = Z ** e, fog = clamp((e - .74) / .23, 0, 1); return { z, a: 1 - fog * fog * (3 - 2 * fog), l: ax + (l - ax) * z, r: ax + (r - ax) * z, t: ay + (t - ay) * z, b: ay + (b - ay) * z }; };
    const cover = (q) => Math.max((q.r - q.l) / R.w, (q.b - q.t) / R.h), at = (r0, k, e) => { const w = (1 - e) ** k, s = 1 - (1 - r0) * w, x = R.fx + (dx - R.fx) * w + (R.x - R.fx) * s, y = R.fy + (dy - R.fy) * w + (R.y - R.fy) * s; return { s, x, y }; };
    let dx = 0, dy = 0, best = null;
    for (let r0 = Math.max(cover({ l, r, t, b }) * 1.03, .5); !best && r0 <= 1; r0 += .04) {
      dx = clamp((l + r) / 2, r - (R.x + R.w - R.fx) * r0, l + (R.fx - R.x) * r0); dy = clamp(t + (b - t) * .66, b - (R.y + R.h - R.fy) * r0, t + (R.fy - R.y) * r0);
      for (let k = 1.4; !best && k <= 5; k += .3) { let ok = true; for (let i = 0; ok && i <= 40; i++) { const e = i / 40, q = hole(e), m = at(r0, k, e), full = q.a < 1; ok = m.x <= (full ? 0 : Math.max(0, q.l)) + .5 && m.y <= (full ? 0 : Math.max(0, q.t)) + .5 && m.x + R.w * m.s >= (full ? vw : Math.min(vw, q.r)) - .5 && m.y + R.h * m.s >= (full ? vh : Math.min(vh, q.b)) - .5; } if (ok) best = [r0, k]; }
    }
    best ??= [1, 1]; if (best[0] === 1) { dx = R.fx; dy = R.fy; }
    const A = [], B = [], N = 48; for (let i = 0; i <= N; i++) { const u = i / N, e = u * u * u * (u * (u * 6 - 15) + 10) * .5 + u * u * (3 - 2 * u) * .5, q = hole(e), m = at(...best, e); A.push({ transform: `scale(${q.z})`, opacity: q.a, offset: u }); B.push({ transform: `translate(${m.x - R.x}px,${m.y - R.y}px) scale(${m.s})`, offset: u }); }
    return { A, B, origin: `${ax - P.x}px ${ay - P.y}px` };
  };
  async function open() {
    if (go) { anims.forEach((a) => a.updatePlaybackRate(2.4)); return; } if (!f) return; go = true; box.classList.add('nichnasim'); mark(); if (!calm && V.clientWidth < 820) svc = [...document.querySelectorAll('.svc :is(.help,.acc)')].map((e) => e.animate([{ opacity: 0 }], { duration: 250, fill: 'forwards' })); /* בטלפון הכפתורים עוברים למעלה, ולכן הם נעלמים לרגע וחוזרים */
    await Promise.race([shop.up(), new Promise((r) => setTimeout(r, 6000))]).catch(() => {}); if (over) return; const o = shop.olam; if (calm || !o?.at || !box.animate) return fade(420);
    lay(); const { A, B, origin } = path(o.at); front.style.transformOrigin = origin; const run = (e, k, ms, delay = 0, easing = 'linear') => { const a = e.animate(k, { duration: ms, delay, easing, fill: 'both' }); anims.push(a); return a; }, W = 620, M = 1700;
    run(foot, [{ opacity: 1 }, { opacity: 0 }], 260); run(ring, [{ opacity: .9 }, { opacity: 0 }], 500);
    run(leaf, [{ transform: getComputedStyle(leaf).transform === 'none' ? 'rotateY(0deg)' : getComputedStyle(leaf).transform }, { transform: `rotateY(${f.tzir === 'left' ? 83 : -83}deg)` }], 1050, 0, 'cubic-bezier(.45,.05,.25,1)'); run(shade, [{ opacity: 0 }, { opacity: .55 }], 1050, 0, 'ease-in-out');
    run(glow, [{ opacity: 1 }, { opacity: .85, offset: .35 }, { opacity: 0 }], 1250, 100, 'ease-out'); run(deep, [{ opacity: 1 }, { opacity: 0 }], M * .6, W + M * .1);
    run(o.cv, B, M, W); run(front, A, M, W).finished.then(end, () => {});
  }
  /* יוצאים מהחנות: אותה תנועה בדיוק, הפוך. מתרחקים מהחדר, והדלת נסגרת. אחר כך עומדים בחוץ, ואפשר להיכנס שוב */
  async function exit() {
    const o = shop.olam, still = calm || !o?.at || !box.animate; C.add('bahutz'); lay(); if (still) { if (box.animate) await box.animate([{ opacity: 0 }, { opacity: 1 }], 420).finished.catch(() => {}); return; }
    go = true; box.classList.add('nichnasim'); const { A, B, origin } = path(o.at), M = 1500, run = (e, k, ms, delay, easing = 'linear', direction = 'normal') => { const a = e.animate(k, { duration: ms, delay, easing, direction, fill: 'both' }); anims.push(a); return a; }; front.style.transformOrigin = origin;
    run(o.cv, B, M, 0, 'linear', 'reverse'); run(front, A, M, 0, 'linear', 'reverse'); run(deep, [{ opacity: 0 }, { opacity: 0, offset: .7 }, { opacity: 1 }], M + 700, 0); run(foot, [{ opacity: 0 }, { opacity: 1 }], 400, M + 500);
    run(shade, [{ opacity: .55 }, { opacity: 0 }], 900, M - 150, 'ease-in-out'); await run(leaf, [{ transform: `rotateY(${f.tzir === 'left' ? 83 : -83}deg)` }, { transform: 'rotateY(0deg)' }], 900, M - 150, 'cubic-bezier(.45,.05,.25,1)').finished.catch(() => {});
    if (over) return; anims.forEach((a) => a.cancel()); anims = []; box.classList.remove('nichnasim'); go = false; dress().catch(() => {});
  }
  door.onclick = open; box.onclick = (e) => { if (e.target === box || e.target === wall || e.target === sign) open(); }; addEventListener('resize', size); addEventListener('keydown', key); addEventListener('hashchange', leave);
  try { await dress(); if (over) return; if (out) { box.classList.add('muchan'); await exit(); if (out.keys) door.focus({ preventScroll: true }); } else box.classList.add('muchan'); } catch (e) { console.log('כניסה', e.message); end(); }
}
