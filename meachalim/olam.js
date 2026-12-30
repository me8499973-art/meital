/* החנות מבפנים: תמונה אחת של הבוטיק, חדה תמיד. היא לא זזה ולא מתקרבת, גם כשנכנסים לקטגוריה.
   על התמונה יושבים חמשת הכפתורים של השמחות, כל אחד בדיוק על החפץ שלו, והמילים שעל הקיר.
   לא צריך מנוע גרפי. התמונה לא נטענה? החנות הרגילה (scenes.js) נשארת. */
/* כל המידות הן בחלקים של התמונה. o: יום הולדת, לידה, שמחות, איחולים, סתם בא לי. בכל אחד: ההדום (ראו למטה), וגבולות המגע (שמאל, למעלה, ימין, למטה).
   ההדום: מרכז השם על הדופן הקדמית (x, y), חצי הרוחב של ההדום, כמה הדופן מתעגלת, 1 אם יש בו גובה לשתי שורות, וכמה לסובב את השם הצידה כשחפץ אחר מסתיר קצה. נמדד על התמונות עצמן.
   h: כמה מגובה התמונה רואים, cx: האמצע, low: איפה נגמרת למטה, f: הנקודה שאליה מסתכלים כשנכנסים */
const px = (W, H) => ({ p: (x, y) => [x / W, y / H], b: (a, b, c, d) => [a / W, b / H, c / W, d / H], h: (x, y, a, q, two, turn) => [x / W, y / H, a / W, q / H, two, turn] }), w = px(1376, 768), t = px(1438, 2576);
const ROOM = {
  wide: { src: 'a/pw.webp', W: 1376, H: 768, f: [.505, .66], h: 1, cx: .505, low: .97,
    o: [[w.h(583.3, 532, 51.3, 5.7, 1), w.b(526, 436, 640, 644)], [w.h(702, 513.5, 50.3, 5), w.b(646, 404, 758, 528)], [w.h(836.7, 528, 49.3, 5.2), w.b(784, 386, 892, 542)], [w.h(731.3, 630, 57.3, 8.7, 1), w.b(670, 532, 794, 670)], [w.h(882, 623, 57, 8.7, 1), w.b(824, 544, 944, 660)]],
    say: [{ at: w.p(908, 238), t: ['עדיין שולחים', 'מזל טוב', 'בהודעה?'], s: 32 }, { at: w.p(488, 236), t: ['ככה', 'מאחלים', 'ב-2027'], s: 38, hand: 1 }] },
  tall: { src: 'a/pt.webp', W: 768, H: 1376, f: [.51, .66], h: .74, cx: .513, low: .945,
    o: [[t.h(722.9, 1684, 98.7, 14.8, 1), t.b(622, 1470, 826, 1815)], [t.h(957.1, 1628, 98.7, 14.8), t.b(856, 1405, 1070, 1668)], [t.h(530.5, 1800, 109.7, 20, 1), t.b(418, 1455, 640, 1955)], [t.h(925.5, 1878, 118.1, 22.6, 1, .1), t.b(806, 1672, 1046, 1955)], [t.h(733.2, 2030, 144.6, 38), t.b(586, 1812, 880, 2130)]] },
};
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
/* השם כתוב מסביב להדום, כמו על גליל אמיתי: כל אות יושבת במקום שלה על העיגול, נמוכה יותר באמצע וצרה יותר לקראת הצדדים.
   בכוונה לא טקסט על מסלול של SVG, כי בעברית הוא מתהפך בחלק מהדפדפנים. האותיות עצמן מצוירות מ-data-o, והשם האמיתי נשאר פעם אחת למי שמקשיב לדף */
