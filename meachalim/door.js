/* הדלת של החנות. בשבת ובחג היא סגורה, עם שלט, ואי אפשר לבחור, להזמין או לשלם.
   מה שכבר נקנה פתוח תמיד: הברכה עצמה, מסך של הזמנה ששולמה וביטול (free מחליטה, לפי הכתובת).
   הזמן נלקח מהלוח העברי ומהשעון של ירושלים (luach.js). לבדיקה: ?shaon=2027-01-01T18:00 */
import { LUACH } from './luach.js';
const mk = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k.filter(Boolean)); return e; };
const fake = Date.parse((new URLSearchParams(location.search).get('shaon') ?? '') + '+02:00'), skew = fake ? fake - Date.now() : 0, clock = () => Date.now() + skew;
const hour = (t) => new Date(t).toLocaleTimeString('he-IL', { timeZone: 'Asia/Jerusalem', hour: '2-digit', minute: '2-digit' });
/* הברכה לפי היום: יום הכיפורים, ראש השנה, חג או שבת. שבת שצמודה לחג מקבלת את שתיהן */
export function words(x) {
  const has = (n) => x.names.includes(n), feast = x.names.some((n) => n !== 'שבת'), shab = has('שבת');
  const hi = has('יום הכיפורים') ? 'גמר חתימה טובה' : has('ראש השנה') ? 'שנה טובה ומתוקה' : feast ? (shab ? 'שבת שלום וחג שמח' : 'חג שמח') : 'שבת שלום';
  const end = x.last === 'שבת' ? 'במוצאי שבת' : x.last === 'יום הכיפורים' ? 'במוצאי יום הכיפורים' : 'במוצאי החג';
  return { hi, back: `נפתח ${end} בשעה ${hour(x.to)}` };
}
/* open: מעלה את האתר. shut: עוצרת סרטונים כשהדלת נסגרת והדף פתוח. free: האם המסך הזה פתוח גם בשבת */
export function door(open, shut, free = () => false) {
  let box = null, live = false, told = 0;
  const close = (x) => {
    if (box) return; const w = words(x);
    if (live) shut(); document.body.classList.add('sagur');
    box = mk('main', { id: 'door' }, mk('div', { className: 'dr' }, mk('div', { className: 'sg' }, mk('b', { textContent: 'סגור' }))), mk('div', { className: 'dt' }, mk('img', { src: 'a/logo-light.svg', alt: 'מאחלים בקליק', width: 671, height: 212 }), mk('h1', { textContent: w.hi }), mk('p', { textContent: w.back })));
    box.tabIndex = -1; document.body.prepend(box); box.focus({ preventScroll: true }); scrollTo(0, 0);
  };
  const soon = (x) => { const m = Math.ceil((x.from - clock()) / 6e4); if (m > 15 || m < 1 || !live || free()) { if (told) told.remove(); told = 0; return; } told ||= document.body.appendChild(mk('p', { id: 'soon', role: 'status' })); const t = `החנות נסגרת לקראת ${x.names[0] === 'שבת' ? 'שבת' : 'החג'} בעוד ${m === 1 ? 'דקה' : m + ' דקות'}`; if (told.textContent !== t) told.textContent = t; };
  const look = () => {
    const x = LUACH.next(clock()); if (x.shut && !free()) return close(x);
    if (box) return location.reload(); // השבת יצאה, או שעברו לברכה שכבר נקנתה: פותחים מחדש, נקי
    if (!live) { live = true; open(); } soon(x);
  };
  look(); setInterval(look, 15e3); addEventListener('pageshow', look); addEventListener('hashchange', look); document.addEventListener('visibilitychange', () => document.hidden || look());
}
