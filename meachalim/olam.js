/* החנות מבפנים: תמונה אחת של הבוטיק, חדה תמיד. היא לא זזה ולא מתקרבת, גם כשנכנסים לקטגוריה.
   על התמונה יושבים חמשת הכפתורים של השמחות, כל אחד בדיוק על החפץ שלו, והמילים שעל הקיר.
   לא צריך מנוע גרפי. התמונה לא נטענה? החנות הרגילה (scenes.js) נשארת. */
/* כל המידות הן בחלקים של התמונה. o: יום הולדת, לידה, שמחות, איחולים, סתם בא לי. בכל אחד: איפה השם, וגבולות המגע (שמאל, למעלה, ימין, למטה).
   h: כמה מגובה התמונה רואים, cx: האמצע, low: איפה נגמרת למטה, f: הנקודה שאליה מסתכלים כשנכנסים */
const px = (W, H) => ({ p: (x, y) => [x / W, y / H], b: (a, b, c, d) => [a / W, b / H, c / W, d / H] }), w = px(1376, 768), t = px(1438, 2576);
const ROOM = {
  wide: { src: 'a/pw.webp', W: 1376, H: 768, f: [.505, .66], h: 1, cx: .505, low: .97,
    o: [[w.p(583, 574), w.b(526, 436, 640, 644)], [w.p(702, 510), w.b(646, 404, 758, 528)], [w.p(836, 524), w.b(784, 386, 892, 542)], [w.p(731, 629), w.b(670, 532, 794, 670)], [w.p(882, 621), w.b(824, 544, 944, 660)]],
    say: [{ at: w.p(908, 238), t: ['עדיין שולחים', 'מזל טוב', 'בהודעה?'], s: 32 }, { at: w.p(488, 236), t: ['ככה', 'מאחלים', 'ב-2027'], s: 38, hand: 1 }] },
  tall: { src: 'a/pt.webp', W: 768, H: 1376, f: [.51, .66], h: .74, cx: .513, low: .945,
    o: [[t.p(722, 1700), t.b(622, 1470, 826, 1815)], [t.p(957, 1642), t.b(856, 1405, 1070, 1668)], [t.p(520, 1835), t.b(418, 1455, 640, 1955)], [t.p(930, 1880), t.b(806, 1672, 1046, 1955)], [t.p(732, 2020), t.b(586, 1812, 880, 2130)]] },
};
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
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
      objs.forEach((b, i) => { const [p, [l, u, r, d]] = s.o[i], n = b.children[2]; Object.assign(b.style, { left: X(l) + 'px', top: Y(u) + 'px', width: (r - l) * at.w + 'px', height: (d - u) * at.h + 'px', transform: 'none' }); n.style.cssText = `left:${X(p[0]) - X(l)}px;top:${Y(p[1]) - Y(u)}px;font-size:${tall ? clamp(k * 33, 16, 22) : clamp(k * 21, 17, 30)}px`; });
      [...kir.children].forEach((e, i) => { const y = s.say?.[i]; if (y) { e.style.transform = `translate(-50%,-50%) translate(${X(y.at[0])}px,${Math.max(Y(y.at[1]), (vh < 520 ? 58 : 78) + y.s * k * 1.7)}px)`; e.style.fontSize = y.s * k + 'px'; } });
    },
    /* המקום של התמונה על המסך, בשביל הכניסה מהדלת */
    get at() { return at; }, cv, kir,
  };
  await me.size(); return me;
}
