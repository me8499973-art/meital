/* החנות: בוטיק, וילון לבן בתוך קשת, וחמישה חפצים על עמודי אבן. כל חפץ הוא שמחה.
   נוגעים בחפץ: נכנסים לפינה של השמחה, וכל הברכות שלה עומדות שם על מדפים, עם שם מתחת לכל אחת.
   נוגעים בתמונה: הוילון נאסף, והברכה ממלאת את כל מה שביניהם.
   החדר נטען רק כשנכנסים לדף הבית, ולא בדף ההזמנה או בדף של מי שקיבל ברכה. */
import { G, Player, ready } from './greet.js';
import { Curtain, BH } from './curtain.js';
import { SCENES } from './scenes.js';
import { makeOlam } from './olam.js';
/* חמש השמחות. בכל אחת קבוצות, ובכל קבוצה הברכות שלה והשם של כל אחת. הברכה הראשונה היא זו שנפתחת */
export const CATS = [
  { key: 'yomhuledet', n: 'יום הולדת', g: [['לכל גיל', { bday2: 'מגדל המקרונים', bday3: 'הקטנוע', bday: 'עוגת העננים', bday4: 'קרמל ופופקורן' }, 'יום הולדת לכל גיל'], ['לאמא', { ima2: 'עוגת הוורדים', ima: 'בריכת הנרות' }, 'יום הולדת לאמא'], ['לאבא', { aba2: 'עוגת הזהב', aba: 'שעון הזהב' }, 'יום הולדת לאבא'], ['לסבתא', { gm: 'העץ של סבתא', gm2: 'ציור בצבעי מים' }, 'יום הולדת לסבתא']] },
  { key: 'yoledet', n: 'לידה', g: [['לנסיכה', { girl: 'קופסה לנסיכה', girl2: 'העגלה הפורחת' }, 'מזל טוב לנסיכה'], ['לנסיך', { boy: 'קופסה לנסיך', boy2: 'הספן הקטן' }, 'מזל טוב לנסיך'], ['לתאומים', { twins2: 'הנדנדה על הירח', twins: 'משלוח כפול' }, 'מזל טוב לתאומים'], ['מכל החברות', { friends2: 'כדור פורח מכל חברה', friends: 'בלון מכל חברה' }, 'מזל טוב מכל החברות'], ['ליולדת', { globe2: 'תיבת הנגינה', globe: 'כדור הזכוכית', beged: 'בגדי התינוק', toys: 'הצעצועים מחכים לה', toys2: 'רכבת הברוכים הבאים', photo: 'ציור מהתמונה שלה' }, 'מזל טוב ליולדת'], ['עדכון ממנה', { update: 'העדכון של היולדת', update2: 'השמיכה הנסרגת' }, 'היולדת מעדכנת'], ['לסבתא הטרייה', { savta: 'הדובי עם הלב', savta2: 'הנעליים הקטנות' }, 'מזל טוב לסבתא']] },
  { key: 'smahot', n: 'שמחות', g: [['אירוסין', { erk2: 'הזר, לכלה', erk: 'הטבעת, לכלה', erh: 'הקופסה, לחתן', erh2: 'העוגה, לחתן' }], ['חתונה', { ht1: 'החופה', ht2: 'מכונית החתונה' }], ['יום נישואין', { an1: 'אופניים לשניים', an2: 'ארוחת בוקר לשניים' }], ['בת מצווה', { bt2: 'המדרגות', bt: 'הכתר' }], ['בר מצווה', { bm2: 'הבמה', bm: 'חדר ההלבשה' }]] },
  { key: 'ihulim', n: 'איחולים', g: [['שבת שלום', { sh1: 'השכונה מדליקה אור', sh2: 'כתוב בקמח', sh3: 'זר ליד הדלת', sh4: 'השולחן ערוך' }, 'שבת שלום'], ['בית חדש', { by1: 'בית בתוך ארגז', by2: 'הדלת' }], ['תודה', { mora: 'הלוח, למורה', mo2: 'הילקוט, למורה', ganenet: 'כפות הידיים, לגננת', gn2: 'התהלוכה, לגננת', melamed: 'האות א, למלמד', ml2: 'אותיות וממתקים, למלמד' }], ['החלמה מהירה', { heal2: 'קופסת עזרה ראשונה', heal: 'הזר שנפתח' }], ['שנה טובה', { card3: 'תיבת הדואר', card: 'היונים', card2: 'הכרטיס שנפתח' }], ['הרמת כוסית', { toast: 'הבקבוק', toast2: 'לחיים' }], ['חופשה נעימה', { hf1: 'כביש החוף', hf2: 'המזוודה' }], ['גיוס', { gy2: 'הכביסה של הבית', gy: 'התיק הארוז' }]] },
  { key: 'stam', n: 'סתם בא לי', g: [['סתם בא לי', { st1: 'הקפה מחכה לך', st2: 'הלב שרץ אליך', st3: 'הגרב שחיפש זוג', st4: 'המטרייה' }, 'סיפור קטן, בלי שום סיבה']] },
  /* שני עמודים שאין להם חפץ על הדלפק: ההזמנות, וכל הנושאים יחד */
  { key: 'hazmana', n: 'הזמנות', inv: true, g: [
    ['הזמנות מונפשות', { zh1: 'גן הוורדים', zh2: 'חתונה מול הים', zer: 'הטבעת והפריחה', zbt: 'הכתר והפיות', zbm: 'הפנסים והזית', zbr: 'הקישוטים הסרוגים', zy1: 'הבלונים', zy2: 'ערב של אורות' }, 'הזמנות מונפשות', 'השם, התאריך והמקום במרכז, והקישוט זז מסביב'],
    ['הזמנות עם סיפור', { ner: 'הנר מתעצבן', mak: 'מי אכל את העוגה?', shh: 'מסיבת הפתעה', bar: 'אבא הבטיח לדבר קצר', bri: 'החסידה סיימה משמרת' }, 'הזמנות עם סיפור', 'סרט קצר ומצחיק, ובסופו השם, התאריך והמקום']] },
  { key: 'hakol', n: 'הכול', hub: true, g: [] }];
