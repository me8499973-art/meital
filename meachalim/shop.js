/* החנות: חדר אגוז, וילון, וחמישה חפצים על הדלפק. כל חפץ הוא שמחה.
   נוגעים בחפץ: מתקרבים לדלפק, וכל הברכות של השמחה עומדות עליו בתמונות, עם שם מתחת לכל אחת.
   נוגעים בתמונה: הוילון נאסף, והברכה ממלאת את כל מה שביניהם.
   החדר נטען רק כשנכנסים לדף הבית, ולא בדף ההזמנה או בדף של מי שקיבל ברכה. */
import { G, Player, ready } from './greet.js';
import { Curtain, BH } from './curtain.js';
import { SCENES } from './scenes.js';
/* חמש השמחות. בכל אחת קבוצות, ובכל קבוצה הברכות שלה והשם של כל אחת. הברכה הראשונה היא זו שנפתחת */
export const CATS = [
  { key: 'yomhuledet', n: 'יום הולדת', g: [['לכל גיל', { bday2: 'מגדל המקרונים', bday3: 'הקטנוע', bday: 'עוגת העננים', bday4: 'קרמל ופופקורן' }, 'יום הולדת לכל גיל'], ['לאמא', { ima2: 'עוגת הוורדים', ima: 'בריכת הנרות' }, 'יום הולדת לאמא'], ['לאבא', { aba2: 'עוגת הזהב', aba: 'שעון הזהב' }, 'יום הולדת לאבא'], ['לסבתא', { gm: 'העץ של סבתא', gm2: 'ציור בצבעי מים' }, 'יום הולדת לסבתא']] },
  { key: 'yoledet', n: 'לידה', g: [['לנסיכה', { girl: 'קופסה לנסיכה', girl2: 'העגלה הפורחת' }, 'מזל טוב לנסיכה'], ['לנסיך', { boy: 'קופסה לנסיך', boy2: 'הספן הקטן' }, 'מזל טוב לנסיך'], ['לתאומים', { twins2: 'הנדנדה על הירח', twins: 'משלוח כפול' }, 'מזל טוב לתאומים'], ['מכל החברות', { friends: 'בלון מכל חברה' }, 'מזל טוב מכל החברות'], ['ליולדת', { globe2: 'תיבת הנגינה', globe: 'כדור הזכוכית', beged: 'בגדי התינוק', toys: 'הצעצועים מחכים לה', toys2: 'רכבת הברוכים הבאים', photo: 'ציור מהתמונה שלה' }, 'מזל טוב ליולדת'], ['עדכון ממנה', { update: 'העדכון של היולדת', update2: 'השמיכה הנסרגת' }, 'היולדת מעדכנת'], ['לסבתא הטרייה', { savta: 'הדובי עם הלב', savta2: 'הנעליים הקטנות' }, 'מזל טוב לסבתא']] },
  { key: 'smahot', n: 'שמחות', g: [['אירוסין', { erk2: 'הזר, לכלה', erk: 'הטבעת, לכלה', erh: 'הקופסה, לחתן', erh2: 'העוגה, לחתן' }], ['חתונה', { ht1: 'החופה', ht2: 'מכונית החתונה' }], ['יום נישואין', { an1: 'אופניים לשניים', an2: 'ארוחת בוקר לשניים' }], ['בת מצווה', { bt2: 'המדרגות', bt: 'הכתר' }], ['בר מצווה', { bm2: 'הבמה', bm: 'חדר ההלבשה' }]] },
  { key: 'ihulim', n: 'איחולים', g: [['בית חדש', { by1: 'בית בתוך ארגז', by2: 'הדלת' }], ['תודה', { mora: 'הלוח, למורה', mo2: 'הילקוט, למורה', ganenet: 'כפות הידיים, לגננת', gn2: 'התהלוכה, לגננת', melamed: 'האות א, למלמד', ml2: 'אותיות וממתקים, למלמד' }], ['החלמה מהירה', { heal2: 'קופסת עזרה ראשונה', heal: 'הזר שנפתח' }], ['שנה טובה', { card3: 'תיבת הדואר', card: 'היונים', card2: 'הכרטיס שנפתח' }], ['הרמת כוסית', { toast: 'הבקבוק', toast2: 'לחיים' }], ['חופשה נעימה', { hf1: 'כביש החוף', hf2: 'המזוודה' }], ['גיוס', { gy2: 'הכביסה של הבית', gy: 'התיק הארוז' }]] },
  { key: 'stam', n: 'סתם בא לי', g: [] },
  /* שני עמודים שאין להם חפץ על הדלפק: ההזמנות, וכל הנושאים יחד */
  { key: 'hazmana', n: 'הזמנות', inv: true, g: [['יום הולדת לילדים', { ner: 'הנר מתעצבן', mak: 'מי אכל את העוגה?' }], ['יום הולדת למבוגרים', { shh: 'מסיבת הפתעה' }], ['בר מצווה', { bar: 'אבא הבטיח לדבר קצר' }], ['ברית', { bri: 'החסידה סיימה משמרת' }]] },
  { key: 'hakol', n: 'הכול', hub: true, g: [] }];