const pen = document.createElement('canvas').getContext('2d'), span = (c) => Object.assign(document.createElement('span'), { className: c });
function wrap(n, a, q, size, two, turn = 0) {
  const name = (n.dataset.n ??= n.textContent); pen.font = `500 ${size}px Frank, serif`; const wide = (s) => pen.measureText(s).width, m = pen.measureText('ש'), up = m.fontBoundingBoxAscent ?? size * .8, dn = m.fontBoundingBoxDescent ?? size * .2, base = (size - up - dn) / 2 + up;
  let rows = [name]; const w = name.split(' '); if (two && w.length > 1 && wide(name) > a * 1.85) { const c = Math.floor(w.length / 2); rows = [w.slice(0, c).join(' '), w.slice(c).join(' ')]; }
  const all = span('kav-o'), step = size * .98; all.setAttribute('aria-hidden', 'true'); let far = 0;
  rows.forEach((row, j) => {
    const o = [...row], raw = o.map(wide), sum = raw.reduce((s, x) => s + x, 0), gap = o.length > 1 ? clamp((a * 1.7 - sum) / (o.length - 1), 0, size * .15) : 0, len = sum + gap * (o.length - 1), fit = Math.min(1, a * 1.9 / len); let s = len / 2; far = Math.max(far, len / 2 * fit / a);
    o.forEach((c, i) => { const at = (s - raw[i] / 2) * fit / a + turn, cos = Math.cos(at), sin = Math.sin(at); s -= raw[i] + gap; if (c === ' ') return; const e = span(''), lean = -q / a * sin, y = (j - (rows.length - 1) / 2) * step + size * .29 - q * (1 - cos);
      e.dataset.o = c; e.style.transform = `matrix(${cos * fit},${lean * fit},0,1,${a * sin - cos * fit * raw[i] / 2},${y - lean * fit * raw[i] / 2 - base})`; all.append(e); });
  });
  /* הסימון סביב השם, למקלדת ולניגודיות חזקה: פס שמתעגל יחד עם ההדום */
  const t = Math.min(1.45, far + 7 / a), h = (rows.length - 1) / 2 * step + size * .56, side = (d, r) => Array.from({ length: 17 }, (_, i) => { const u = (r ? 1 : -1) * t * (1 - i / 8) + turn; return `${(a * Math.sin(u)).toFixed(1)} ${(d - q * (1 - Math.cos(u))).toFixed(1)}`; }).join('L');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', `M${side(-h)}L${side(h, 1)}Z`); svg.setAttribute('aria-hidden', 'true'); svg.append(p);
  const real = span('vh'); real.textContent = name; n.className = 'kav'; n.style.fontSize = size + 'px'; n.replaceChildren(real, svg, all);
}
export async function makeOlam({ box, objs }) {
  const cv = Object.assign(new Image(), { id: 'olam', alt: '', draggable: false }), kir = Object.assign(document.createElement('div'), { id: 'kir' }); kir.setAttribute('aria-hidden', 'true'); cv.style.transformOrigin = '0 0';
  let vw = 0, vh = 0, room = null, at = null;
  const load = (s) => (s.ok ??= (() => { const i = new Image(); i.src = s.src; return i.decode(); })());
  /* מה רואים מהתמונה במסך הזה, ואיפה היא יושבת בפיקסלים */
  const place = (s) => { const a = vw / vh, i = s.W / s.H, h = Math.min(s.h, i / a), hw = h * a / i / 2, y1 = vh < 520 ? 1 : Math.min(1, Math.max(h, s.low)), H = vh / h, W = H * i, cx = clamp(s.cx, hw, 1 - hw); return { x: vw / 2 - cx * W, y: vh - y1 * H, w: W, h: H, fx: 0, fy: 0 }; };
  const me = {
    async size() {
      vw = box.clientWidth; vh = box.clientHeight; if (!vw) return; const tall = vw / vh < .95, s = tall ? ROOM.tall : ROOM.wide; await load(s); if (s !== (vw / vh < .95 ? ROOM.tall : ROOM.wide)) return;
      if (room !== s) { room = s; cv.src = s.src; kir.replaceChildren(...(s.say ?? []).map((e) => { const d = document.createElement('p'); d.className = e.hand ? 'yad' : ''; d.textContent = e.t.join('\n'); return d; })); kir.classList.toggle('gov', !s.say); if (!s.say) kir.innerHTML = '<p>עדיין שולחים מזל טוב בהודעה?</p><p class="yad">ככה מאחלים ב-2027</p>'; }
      at = place(s); at.fx = at.x + s.f[0] * at.w; at.fy = at.y + s.f[1] * at.h; const k = at.h / s.H, X = (u) => at.x + u * at.w, Y = (u) => at.y + u * at.h;
      Object.assign(cv.style, { left: at.x + 'px', top: at.y + 'px', width: at.w + 'px', height: at.h + 'px' });
      await Promise.race([document.fonts.load('500 24px Frank', 'אבג'), new Promise((r) => setTimeout(r, 3000))]).catch(() => {}); const big = document.documentElement.classList.contains('a-big') ? 1.16 : 1;
      objs.forEach((b, i) => { const [p, [l, u, r, d]] = s.o[i], n = b.children[2]; Object.assign(b.style, { left: X(l) + 'px', top: Y(u) + 'px', width: (r - l) * at.w + 'px', height: (d - u) * at.h + 'px', transform: 'none' }); n.style.cssText = `left:${X(p[0]) - X(l)}px;top:${Y(p[1]) - Y(u)}px`; wrap(n, p[2] * at.w, p[3] * at.h * (tall ? 1.7 : 2.2), big * (tall ? clamp(k * 36, 18, 28) : clamp(k * 23.5, 18, 36)), p[4], p[5]); });
      [...kir.children].forEach((e, i) => { const y = s.say?.[i]; if (y) { e.style.transform = `translate(-50%,-50%) translate(${X(y.at[0])}px,${Math.max(Y(y.at[1]), (vh < 520 ? 58 : 78) + y.s * k * 1.7)}px)`; e.style.fontSize = y.s * k + 'px'; } });
    },
    /* המקום של התמונה על המסך, בשביל הכניסה מהדלת */
    get at() { return at; }, cv, kir,
  };
  /* הדליקו או כיבו טקסט גדול: השמות נכתבים מחדש בגודל החדש */
  const H = document.documentElement; let big = H.classList.contains('a-big'); new MutationObserver(() => { if (big !== H.classList.contains('a-big')) { big = !big; me.size(); } }).observe(H, { attributes: true, attributeFilter: ['class'] });
  await me.size(); return me;
}