export const HUB = 6; const TABS = [6, 0, 1, 2, 3, 4, 5];
/* לאיזו שמחה כל הזמנה */
export const SIMHA = { zh1: 'חתונה', zh2: 'חתונה', zer: 'אירוסין', zbt: 'בת מצווה', zbm: 'בר מצווה', zbr: 'ברית', zy1: 'יום הולדת לילדים', zy2: 'יום הולדת למבוגרים', ner: 'יום הולדת לילדים', mak: 'יום הולדת לילדים', shh: 'יום הולדת למבוגרים', bar: 'בר מצווה', bri: 'ברית' };
/* המחיר של קבוצת הזמנות, מתוך המחירון שב-greet.js */
export const priceOf = (l) => G[Object.keys(l)[0]].price + '\u00a0₪, תשלום חד-פעמי';
/* הכפתור שבו הלקוח מעצב לבד, ומתחתיו מה אפשר לשנות */
export const ITZ = 'צבעים, גופן ונצנצים', itzBtn = (b, name) => { b.append(Object.assign(document.createElement('span'), { textContent: 'לעצב לבד' }), ' ', Object.assign(document.createElement('small'), { textContent: ITZ })); b.setAttribute('aria-label', `לעצב לבד ${ITZ}: ${name}`); return b; };
const all = (c) => c.g.flatMap(([, l]) => Object.keys(l));
export const inCat = (id) => CATS.findIndex((c) => c.g.some(([, l]) => id in l)), nameOf = (id) => CATS[inCat(id)]?.g.find(([, l]) => id in l)[1][id];
/* ציור מתמונה: מזמינים אותו בהודעה, כי צריך לשלוח תמונה. כאן הוא רק מוצג */
G.photo = { name: 'ציור מהתמונה שלה', who: 'שולחים לנו תמונה', price: 90, text: 1e4, ink: [0, 1], self: true, lines: () => [{}] };
/* מילים ושמות לדוגמה, עד שכותבים שם אמיתי */
export const EX = [{ n: 'דנה', t: 'המון נחת' }, { n: 'שירה', t: 'חיבוק ענק' }, { n: 'רונית', t: 'לישון כשאפשר' }, { n: 'יעל', t: 'מתגעגעות' }];
export const LIKE = { sh1: 'סבתא', sh2: 'אמא', sh3: 'נועה', sh4: 'משפחת לביא', st1: 'נועה', st2: 'נועה', st3: 'נועה', st4: 'נועה', ima2: 'אמא', aba2: 'אבא', ima: 'אמא', aba: 'אבא', ht1: 'שירה ואיתי', an1: 'שירה ואיתי', erk: 'שירה', erh: 'איתי', bt: 'מאיה', bm: 'איתן', gy: 'איתי', by2: 'משפחת לוי', gm: 'סבתא שרה', savta: 'סבתא שרה', mora: 'רונית', ganenet: 'רונית', melamed: 'הרב אליעזר' };
const like = (id) => LIKE[G[id].of ?? id] ?? 'מיכל';
const LINE = ['עדיין שולחים מזל טוב בהודעה?', 'ככה מאחלים ב-2027'], SOON = ['סתם בא לי להגיד', 'בקרוב כאן'];
/* סרטונים שמתחילים בחושך: כשהוילון נפתח הם מתחילים רגע לפני שהאור נדלק, בשניות */
const FROM = {};