export const HUB = 6; const TABS = [6, 0, 1, 2, 3, 5];
const all = (c) => c.g.flatMap(([, l]) => Object.keys(l));
export const inCat = (id) => CATS.findIndex((c) => !c.inv && c.g.some(([, l]) => id in l)), nameOf = (id) => CATS[inCat(id)]?.g.find(([, l]) => id in l)[1][id];
/* ציור מתמונה: מזמינים אותו בהודעה, כי צריך לשלוח תמונה. כאן הוא רק מוצג */
G.photo = { name: 'ציור מהתמונה שלה', who: 'שולחים לנו תמונה', price: 90, text: 1e4, ink: [0, 1], self: true, lines: () => [{}] };
/* מילים ושמות לדוגמה, עד שכותבים שם אמיתי */
export const EX = [{ n: 'דנה', t: 'המון נחת' }, { n: 'שירה', t: 'חיבוק ענק' }, { n: 'רונית', t: 'לישון כשאפשר' }, { n: 'יעל', t: 'מתגעגעות' }];
export const LIKE = { ima2: 'אמא', aba2: 'אבא', ima: 'אמא', aba: 'אבא', ht1: 'שירה ואיתי', an1: 'שירה ואיתי', erk: 'שירה', erh: 'איתי', bt: 'מאיה', bm: 'איתן', gy: 'איתי', by2: 'משפחת לוי', gm: 'סבתא שרה', savta: 'סבתא שרה', mora: 'רונית', ganenet: 'רונית', melamed: 'הרב אליעזר' };
const like = (id) => LIKE[G[id].of ?? id] ?? 'מיכל';
const LINE = ['עדיין שולחים מזל טוב בהודעה?', 'ככה מאחלים ב-2027'], SOON = ['סתם בא לי להגיד', 'בקרוב כאן'];
/* סרטונים שמתחילים בחושך: כשהוילון נפתח הם מתחילים רגע לפני שהאור נדלק, בשניות */
const FROM = {};

const $ = (i) => document.getElementById(i), W = document.documentElement;
export function makeShop({ calm, who, setWho, buy, photo, nav, fix, invite }) {
  const V = $('shop'), C = V.classList; let cat = 0, now = null, T = [], cur = null, small = false, wide = 0, tall = 0, saying = LINE, home = {}, near = {}, shelf = {}, sc = null, main, up = false, awake = true, on = null, want = null;
  const playing = () => C.contains('play'), choosing = () => C.contains('kat'), get = (id) => ({ who: G[id].solo || G[id].self ? '' : who() || like(id), wishes: EX });
  const later = (f, ms) => T.push(setTimeout(f, calm ? 0 : ms)), clear = () => { T.forEach(clearTimeout); T = []; };
  const v = (k, x) => V.style.setProperty(k, x), box = (e, x, y, w, h) => Object.assign(e.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  const cam = (c) => { $('cam').style.transform = `translate(${c.x}px,${c.y}px) scale(${c.s})`; };

  /* החפצים */
  const objs = CATS.slice(0, 5).map((c, k) => {
    const b = document.createElement('button'), m = new Image(), t = document.createElement('b'), s = document.createElement('i');
    b.type = 'button'; b.className = 'obj'; m.alt = ''; m.draggable = false; t.textContent = c.n; b.append(s, m, t); b.onclick = () => (playing() ? me.close() : object(k)); $('counter').append(b); return b;
  });
  /* החדר: אחד לרוחב ואחד לגובה. כל אחד נטען רק כשצריך אותו */
  const pick = () => { const w = V.clientWidth, h = V.clientHeight; small = w < 600 || (w < 900 && h > w); return small && w / h < .64 ? SCENES.tall : SCENES.wide; };
  const load = (s) => (s.done ??= (async () => {
    const im = (src) => { const i = new Image(); i.src = src; return i.decode().then(() => i, () => i); }, [r, c] = await Promise.all([im(s.img.src), im(s.cloth.src), ...s.objs.map((o) => im(o.src))]);
    if (!s.cloth.crop) s.bad = c; else { const k = document.createElement('canvas'), q = s.hole, z = r.naturalWidth / s.img.w; k.width = q.w * z; k.height = q.h * z; k.getContext('2d').drawImage(r, (q.x + s.img.x) * z, (q.y + s.img.y) * z, k.width, k.height, 0, 0, k.width, k.height); s.bad = k; }
  })());
  function room(s) {
    if (sc === s) return; sc = s; const { hole: q, img } = s, u = q.h / BH, w = q.w / u;
    $('room').src = img.src; box($('room'), -img.x, -img.y, img.w, img.h); box($('hole'), q.x, q.y, q.w, q.h); $('hole').style.borderRadius = `${q.r}px ${q.r}px 0 0`;
    const vw = q.h * 9 / 16; box($('scr'), (q.w - vw) / 2, 0, vw, q.h); box($('glow'), q.x, q.y + q.h, q.w, s.front - q.y - q.h);
    v('--hw', q.w + 'px'); v('--hh', q.h + 'px'); v('--slide', q.w * (s.page ? .42 : .3) + 'px'); if (!cur) $('hL').firstChild.src = $('hR').firstChild.src = s.cloth.crop ? s.bad.toDataURL('image/jpeg', .9) : s.bad.src; cur?.dress(s.bad, w, w * (s.page ? .425 : .3), w * (s.page ? .45 : .325));
    objs.forEach((b, k) => { b.children[1].src = s.objs[k].src; });
  }
  /* היכן עומדת המצלמה, ואיפה עומד כל חפץ */
  async function fit() { const s = pick(); await load(s); if (s === pick()) lay(s); }
  function lay(s = sc) {
    const w = V.clientWidth, h = V.clientHeight, big = W.classList.contains('a-big') ? 1.15 : 1; if (!w) return; pick(); wide = w; tall = h; $('cam').classList.remove('go'); room(s);
    const { hole: q, frame, front, back, img } = sc, cx = q.x + q.w / 2, full = front - frame, min = Math.max(w / (2 * Math.min(cx + img.x, img.w - img.x - cx)), 0), low = h < 520, foot = $('line').offsetHeight + (low ? 34 : small ? 46 : 54);
    if (sc.page) { const s = Math.max(h / sc.page, min); home = { s, x: w / 2 - cx * s, y: Math.min(0, h - foot - 14 - front * s) }; }
    else if (small) { const top = 84, s = Math.max((h - top - foot) / full, min); home = { s, x: w / 2 - cx * s, y: top - frame * s }; }
    else { const top = low ? 62 : 90, s = Math.max((h - top - foot) / full, min); home = { s, x: w / 2 - cx * s, y: Math.min(h - foot - front * s, img.y * s) }; }
    const D = $('desk').style, N = $('names').offsetHeight || 84;
    if (small) {
      /* בטלפון הוילון תופס את כל הרוחב, והפרטים יושבים על חזית הדלפק */
      D.top = ''; const dh = $('desk').offsetHeight || 230; v('--dh', dh + 'px'); const z = Math.min((h - 22 - dh) / (q.y + q.h - frame), (w - 20) / (q.h * 9 / 16)); near = { s: z, x: w / 2 - cx * z, y: h - dh - (q.y + q.h) * z };
    } else {
      /* tight: מסך שאין בו מקום לקיר ליד הוילון, ולכן מתקרבים פחות */
      let z = Math.max((h - N - 16) / full, min * .6); const tight = (q.w + 48) * z + 427 > w; if (tight) z = Math.max(h / img.h, Math.min(z, (w - 316) / (q.w + 48)));
      const half = (q.w / 2 + 24) * z, reach = (cx + img.x) * z, vx = tight ? w - 20 - half : Math.min(reach, Math.max(w / 2, Math.min(w - 142 - half, w / 2 + 180))), dw = Math.max(272, Math.min(360, w * .22)), edge = vx - half;
      near = { s: z, x: vx - cx * z, y: Math.min(Math.max((tight ? 66 : 8) - frame * z, h - (img.h - img.y) * z), img.y * z) }; const L = Math.max(0, near.x - 152 * z), room4 = near.x + 152 * z - L, ok = room4 > 262, dd = ok ? Math.min(320, room4 - 40) : Math.max(192, Math.min(dw, edge - 36)); v('--dw', dd + 'px'); v('--dl', (ok ? L + (room4 - dd) / 2 : Math.max(14, (edge - dd) / 2)) + 'px');
      const free = near.y + (back - (low ? 0 : 122)) * z; D.top = Math.max(low ? 8 : 18, (free - $('desk').offsetHeight) / 2) + 'px';
    }
    /* עמוד הבחירה: מתקרבים עד שהבד ממלא את כל הרקע */
    { const z = Math.max(w / (q.w - 24), (h + 16) / (q.h - q.r)); shelf = { s: z, x: w / 2 - cx * z, y: h + 8 - (q.y + q.h) * z }; }
    /* החפצים עומדים על הדלפק. במסך צר הם מצטופפים וקטנים יחד */
    const seen = w / home.s, cell = small ? seen / 5 : sc.step, k = small ? Math.min(1, cell * .95 / sc.widest) : 1, room5 = Math.min(1, (seen - 60) / (sc.step * 5)), base = sc.base;
    const spots = objs.map((b, i) => {
      const o = sc.objs[i], x = small ? cx + (i - 2) * cell * .985 : cx + (o.cx - cx) * room5, iw = o.w * k, ih = o.h * k, bw = cell * (small ? .97 : .92), top = base - Math.max(150 * k, ih) - 14, m = b.children[1];
      box(b, 0, 0, bw, front + 58 / home.s - top); box(m, (bw - iw) / 2, base - ih - top + (o.dy ?? 0) * k, iw, ih); box(b.children[0], (bw - iw * .98) / 2, base - top - 15 * k, iw * .98, 24 * k);
      const t = b.children[2].style; t.top = front - top + (small ? 13 : 11) / home.s + 'px'; t.fontSize = (small ? 16 : Math.max(18, Math.min(23, w * .0155))) * (small ? 1 : big) / home.s + 'px'; b.style.transformOrigin = `50% ${base - top}px`; return { x: x - bw / 2, y: top, bw };
    });
    const side = small ? (56 - near.x) / near.s : ((parseFloat(V.style.getPropertyValue('--dl')) + parseFloat(V.style.getPropertyValue('--dw')) / 2) - near.x) / near.s;
    objs.forEach((b, i) => { const p = spots[i]; b.style.setProperty('--at', `translate(${p.x}px,${p.y}px)`); b.style.setProperty('--to', `translate(${side - p.bw / 2}px,${p.y}px)`); });
    v('--nt', near.y + front * near.s + 5 + 'px'); $('counter').style.setProperty('--px', 1 / home.s + 'px');
    cam(playing() ? near : choosing() ? shelf : home); cur?.size(Math.max(home.s, near.s, shelf.s) * q.h / BH * Math.min(devicePixelRatio || 1, 2)); say(saying); $('cam').offsetWidth; $('cam').classList.add('go'); main.paint();
  }
  /* המילים הרקומות על הוילון */
  function say(l) {
    saying = l; const u = sc.hole.h / BH, s = home.s * u, bw = sc.hole.w / u, w = V.clientWidth, fs = (small ? Math.min(36, w * .088) : Math.min(60, V.clientHeight * .074)) / s, free = Math.min(bw - (small ? 50 : 90), w / s - 44);
    const rows = small && l === LINE ? ['עדיין שולחים', 'מזל טוב בהודעה?', l[1]] : l, y0 = BH * (small ? .33 : .37);
    $('live').textContent = l === SOON ? l.join(' ') : ''; $('say').textContent = rows.join('\n'); $('say').style.cssText = `font:400 ${fs * u}px/1.32 Frank,serif;padding-top:${(y0 - fs) * u}px`;
    cur?.words((x) => { x.direction = 'rtl'; x.textAlign = 'center'; x.fillStyle = '#000'; rows.forEach((t, i) => { let f = fs; x.font = `400 ${f}px Frank`; while (x.measureText(t).width > free) x.font = `400 ${--f}px Frank`; x.fillText(t, bw / 2, y0 + i * fs * 1.32); }); });
  }
  /* מה שמסביב לסרטון הוא המשך רך של הסרטון עצמו, ולכן אין מסגרת. למטה: האור שלו על הדלפק */
  const air = $('air').getContext('2d'), lit = $('glow').getContext('2d'); let beat = 0;
  function breathe(n) {
    requestAnimationFrame(breathe); if (n - beat < 66 || !awake || !(playing() || C.contains('hold')) || document.hidden) return; beat = n;
    const src = main.el.classList.contains('run') && main.v.readyState > 1 ? main.v : main.im, c = $('air'), H = c.height, w = H * 9 / 16, X = (c.width - w) / 2; if (src === main.im && !src.naturalWidth) return;
    for (const i of [-2, 2, -1, 1, 0]) { air.save(); air.translate(X + i * w + (i % 2 ? w : 0), 0); if (i % 2) air.scale(-1, 1); air.drawImage(src, -.6, 0, w + 1.2, H); air.restore(); }
    const g = $('glow'); lit.save(); lit.translate(0, g.height); lit.scale(1, -1); lit.drawImage(c, 0, H * .62, c.width, H * .38, 0, 0, g.width, g.height); lit.restore();
  }

  /* עמוד הבחירה. למעלה כל השמחות, מתחתן הנושאים, ולכל נושא כותרת וכל הברכות שלו זו ליד זו */
  const pics = $('pics'), make = (t, o, ...kids) => { const e = Object.assign(document.createElement(t), o); e.append(...kids); return e; }, sum = (n, one, many) => (n === 1 ? one : n + ' ' + many);
  const picture = (src, eager) => { const m = make('img', { alt: '', draggable: false, loading: eager ? 'eager' : 'lazy', width: 540, height: 675 }); m.onload = () => m.classList.add('ok'); m.src = src; if (m.complete) m.classList.add('ok'); return m; };
  const face = (c, id) => (c.inv ? `a/h/${id}.jpg` : `a/p/${id}.webp`), tab = (k, topic = -1) => { if (k === cat) return jump(topic); nav('@' + k, 'swap'); choose(k, shelf, topic); };
  $('kg').append(...TABS.map((k) => { const b = make('button', { type: 'button', textContent: CATS[k].n, onclick: () => tab(k) }); b.dataset.k = k; return b; }));
  function jump(i) { const e = i < 0 ? null : pics.querySelectorAll('.sub')[i]; pics.scrollTo({ top: e ? e.getBoundingClientRect().top - pics.getBoundingClientRect().top + pics.scrollTop - 14 : 0, behavior: calm ? 'auto' : 'smooth' }); if (e) e.querySelector('button').focus({ preventScroll: true }); }
  function fill() {
    const c = CATS[cat]; let seen = 0; pics.dataset.c = cat; $('kt').textContent = c.hub ? 'כל הברכות לפי נושא' : c.inv ? 'הזמנות מונפשות' : c.n;
    [...$('kg').children].forEach((b) => b.setAttribute('aria-pressed', +b.dataset.k === cat));
    if (c.hub) {
      $('kc').textContent = 'בוחרים נושא, ורואים את כל הברכות שלו'; $('ks').hidden = true; pics.classList.add('hub');
      $('kl').replaceChildren(...[0, 1, 2, 3, 5].map((k) => make('section', { className: 'sub' }, make('h3', { textContent: CATS[k].inv ? 'הזמנות מונפשות' : CATS[k].n }), make('ul', {}, ...CATS[k].g.map(([t, l], i) => { const ids = Object.keys(l); return make('li', {}, make('button', { type: 'button', onclick: () => choosing() && tab(k, i) }, picture(face(CATS[k], ids[0]), seen++ < 9), make('b', { textContent: t }), make('span', { textContent: CATS[k].inv ? sum(ids.length, 'הזמנה אחת', 'הזמנות') : sum(ids.length, 'ברכה אחת', 'ברכות') }))); })))));
      return;
    }
    pics.classList.remove('hub'); $('kc').textContent = c.inv ? 'סרט קצר עם סיפור, ובסופו השם, התאריך והמקום שלכם' : 'נוגעים בברכה, והווילון נפתח';
    $('ks').hidden = false; $('ks').replaceChildren(...c.g.map(([t, l], i) => { const n = Object.keys(l).length, b = make('button', { type: 'button', onclick: () => jump(i) }, t + ' ', make('i', { textContent: n })); return b; }));
    $('kl').replaceChildren(...c.g.map(([t, l, full]) => { const ids = Object.keys(l); return make('section', { className: 'sub' }, make('h3', { textContent: full ?? t }), make('ul', {}, ...ids.map((id) => { const li = make('li', {}), b = make('button', { type: 'button' }, picture(face(c, id), seen++ < 6), make('b', { textContent: l[id] })); b.dataset.id = id; b.onclick = () => { if (!choosing()) return; if (c.inv) return invite(id); pics.querySelector('.sel')?.classList.remove('sel'); li.classList.add('sel'); nav(id); show(id); }; li.append(b); return li; }))); }));
  }
  const lost = () => { const e = document.activeElement; return e === document.body || (V.contains(e) && getComputedStyle(e).visibility === 'hidden'); }, focusTo = (e, ms) => later(() => { if (e.isConnected && lost()) e.focus({ preventScroll: true }); }, ms);
  function choose(k, from = home, topic = -1) {
    const was = now; if (cat !== k || pics.dataset.c !== String(k)) { cat = k; fill(); pics.scrollTop = 0; } pics.querySelector('.sel')?.classList.remove('sel'); say([]); now = null; lay(); cam(from); $('cam').offsetWidth; C.add('kat'); C.remove('play', 'turn'); cam(shelf);
    const b = was && pics.querySelector(`[data-id="${was}"]`); if (b) { const x = b.getBoundingClientRect(), y = pics.getBoundingClientRect(); if (x.top < y.top || x.bottom > y.bottom) pics.scrollBy({ top: x.top - y.top - 90, behavior: 'instant' }); } if (topic >= 0) jump(topic); else focusTo(b || $('kt'), 1300);
  }

  /* שתי שורות דקות על חזית הדלפק: למי הברכה, ואיזו ברכה */
  const line = (text, go) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = go; return b; };
  const has = (id) => CATS[cat].g.findIndex(([, l]) => id in l);
  function names(id) {
    const g = CATS[cat].g, k = has(id), go = (x) => () => x !== now && turn(x);
    if ($('grp').dataset.c !== String(cat)) { $('grp').dataset.c = cat; $('grp').replaceChildren(...g.map(([t, l]) => line(t, () => { if (!(now in l)) turn(Object.keys(l)[0]); }))); $('grp').scrollLeft = 0; }
    [...$('grp').children].forEach((b, i) => { b.setAttribute('aria-current', i === k); if (i === k && small) { const p = $('grp'); p.scrollTo({ left: b.offsetLeft - (p.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); } });
    $('lst').replaceChildren(...Object.entries(g[k][1]).map(([x, n]) => { const b = line(n, go(x)); b.dataset.id = x; b.setAttribute('aria-current', x === id); return b; }));
  }
  function show(id, quiet) {
    const picked = choosing(); clear(); now = id; main.stop(); main.set(id); if (!quiet) { main.v.muted = true; main.v.play().then(() => { if (!main.intro) main.v.pause(); }).catch(() => {}); }
    const g = G[id], ph = id === 'photo', mute = !!(g.solo || g.self); $('nm').textContent = nameOf(id); { const [t, l, full] = CATS[inCat(id)].g.find(([, l]) => id in l), a = Object.keys(l); $('tp').textContent = (full ?? t) + (a.length > 1 ? `, ${a.indexOf(id) + 1} מתוך ${a.length}` : ''); } $('pr').textContent = `${g.price} ₪`; $('hn').value = who(); $('hn').placeholder = like(id); $('hl').hidden = mute; $('live').textContent = nameOf(id);
    $('buy').hidden = ph; $('ask').hidden = !ph; $('fix').href = fix(id); $('buy').textContent = 'לכתוב ברכה כזאת'; $('again').textContent = quiet ? 'לראות את הברכה' : 'לראות שוב';
    names(id); objs.forEach((b, k) => { b.classList.toggle('on', k === cat); b.setAttribute('aria-label', k === cat ? CATS[k].n + ', לכל הברכות' : CATS[k].n); });
    say([]); C.remove('turn', 'hold'); if (picked) { lay(); $('cam').offsetWidth; C.remove('kat'); C.add('play'); } else { C.add('play'); lay(); } cam(near); /* הוילון נפתח רק כשהסרטון כבר מוכן, אחרת מציץ הסוף שלו */
    const t0 = performance.now(), wait = () => { if (!quiet && !main.el.classList.contains('run') && performance.now() - t0 < 2500) return T.push(setTimeout(wait, 40)); main.paint(); cur?.go(1); if (!quiet) { if (FROM[id]) main.v.currentTime = FROM[id]; later(() => { main.whole(); if (FROM[id]) main.v.currentTime = FROM[id]; }, 700); } };
    later(wait, picked ? 900 : 260); if (!quiet) later(() => { if (lost()) $('back').focus({ preventScroll: true }); }, 1500);
  }
  /* הוילון נסגר לאט על הסרטון. stay: נשארים קרוב, כי מיד נפתחת הברכה הבאה */
  function shut(words, stay) {
    clear(); main.hush(); for (let i = 1; i <= 10; i++) T.push(setTimeout(() => { main.v.volume = 1 - i / 10; if (i === 10) { main.v.muted = true; main.v.volume = 1; } }, i * 55)); say(words); cur?.go(0, 2.1); C.add('hold'); later(() => { main.stop(); C.remove('hold'); }, 2600);
    if (stay) C.add('turn'); else { cam(home); C.remove('play', 'turn'); now = null; const k = cat; objs[k].setAttribute('aria-label', CATS[k].n); if (V.contains(document.activeElement)) setTimeout(() => { if (!playing()) objs[k].focus({ preventScroll: true }); }, calm ? 90 : 1500); }
  }
  /* מהברכה הפתוחה חזרה לתמונות: הוילון נסגר, ומתקרבים לדלפק */
  function toPics() { const id = now, k = cat; shut([], true); now = id; choose(k, near); }
  function toShop() { if (playing()) return shut(LINE); clear(); now = null; say(LINE); C.remove('hold'); cam(shelf); $('cam').offsetWidth; C.remove('kat'); cam(home); focusTo(objs[cat] ?? objs[0], 1500); }
  const turn = (id) => { nav(id, 'swap'); $('live').textContent = ''; shut([], true); now = id; later(() => show(id), 2650); };
  function object(k) { if (all(CATS[k]).length) { nav('@' + k); clear(); C.remove('hold'); return choose(k); } if (saying !== SOON) say(SOON); }
  const step = (d) => { const l = all(CATS[cat]); turn(l[(l.indexOf(now) + d + l.length) % l.length]); };
  $('prev').onclick = () => step(-1); $('next').onclick = () => step(1); $('back').onclick = $('kb').onclick = () => me.close(); $('again').onclick = () => { $('again').textContent = 'לראות שוב'; main.whole(); };
  $('buy').onclick = () => buy(now); $('ask').href = photo;
  $('hn').oninput = () => { setWho($('hn').value.trimStart()); main.paint(); }; $('hn').onkeydown = (e) => { if (e.key === 'Enter') $('hn').blur(); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && awake && (playing() || choosing()) && !document.querySelector('dialog[open]') && $('accp').hidden) me.close(); });

  const begin = async () => {
    main = new Player($('scr'), 'bday2', get, { w: 720 });
    await Promise.all([load(pick()), document.fonts.load('400 40px Frank', 'אבג'), document.fonts.load('400 40px Frank', '2027')]);
    try { cur = new Curtain(document.querySelector('.cloth'), { still: calm, no: /nogl/.test(location.search) }); if (!cur.g) cur = null; } catch (e) { console.log('וילון', e.message); cur = null; }
    if (!cur) C.add('flat'); up = true; sc = null; lay(pick()); if (cur) cur.off = !awake; requestAnimationFrame(breathe);
    /* מקלדת של טלפון לא מזיזה את החנות */
    addEventListener('resize', () => { if (awake && (document.activeElement !== $('hn') || V.clientWidth !== wide) && (V.clientWidth !== wide || V.clientHeight !== tall)) fit(); }); $('hn').onblur = () => setTimeout(() => { if (awake && (V.clientWidth !== wide || V.clientHeight !== tall)) fit(); }, 250);
    /* גללו למטה: הסרטון והבד עוצרים, וממשיכים כשחוזרים */
    new IntersectionObserver(([e]) => { const s = e.isIntersecting; if (cur) cur.off = !s; if (!playing()) return; if (!s) { main.hush(); main.v.pause(); } else if (main.intro) main.play(); }, { threshold: .05 }).observe(V);
    ready.then(() => main.paint()); C.add('in');
  };
  const me = {
    get id() { return now; }, get playing() { return playing(); },
    /* נכנסים לדף הבית. id: הברכה שבקישור, אם יש */
    async wake(id) {
      awake = true; want = id ?? null; on ??= begin(); await on; if (!awake) return; if (cur) cur.off = false; if (V.clientWidth !== wide || V.clientHeight !== tall) await fit();
      if (want !== (id ?? null)) return; if (!id) { if (playing() || choosing()) toShop(); return; } if (id === now && playing()) return main.paint();
      if (id[0] === '@') { const k = +id.slice(1); if (playing() && k === cat) return toPics(); if (choosing() && k === cat) return; if (playing()) { shut(LINE); now = null; } return choose(k, choosing() ? shelf : home); }
      if (playing()) { const k = inCat(id); if (k === cat) { shut([], true); now = id; return later(() => show(id), 2650); } shut(LINE); }
      cat = inCat(id); show(id, !navigator.userActivation?.hasBeenActive);
    },
    sleep() { awake = false; if (!up) return; clear(); if (cur) cur.off = true; main.stop(); if (playing() || choosing()) { C.remove('play', 'turn', 'hold', 'kat'); cur?.go(0, .01); cam(home); now = null; } },
    close() { if (playing()) { if (!nav('@' + cat, 'up')) toPics(); } else if (choosing() && !nav(null, 'up')) toShop(); }, paint() { if (up) { $('hn').value = who(); main.paint(); } }, redo() { if (up) lay(); },
  };
  return me;
}