const $ = (i) => document.getElementById(i), W = document.documentElement;
export function makeShop({ calm, who, setWho, buy, photo, nav, fix, record, design, gir }) {
  const inv = (id) => !!G[id]?.inv;
  const V = $('shop'), C = V.classList; let cat = 0, now = null, T = [], cur = null, small = false, wide = 0, tall = 0, saying = LINE, home = {}, near = {}, shelf = {}, sc = null, main, up = false, awake = true, on = null, want = null, olam = null, kept = false;
  const playing = () => C.contains('play'), choosing = () => C.contains('kat'), get = (id) => ({ who: G[id].solo || G[id].self ? '' : who() || like(id), wishes: EX, f: gir.f(id) });
  const later = (f, ms) => T.push(setTimeout(f, calm ? 0 : ms)), clear = () => { T.forEach(clearTimeout); T = []; };
  const v = (k, x) => V.style.setProperty(k, x), box = (e, x, y, w, h) => Object.assign(e.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  /* עם החדר החדש הוילון כבר עומד במקומו מאחורי הדף, ולכן שום דבר לא מתקרב לעיניים */
  const cam = (c) => { if (olam) c = near; $('cam').style.transform = `translate(${c.x}px,${c.y}px) scale(${c.s})`; };

  /* החפצים */
  const objs = CATS.slice(0, 5).map((c, k) => {
    const b = document.createElement('button'), m = new Image(), t = document.createElement('b'), s = document.createElement('i');
    b.type = 'button'; b.className = 'obj'; m.alt = ''; m.draggable = false; t.textContent = c.n; b.append(s, m, t); b.onclick = () => (playing() ? me.close() : object(k)); $('counter').append(b); return b;
  });
  /* החדר: אחד לרוחב ואחד לגובה. כל אחד נטען רק כשצריך אותו */
  const pick = () => { const w = V.clientWidth, h = V.clientHeight; small = w < 600 || (w < 900 && h > w); return small && w / h < .95 ? SCENES.tall : SCENES.wide; };
  const load = (s) => (s.done ??= (async () => {
    const im = (src) => { const i = new Image(); i.src = src; return i.decode().then(() => i, () => i); }, [r, c] = await Promise.all([im(s.img.src), im(s.cloth.src), s.fg && im(s.fg.src), ...s.objs.map((o) => im(o.src))]);
    if (!s.cloth.crop) s.bad = c; else { const k = document.createElement('canvas'), q = s.hole, z = r.naturalWidth / s.img.w; k.width = q.w * z; k.height = q.h * z; k.getContext('2d').drawImage(r, (q.x + s.img.x) * z, (q.y + s.img.y) * z, k.width, k.height, 0, 0, k.width, k.height); s.bad = k; }
  })());
  function room(s) {
    if (sc === s) return; sc = s; const { hole: q, img } = s, u = q.h / BH, w = q.w / u;
    $('room').src = img.src; box($('room'), -img.x, -img.y, img.w, img.h); $('fg').hidden = !s.fg; if (s.fg) { $('fg').src = s.fg.src; box($('fg'), s.fg.x, s.fg.y, s.fg.w, s.fg.h); } box($('hole'), q.x, q.y, q.w, q.h); $('hole').style.borderRadius = `${q.r}px ${q.r}px 0 0`;
    const vh = Math.min(q.h, q.w * .94 * 16 / 9), vw = vh * 9 / 16; box($('scr'), (q.w - vw) / 2, q.h - vh, vw, vh); $('scr').classList.toggle('soft', vh < q.h); /* בקשת הצרה של הטלפון רואים את כל רוחב הסרטון, והכותרת לא נחתכת */ box($('glow'), q.x, q.y + q.h, q.w, q.h * .16);
    v('--hw', q.w + 'px'); v('--hh', q.h + 'px'); v('--slide', q.w * (s.page ? .47 : .3) + 'px'); if (!cur) $('hL').firstChild.src = $('hR').firstChild.src = s.cloth.crop ? s.bad.toDataURL('image/jpeg', .9) : s.bad.src; cur?.dress(s.bad, w, w * (s.page ? .47 : .3), w * (s.page ? .485 : .325));
    objs.forEach((b, k) => { b.children[1].src = s.objs[k].src; });
  }
  /* היכן עומדת המצלמה, ואיפה עומד כל חפץ */
  async function fit() { const s = pick(); await load(s); if (s === pick()) lay(s); }
  function lay(s = sc) {
    const w = V.clientWidth, h = V.clientHeight, big = W.classList.contains('a-big') ? 1.15 : 1; if (!w) return; pick(); wide = w; tall = h; $('cam').classList.remove('go'); room(s);
    const { hole: q, frame, front, img } = sc, cx = q.x + q.w / 2, full = front - frame, min = Math.max(w / (2 * Math.min(cx + img.x, img.w - img.x - cx)), 0), low = h < 520, foot = $('line').offsetHeight - parseFloat(getComputedStyle($('line')).paddingTop) + (low ? 34 : small ? 42 : 50);
    const fits = (w - (small ? 4 : 40)) / sc.span; if (sc.page) { const s = Math.min(Math.max(h / sc.page, min), Math.max(fits, w / img.w)); home = { s, x: w / 2 - cx * s, y: Math.min(0, h - foot - 14 - front * s) }; }
    else if (small) { const top = 84, s = Math.max(Math.min((h - top - foot) / full, fits), min); home = { s, x: w / 2 - cx * s, y: top - frame * s }; }
    else { const top = low ? 62 : 90, s = Math.max(Math.min((h - top - foot) / full, fits), min); home = { s, x: w / 2 - cx * s, y: Math.min(h - foot - front * s, img.y * s) }; }
    const D = $('desk').style, N = $('names').offsetHeight || 84;
    if (small) {
      /* בטלפון הוילון תופס את כל הרוחב, והפרטים יושבים על חזית הדלפק */
      D.top = ''; const dh = $('desk').offsetHeight || 230; v('--dh', dh + 'px'); const z = Math.min((h - 22 - dh) / (q.y + q.h - frame), (w - 20) / (q.h * 9 / 16)); near = { s: z, x: w / 2 - cx * z, y: h - dh - (q.y + q.h) * z };
    } else {
      /* tight: מסך שאין בו מקום לקיר ליד הוילון, ולכן מתקרבים פחות */
      let z = Math.max((h - N - 20) / (sc.names - q.y + 12), min * .6); const tight = (q.w + 48) * z + 427 > w; if (tight) z = Math.max(h / img.h, Math.min(z, (w - 316) / (q.w + 48)));
      const half = (q.w / 2 + 24) * z, reach = (cx + img.x) * z, vx = tight ? w - 20 - half : Math.min(reach, Math.max(w / 2, Math.min(w - 142 - half, w / 2 + 180))), dw = Math.max(272, Math.min(360, w * .22)), edge = vx - half;
      near = { s: z, x: vx - cx * z, y: Math.min(Math.max((tight ? 66 : 14) - q.y * z, h - (img.h - img.y) * z), img.y * z) }; const dd = Math.max(200, Math.min(dw, edge - 28)); v('--dw', dd + 'px'); v('--dl', Math.max(12, (edge - dd) / 2) + 'px');
      D.top = Math.max(low ? 6 : 16, (h - (low ? 0 : N) - $('desk').offsetHeight) / 2) + 'px';
    }
    /* הדרך לפינה: מתקרבים לחפץ שנגעו בו, ומשם הפינה שלו ממלאת את המסך */
    { const o = sc.objs[cat], z = home.s * 1.7, X = o ? o.cx : cx, Y = o ? sc.base - 40 : q.y + q.h / 2; shelf = { s: z, x: Math.min(-img.x * z, Math.max(w - (img.w - img.x) * z, w / 2 - X * z)), y: Math.min(0, Math.max(h - (img.h - img.y) * z, h * .55 - Y * z)) }; }
    /* החפצים עומדים על הדלפק. במסך צר הם מצטופפים וקטנים יחד */
    const cell = sc.step, base = sc.base;
    if (olam) olam.size(); else {
    const spots = objs.map((b, i) => {
      const o = sc.objs[i], x = o.cx, iw = o.w, ih = o.h, bw = cell * .97, top = base - ih - 14, m = b.children[1];
      box(b, 0, 0, bw, front + 58 / home.s - top); box(m, (bw - iw) / 2, base - ih - top, iw, ih); box(b.children[0], (bw - iw * .9) / 2, base - top - iw * .1, iw * .9, iw * .15);
      const t = b.children[2].style; t.top = front - top + (small ? 6 : 7) / home.s + 'px'; t.fontSize = (small ? 16 : Math.max(18, Math.min(23, w * .0155))) * (small ? 1 : big) / home.s + 'px'; b.style.transformOrigin = `50% ${base - top}px`; return { x: x - bw / 2, y: top, bw };
    });
    const side = small ? (56 - near.x) / near.s : ((parseFloat(V.style.getPropertyValue('--dl')) + parseFloat(V.style.getPropertyValue('--dw')) / 2) - near.x) / near.s;
    objs.forEach((b, i) => { const p = spots[i]; b.style.setProperty('--at', `translate(${p.x}px,${p.y}px)`); b.style.setProperty('--to', `translate(${side - p.bw / 2}px,${p.y}px)`); }); }
    v('--nt', near.y + sc.names * near.s + 4 + 'px'); $('counter').style.setProperty('--px', 1 / home.s + 'px');
    cam(playing() ? near : choosing() ? shelf : home); cur?.size(Math.max(home.s, near.s, shelf.s) * q.h / BH * Math.min(devicePixelRatio || 1, 2)); say(saying); $('cam').offsetWidth; $('cam').classList.add('go'); main.paint();
  }
  /* המילים הרקומות על הוילון */
  function say(l) {
    saying = l; const u = sc.hole.h / BH, s = home.s * u, bw = sc.hole.w / u, w = V.clientWidth, fs = (small ? Math.min(34, w * .076) : Math.min(58, V.clientHeight * .058)) / s, free = Math.min(bw - (small ? 50 : 90), w / s - 44);
    const rows = l !== LINE ? l : sc.page ? ['עדיין שולחים', 'מזל טוב', 'בהודעה?', 'ככה מאחלים', 'ב-2027'] : ['עדיין שולחים', 'מזל טוב בהודעה?', l[1]], y0 = BH * (sc.page ? .27 : .25);
    $('live').textContent = l === SOON ? l.join(' ') : ''; $('say').textContent = rows.join('\n'); $('say').style.cssText = `font:400 ${fs * u}px/1.32 Frank,serif;padding-top:${(y0 - fs) * u}px`;
    cur?.words((x) => { x.direction = 'rtl'; x.textAlign = 'center'; x.fillStyle = '#000'; let f = fs; for (const t of rows) { x.font = `400 ${f}px Frank`; while (x.measureText(t).width > free) x.font = `400 ${--f}px Frank`; } rows.forEach((t, i) => x.fillText(t, bw / 2, y0 + i * f * 1.32)); });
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
  pics.addEventListener('scroll', () => { $('pina').style.translate = small ? `0 ${-pics.scrollTop}px` : ''; }, { passive: true }); /* בטלפון הפינה נגללת יחד עם הברכות */
  const picture = (src, eager) => { const m = make('img', { alt: '', draggable: false, loading: eager ? 'eager' : 'lazy', width: 540, height: 675 }); m.onload = () => m.classList.add('ok'); m.src = src; if (m.complete) m.classList.add('ok'); return m; };
  const face = (c, id) => (c.inv ? gir.face(id) : `a/p/${id}.webp`), tab = (k, topic = -1) => { if (k === cat) return jump(topic); nav('@' + k, 'swap'); choose(k, shelf, topic); };
  $('kg').append(...TABS.map((k) => { const b = make('button', { type: 'button', textContent: CATS[k].n, onclick: () => tab(k) }); b.dataset.k = k; return b; }));
  /* בכל רגע רואים נושא אחד, עם כל הברכות שלו. הנושאים האחרים מחכים בכפתורים שמעליו */
  let onTopic = 0; const topicOf = (c, id) => c.g.findIndex((g) => id in g[1]);
  function jump(i) { if (i >= 0 && i !== onTopic) fill(i); pics.scrollTop = 0; if (i >= 0) $('kl').querySelector('button')?.focus({ preventScroll: true }); }
  /* הגודל של התמונות נבחר כך שכל הנושא נכנס במסך, בלי תמונה חתוכה למטה. כשאין מספיק מקום נשאר הגודל הרגיל, וגוללים */
  function midot() {
    const l = $('kl'), a = [...l.querySelectorAll('li')], h = CATS[cat].hub; l.style.removeProperty('--cw'); if (h || !a.length) return;
    for (let again = 0; again < 3; again++) { const W = l.clientWidth, p = pics.getBoundingClientRect(), H = p.bottom - l.querySelector('ul').getBoundingClientRect().top - pics.scrollTop - (small ? 78 : 30), one = a[0].querySelector('img'), side = a[0].offsetWidth - one.offsetWidth + 2, low = Math.max(...a.map((e) => e.offsetHeight - one.offsetHeight)), n = a.length; if (!one.offsetWidth) return;
    let best = 0; for (let c = 1; c <= n; c++) { const rows = Math.ceil(n / c); best = Math.max(best, Math.min(small ? 210 : innerWidth >= 1500 ? 300 : 260, Math.floor(W / c) - side, ((H - (rows - 1) * 22) / rows - low) * .8)); }
    if (best >= (small ? 112 : 104)) l.style.setProperty('--cw', Math.floor(best) + 'px'); else { l.style.removeProperty('--cw'); return; } }
  }
  function fill(t = 0) {
    const c = CATS[cat]; let seen = 0; onTopic = t; $('kat').style.setProperty('--pina', `url(a/pina-${c.hub ? 'hakol' : c.key}.webp)`); pics.dataset.c = cat; $('kt').textContent = c.hub ? 'כל הברכות לפי נושא' : c.n;
    [...$('kg').children].forEach((b) => b.setAttribute('aria-pressed', +b.dataset.k === cat));
    if (c.hub) {
      $('kc').textContent = 'בוחרים נושא, ורואים את כל הברכות שלו'; $('ks').hidden = true; pics.classList.add('hub'); midot();
      $('kl').replaceChildren(...[0, 1, 2, 3, 5].map((k) => make('section', { className: 'sub' }, make('h3', { textContent: CATS[k].n }), make('ul', {}, ...CATS[k].g.map(([t, l], i) => { const ids = Object.keys(l); return make('li', {}, make('button', { type: 'button', onclick: () => choosing() && tab(k, i) }, picture(face(CATS[k], ids[0]), seen++ < 9), make('b', { textContent: t }), make('span', { textContent: CATS[k].inv ? sum(ids.length, 'הזמנה אחת', 'הזמנות') : sum(ids.length, 'ברכה אחת', 'ברכות') }))); })))));
      return;
    }
    pics.classList.remove('hub'); $('kc').textContent = c.inv ? `${c.g[t][3]}. ${priceOf(c.g[t][1])}` : 'נוגעים בברכה, והווילון נפתח';
    $('ks').hidden = c.g.length < 2; $('ks').replaceChildren(...c.g.map(([t, l], i) => { const n = Object.keys(l).length, b = make('button', { type: 'button', onclick: () => { if (i === onTopic) return; const y = pics.scrollTop; fill(i); pics.scrollTop = Math.min(y, 0); $('ks').children[i].focus({ preventScroll: true }); } }, t + ' ', make('i', { textContent: n })); b.setAttribute('aria-pressed', i === onTopic); return b; }));
    $('kl').replaceChildren(...[c.g[onTopic]].map(([t, l, full]) => { const ids = Object.keys(l); return make('section', { className: 'sub' }, make('h3', { className: c.g.length > 1 ? 'vh' : '', textContent: full ?? t }), make('ul', {}, ...ids.map((id) => { const li = make('li', {}), b = make('button', { type: 'button' }, picture(face(c, id), seen++ < 6), make('b', { textContent: l[id] }), c.inv ? make('span', { textContent: SIMHA[id] }) : ''); b.dataset.id = id; b.onclick = () => { if (!choosing()) return; pics.querySelector('.sel')?.classList.remove('sel'); li.classList.add('sel'); nav(id); show(id); }; li.append(b); if (id !== 'photo') { li.append(itzBtn(make('button', { type: 'button', className: 'itz', onclick: () => choosing() && design(id) }), l[id])); } return li; }))); })); midot();
  }
  const lost = () => { const e = document.activeElement; return e === document.body || (choosing() && e.classList.contains('obj')) || (V.contains(e) && getComputedStyle(e).visibility === 'hidden'); }, focusTo = (e, ms) => later(() => { if (e.isConnected && lost()) e.focus({ preventScroll: true }); }, ms);
  function choose(k, from = home, topic = -1) {
    const was = now; const t = topic >= 0 ? topic : was ? topicOf(CATS[k], was) : cat === k ? onTopic : 0; if (cat !== k || pics.dataset.c !== String(k) || (t >= 0 && t !== onTopic)) { cat = k; fill(Math.max(t, 0)); pics.scrollTop = 0; } pics.querySelector('.sel')?.classList.remove('sel'); say([]); now = null; lay(); cam(from); $('cam').offsetWidth; C.add('kat'); C.remove('play', 'turn'); cam(shelf);
    const b = was && pics.querySelector(`[data-id="${was}"]`); if (b) { const x = b.getBoundingClientRect(), y = pics.getBoundingClientRect(); if (x.top < y.top || x.bottom > y.bottom) pics.scrollBy({ top: x.top - y.top - 90, behavior: 'instant' }); } if (topic >= 0) jump(topic); else focusTo(b || $('kt'), olam ? 650 : 1300);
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
    const g = G[id], ph = id === 'photo', mute = !!(g.solo || g.self); $('nm').textContent = nameOf(id); { const [t, l, full] = CATS[inCat(id)].g.find(([, l]) => id in l), a = Object.keys(l); $('tp').textContent = (SIMHA[id] ? `הזמנה ל${SIMHA[id]}` : full ?? t) + (!SIMHA[id] && a.length > 1 ? `, ${a.indexOf(id) + 1} מתוך ${a.length}` : ''); } $('pr').textContent = `${g.price} ₪`; $('hn').value = who(); $('hn').placeholder = 'למשל ' + like(id); $('hl').hidden = mute; $('gir').hidden = !gir.f(id); $('gir').replaceChildren(...(gir.f(id) ? gir.btns(() => { kept = true; turn(now); }) : [])); $('live').textContent = nameOf(id);
    $('buy').hidden = ph; $('ask').hidden = !ph; $('fix').href = fix(id); $('itz').hidden = ph; { const own = mute || inv(id), [a, b] = $('buy').children; a.textContent = inv(id) ? 'רוצים את ההזמנה הזאת' : 'רוצים את הברכה הזאת'; b.textContent = `${g.price} ₪`; $('pr').hidden = !ph; $('sh').hidden = ph; $('desk').classList.toggle('own', own); [own ? 'כותבים פרטים' : 'כותבים שם', own ? 'משלמים' : 'ברכה ותשלום', 'מקבלים'].forEach((t, i) => ($('sh').children[i].children[0].textContent = t)); step1(); } /* כאן רק צופים. השם, ההקלטה, העיצוב וההודעה אלינו מחכים בדף ההזמנה */ for (const k of ['hl', 'sh', 'kol', 'itz', 'fix']) $(k).hidden = true; V.classList.add('solo'); $('back').textContent = inv(id) ? 'חזרה להזמנות' : 'חזרה לברכות'; $('again').textContent = quiet ? (inv(id) ? 'לראות את ההזמנה' : 'לראות את הברכה') : 'לראות שוב';
    names(id); objs.forEach((b, k) => { b.classList.toggle('on', k === cat); b.setAttribute('aria-label', k === cat ? CATS[k].n + ', לכל הברכות' : CATS[k].n); });
    say([]); C.remove('turn', 'hold'); if (picked) { lay(); $('cam').offsetWidth; C.remove('kat'); C.add('play'); } else { C.add('play'); lay(); } cam(near); /* הוילון נפתח רק כשהסרטון כבר מוכן, אחרת מציץ הסוף שלו */
    const t0 = performance.now(), wait = () => { if (!quiet && !main.el.classList.contains('run') && performance.now() - t0 < 2500) return T.push(setTimeout(wait, 40)); main.paint(); cur?.go(1); if (!quiet) { if (FROM[id]) main.v.currentTime = FROM[id]; later(() => { main.whole(); if (FROM[id]) main.v.currentTime = FROM[id]; }, 700); } };
    later(wait, picked ? (olam ? 560 : 900) : 260); if (!quiet) later(() => { if (lost()) ((kept && $('gir').querySelector('[aria-pressed=true]')) || $('back')).focus({ preventScroll: true }); kept = false; }, 1500);
  }
  /* הוילון נסגר לאט על הסרטון. stay: נשארים קרוב, כי מיד נפתחת הברכה הבאה */
  function shut(words, stay) {
    clear(); main.hush(); for (let i = 1; i <= 10; i++) T.push(setTimeout(() => { main.v.volume = 1 - i / 10; if (i === 10) { main.v.muted = true; main.v.volume = 1; } }, i * 55)); say(words); cur?.go(0, 2.1); C.add('hold'); later(() => { main.stop(); C.remove('hold'); }, 2600);
    if (stay) C.add('turn'); else { cam(home); C.remove('play', 'turn'); now = null; const k = cat; objs[k]?.setAttribute('aria-label', CATS[k].n); if (V.contains(document.activeElement)) setTimeout(() => { if (!playing()) (objs[k] ?? objs[0]).focus({ preventScroll: true }); }, calm ? 90 : 1500); }
  }
  /* מהברכה הפתוחה חזרה לתמונות: הוילון נסגר, ומתקרבים לדלפק */
  function toPics() { const id = now, k = cat; shut([], true); now = id; choose(k, near); }
  function toShop() { if (playing()) return shut(LINE); clear(); now = null; say(LINE); C.remove('hold'); cam(shelf); $('cam').offsetWidth; C.remove('kat'); cam(home); focusTo(objs[cat] ?? objs[0], olam ? 520 : 1500); }
  /* כתבו שם: הצעד הראשון מסומן, והכפתור שממשיך להזמנה מתעורר */
  const step1 = () => { const y = !$('desk').classList.contains('own') && !!who().trim(); $('desk').classList.toggle('shem', y); [...$('sh').children].forEach((e, i) => (i === +y ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current'))); };
  const turn = (id) => { nav(id, 'swap'); $('live').textContent = ''; shut([], true); now = id; later(() => show(id), 2650); };
  function object(k) { if (all(CATS[k]).length) { nav('@' + k); clear(); C.remove('hold'); if (olam && !calm) objs[k].children[0].animate([{ opacity: 0 }, { opacity: 1, offset: .35 }, { opacity: 0 }], { duration: 520, easing: 'ease-out' }); return choose(k); } if (saying !== SOON) say(SOON); }
  const step = (d) => { const l = all(CATS[cat]); turn(l[(l.indexOf(now) + d + l.length) % l.length]); };
  $('prev').onclick = () => step(-1); $('next').onclick = () => step(1); $('back').onclick = $('kb').onclick = () => me.close(); $('again').onclick = () => { $('again').textContent = 'לראות שוב'; main.whole(); };
  $('buy').onclick = () => buy(now); $('kol').onclick = () => record(now); $('itz').onclick = () => design(now); $('ask').href = photo;
  $('hn').oninput = () => { setWho($('hn').value.trimStart()); main.paint(); step1(); }; $('hn').onkeydown = (e) => { if (e.key !== 'Enter' || e.isComposing) return; e.preventDefault(); $('hn').blur(); if (who().trim()) buy(now); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && awake && (playing() || choosing()) && !document.querySelector('dialog[open]') && $('accp').hidden) me.close(); });

  const begin = async () => {
    main = new Player($('scr'), 'bday2', get, { w: 720 });
    await Promise.all([load(pick()), document.fonts.load('400 40px Frank', 'אבג'), document.fonts.load('400 40px Frank', '2027')]);
    try { cur = new Curtain(document.querySelector('.cloth'), { still: calm, no: /nogl/.test(location.search) }); if (!cur.g) cur = null; } catch (e) { console.log('וילון', e.message); cur = null; }
    if (!cur) C.add('flat');
    try { olam = await makeOlam({ box: V, objs }); } catch (e) { console.log('חנות', e.message); olam = null; }
    if (olam) { $('cam').after(olam.cv, olam.kir, $('counter')); C.add('d3'); }
    up = true; sc = null; lay(pick()); if (cur) cur.off = !awake; requestAnimationFrame(breathe);
    /* מקלדת של טלפון לא מזיזה את החנות */
    addEventListener('resize', () => { if (awake && (document.activeElement !== $('hn') || V.clientWidth !== wide) && (V.clientWidth !== wide || V.clientHeight !== tall)) { fit(); if (choosing()) midot(); } }); $('hn').onblur = () => setTimeout(() => { if (awake && (V.clientWidth !== wide || V.clientHeight !== tall)) fit(); }, 250);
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
    close() { if (playing()) { if (!nav('@' + cat, 'up')) toPics(); } else if (choosing() && !nav(null, 'up')) toShop(); }, paint() { if (up) { $('hn').value = who(); step1(); main.paint(); } }, redo() { if (up) lay(); }, dress() { pics.dataset.c = ''; }, /* הגרסה השתנתה: התמונות נבנות מחדש בכניסה הבאה */ get olam() { return olam; }, up: () => on ?? Promise.resolve(),
  };
  return me;
}
