/* המנוע של "לולאהבה": כל הברכות, והציור של המילים על הסרטון.
   אותו ציור משמש לתצוגה, לדף של החברות ולסרטון הסופי, ולכן מה שרואים הוא מה שמקבלים.
   המידות לפי פריים של 1080 על 1920, 24 תמונות בשנייה, 340 תמונות. */
/* הזמנה עם סיפור: אורך משלה, ובסופה הכותרת והפרטים. at: מתי עולה כל שורה, בשניות. snd: יש בה מוזיקה */
const was = (s, k, d) => String(s.f?.[k] ?? d).trim(), rows = (...a) => a.map((x) => x.trim()).filter(Boolean).join('\n');
const inv = (len, at, title, when, time, place, o) => ({ inv: true, mark: 1.42, w: 1, solo: 'ההזמנה', price: 120, len, at, from: '', text: at[0] * 24, ink: [0, 1], fields: [[o.k, 'מה הכותרת?', title, 20], ['when', 'באיזה יום?', when, 26], ['time', 'באיזו שעה?', time, 8], ['place', 'איפה חוגגים?', place, 34], ['more', 'רוצים להוסיף שורה? (לא חובה)', '', 34]], ...o });
const INK = '#4A3524', SOFT = '#5E4833', GOLD = '#A87B2C';
/* שתי גרסאות להזמנה: הקיימת, ועם כיפה. כאן, ורק כאן, מדליקים הזמנה, אחרי ששלושת הקבצים שלה באתר: a/nerk.mp4, a/nerk.jpg, a/h/nerk.jpg.
   כשהכול מוכן: ['ner', 'shh', 'bar', 'bri']. ב-mak יש רק אישה, ולכן אין בה בחירה. הסרטון השני חייב להיות באותו אורך ובאותו קצב של הראשון */
export const KIPA = [];
/* שם הקובץ, לפי הגרסה שכתובת בהזמנה (f.gir). מה שנקנה נשאר בגרסה שלו, גם אם הרשימה או הקישור השתנו */
export const film = (id, s) => id + (G[id]?.inv && /^עם/.test(s?.f?.gir ?? '') ? 'k' : '');
export const FPS = 24, N = 340;
const L = (t, y, s, f, o = {}) => ({ t, y, s, f, x: 540, w: 920, c: INK, lh: 1.22, b: 500, r: 0, max: 2, ...o });
const box = (m) => ({ text: 138, ink: [805, 285, 245], msg: m, max: 60 });
export const G = {
  ner: inv(432, [12.2, 12.8], 'רוני בן 6!', 'יום שלישי, 12.1.2027', '17:00', 'רחוב השקד 4, חיפה', { k: 'tner', snd: 1, name: 'הזמנה, הנר מתעצבן', lines: (s) => [L(was(s, 'tner', 'רוני בן 6!'), 92, 168, 'handn', { max: 1, c: '#17527C', lh: 1.1 }), L(rows(was(s, 'when', 'יום שלישי, 12.1.2027') + (was(s, 'time', '17:00') && ', בשעה ' + was(s, 'time', '17:00')), was(s, 'place', 'רחוב השקד 4, חיפה'), was(s, 'more', '')), 296, 58, 'heebo', { lh: 1.36, max: 3, c: '#33241A' })] }),
  mak: inv(434, [13.9, 14.4], 'מאיה בת 7!', 'יום ראשון, 17.1.2027', '16:30', 'רחוב הגפן 12, מודיעין', { k: 'tmak', snd: 1, name: 'הזמנה, מי אכל את העוגה?', lines: (s) => [L(was(s, 'tmak', 'מאיה בת 7!'), 50, 158, 'handn', { max: 1, c: '#6D2A66', lh: 1.1 }), L(rows(was(s, 'when', 'יום ראשון, 17.1.2027') + (was(s, 'time', '16:30') && ', בשעה ' + was(s, 'time', '16:30')), was(s, 'place', 'רחוב הגפן 12, מודיעין'), was(s, 'more', '')), 230, 54, 'heebo', { lh: 1.34, max: 3, c: '#43203F' })] }),
  shh: inv(444, [12.2, 12.8], 'יעל בת 40', 'יום חמישי, 14.1.2027', '20:30', 'אצלנו בבית', { k: 'tshh', name: 'הזמנה, מסיבת הפתעה', lines: (s) => [L(was(s, 'tshh', 'יעל בת 40'), 80, 142, 'frank', { max: 1, c: '#33241A', lh: 1.1 }), L(rows('מסיבת הפתעה' + (was(s, 'place', 'אצלנו בבית') && ', ' + was(s, 'place', 'אצלנו בבית')), was(s, 'when', 'יום חמישי, 14.1.2027') + (was(s, 'time', '20:30') && ', להגיע עד ' + was(s, 'time', '20:30')), was(s, 'more', '')), 250, 58, 'heebo', { lh: 1.36, max: 3, c: '#33241A' })] }),
  bar: inv(444, [14.2, 14.8], 'הבר מצווה של איתמר', 'יום שלישי, 8.6.2027', '19:00', 'אולמי הגן', { k: 'tbar', name: 'הזמנה, אבא הבטיח לדבר קצר', lines: (s) => [L(was(s, 'tbar', 'הבר מצווה של איתמר'), 108, 108, 'frank', { max: 1, c: '#FFFAF0', lh: 1.12 }), L(rows(was(s, 'when', 'יום שלישי, 8.6.2027'), (was(s, 'time', '19:00') && 'קבלת פנים בשעה ' + was(s, 'time', '19:00') + ', ') + was(s, 'place', 'אולמי הגן'), was(s, 'more', '')), 258, 54, 'heebo', { lh: 1.36, max: 3, c: '#FFFAF0' })] }),
  bri: inv(449, [14.6, 15.2], 'נולד לנו בן!', 'יום רביעי, 3.3.2027', '13:00', 'אולמי הגן', { k: 'tbri', snd: 1, name: 'הזמנה, החסידה סיימה משמרת', lines: (s) => [L(was(s, 'tbri', 'נולד לנו בן!'), 366, 134, 'frank', { max: 1, c: '#FFFAF0', lh: 1.1 }), L(rows('הברית ' + was(s, 'when', 'יום רביעי, 3.3.2027').replace(/^יום /, 'ביום '), (was(s, 'time', '13:00') && 'בשעה ' + was(s, 'time', '13:00') + ', ') + was(s, 'place', 'אולמי הגן'), was(s, 'more', '')), 540, 54, 'heebo', { lh: 1.36, max: 3, c: '#FFFAF0' })] }),
  friends: { name: 'מכל החברות', who: 'בלון מכל חברה, בסרטון אחד', price: 50, text: 112, ink: [750, 350, 650], group: true, from: 'מכל החברות בעבודה',
    lines: (s) => [L('מזל טוב\n' + (s.who || 'מיכל'), 560, 84, 'hand', { x: 550, w: 310, lh: .95, max: 3 }), L(s.from || 'מכל החברות', 1740, 74, 'hand', { max: 1 })] },
  friends2: { of: 'friends', name: 'מכל החברות, כדורים פורחים', who: 'כל חברה מגיעה בכדור פורח משלה', price: 50, text: 118, ink: [900, 180, 720], group: true, mid: 5, fields: [['mid', 'מה לכתוב על הכדור הגדול?', 'שיגדל בנחת', 14]], from: 'מכל החברות',
    B: [[212, 522], [868, 502], [212, 1238], [868, 1222]].map(([x, y]) => ({ x, y, w: 318, s: 50, c: '#4A3420', fit: 1 })),
    lines: (s) => [L('מזל טוב, ' + (s.who || 'מיכל'), 92, 138, 'hand', { max: 1, c: '#fff', r: 0 }), L(s.from || 'מכל החברות', 1764, 66, 'heebo', { max: 1, c: '#fff', b: 500 }), L((s.f?.mid ?? '').trim() || 'שיגדל בנחת', 905, 62, 'frank', { x: 540, w: 420, max: 1, c: '#7A5427', r: 0, flat: 1 })] },
  girl: { ...box('שתגדל באהבה, בבריאות\nובהרבה צחוק'), name: 'הקופסה הוורודה', who: 'קופסה נפתחת, ובלונים ורודים', price: 50, from: 'אוהבים, משפחת כהן',
    lines: (s) => [L(s.who ? 'מזל טוב, ' + s.who : 'מזל טוב', 150, 150, 'hand', { max: 1 }), L('להולדת הנסיכה', 335, 84, 'frank'), L(s.msg, 465, 46, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1770, 46, 'heebo', { max: 1 })] },
  boy: { ...box('שיגדל באהבה, בבריאות\nובהרבה צחוק'), name: 'הקופסה הכחולה', who: 'קופסה נפתחת, ובלונים כחולים', price: 50, from: 'אוהבים, משפחת לוי',
    lines: (s) => [L(s.who ? 'מזל טוב, ' + s.who : 'מזל טוב', 150, 150, 'hand', { max: 1 }), L('להולדת הנסיך', 335, 84, 'frank'), L(s.msg, 465, 46, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1770, 46, 'heebo', { max: 1 })] },
  twins: { name: 'החסידה והתאומים', who: 'משלוח כפול מהעננים', price: 50, text: 146, ink: [985, 95, 250], msg: 'כפול שמחה, כפול חיבוקים,\nוגם כפול חיתולים', max: 60, from: 'אוהבים, משפחת ביטון',
    lines: (s) => [L('הגיע משלוח כפול', 170, 128, 'hand'), L(s.who ? 'מזל טוב, ' + s.who : 'מזל טוב להולדת התאומים', 350, 72, 'frank', { max: 1 }), L(s.msg, 465, 46, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1770, 46, 'heebo', { max: 1 })] },
  globe: { name: 'כדור הזכוכית', who: 'שלג, ירח ועריסה קטנה', price: 50, text: 138, ink: [830, 110, 225], msg: 'שיהיה לכם בית מלא אור', max: 50, from: 'אוהבים, סבא וסבתא',
    lines: (s) => [L('עולם קטן וחדש', 150, 118, 'hand', { x: 470, w: 860 }), L('מזל טוב, ' + (s.who || 'משפחת אברהם'), 320, 62, 'frank', { x: 470, w: 820, max: 1 }), L(s.msg, 415, 44, 'heebo', { x: 470, w: 820, c: SOFT, b: 400 }), L(s.from, 1790, 46, 'heebo', { c: '#fff', max: 1 })] },
  toys: { name: 'מסיבת הצעצועים', who: 'מחכים לה בבית עם שלט', price: 50, text: 138, ink: [850, 90, 310], msg: 'ברוכה הבאה, אמא', max: 26, from: 'אוהבים, כל המשפחה',
    lines: (s) => [L('ששש... ' + (s.who || 'היא') + ' בדרך הביתה', 260, 100, 'hand', { x: 470, w: 760 , max: 1 }), L(s.msg, 868, 68, 'frank', { x: 527, w: 520, max: 1 }), L(s.from, 1800, 46, 'heebo', { max: 1 })] },
  update: { name: 'העדכון של היולדת', who: 'הודעה אחת ממנה לכולם', price: 50, text: 92, ink: [960, 130, 262], msg: 'נולד לנו בן,\nותודה על כל ההודעות\nוהתפילות', max: 64, from: 'משפחת מזרחי', self: true, mark: 1.42,
    lines: (s) => [L('עדכון קטן מאיתנו', 200, 104, 'hand'), L('ברוך השם,\nבידיים מלאות', 790, 66, 'hand', { x: 528, w: 440, r: -2, lh: 1.05 }), L(s.msg, 946, 42, 'heebo', { x: 536, w: 410, c: SOFT, r: -2, lh: 1.26, b: 400, max: 3 }), L(s.from, 1122, 46, 'frank', { x: 545, w: 400, r: -2, c: '#8A6118', max: 1 })] },
  /* לכל רגע עולם משלו. w = שם העולם, of = עיצוב נוסף של ברכה קיימת */
  toast: { w: 1, name: 'הרמת כוסית', who: 'בקבוק נפתח, עם השם או הלוגו שלכם על התווית', price: 50, text: 128, ink: [960, 120], solo: 'ההזמנה', mark: 1.02, tag: { x: 544, y: 1465, w: 236, h: 214 }, logo: 1, voice: 4.6, msg: 'חוגגים יחד שנה של עבודה טובה', max: 60, from: 'נשמח לראות את כולכם, ההנהלה', fields: [['co', 'איזה שם לכתוב על הבקבוק?', 'משרד לביא', 24], ['when', 'באיזה יום?', 'יום חמישי, 31.12', 24], ['time', 'באיזו שעה?', '12:00', 8], ['place', 'איפה נפגשים?', 'בחדר הישיבות', 30]],
    lines: (s) => { const v = (k, d) => (s.f?.[k] ?? d).trim(), t = v('time', '12:00'); return [L('מרימים כוסית', 78, 140, 'hand', { c: '#FFF3DA', max: 1 }), L(s.msg, 262, 50, 'frank', { c: '#FFF3DA', b: 400, max: 1 }), L(v('when', 'יום חמישי, 31.12') + (t ? ', בשעה ' + t : '') + '\n' + v('place', 'בחדר הישיבות'), 346, 62, 'frank', { c: '#FFE2A0', lh: 1.26, max: 2 }), L(s.from, 1784, 50, 'heebo', { c: '#FFF3DA', max: 1 })]; } },
  toast2: { w: 1, of: 'toast', name: 'הרמת כוסית', who: 'שתי כוסות נפגשות ללחיים, בגשם של נצנצים', price: 50, text: 104, ink: [960, 120], solo: 'ההזמנה', logo: { y: 168, w: 420, h: 150 }, voice: 3.6, msg: 'חוגגים יחד שנה של עבודה טובה', max: 60, from: 'נשמח לראות את כולכם, ההנהלה', fields: [['when', 'באיזה יום?', 'יום חמישי, 31.12', 24], ['time', 'באיזו שעה?', '12:00', 8], ['place', 'איפה נפגשים?', 'בחדר הישיבות', 30]],
    lines: (s) => { const v = (k, d) => (s.f?.[k] ?? d).trim(), t = v('time', '12:00'); if (pic.logo) return [L('מרימים כוסית', 272, 128, 'hand', { c: '#FFF3DA', max: 1 }), L(s.msg, 440, 50, 'frank', { c: '#FFF3DA', b: 400, max: 1 }), L(v('when', 'יום חמישי, 31.12') + (t ? ', בשעה ' + t : '') + '\n' + v('place', 'בחדר הישיבות'), 540, 60, 'frank', { c: '#FFE2A0', lh: 1.28, max: 3 }), L(s.from, 1836, 52, 'heebo', { c: '#FFF3DA', max: 1, keep: 1 })]; return [L('מרימים כוסית', 120, 150, 'hand', { c: '#FFF3DA', max: 1 }), L(s.msg, 318, 58, 'frank', { c: '#FFF3DA', b: 400, max: 2 }), L(v('when', 'יום חמישי, 31.12') + (t ? ', בשעה ' + t : '') + '\n' + v('place', 'בחדר הישיבות'), 470, 66, 'frank', { c: '#FFE2A0', lh: 1.3, max: 3 }), L(s.from, 1836, 52, 'heebo', { c: '#FFF3DA', max: 1, keep: 1 })]; } },
  savta: { photo: { x: 540, y: 270, w: 370, h: 450, k: 0.72, t: 526 }, w: 1, name: 'מזל טוב לסבתא', who: 'הדובי מחבק את הלב, והכורסה מתנדנדת איתו', price: 50, text: 190, voice: 3, ink: [980, 100], msg: 'הרבה חיבוקים קטנים\nוהמון נחת', max: 60, from: 'באהבה, כל המשפחה',
    fields: [['kid', 'מי נולד?', 'הנכד', 16]],
    lines: (s) => [L('מזל טוב, ' + (s.who || 'סבתא'), 140, 150, 'hand', { max: 1 }), L('להולדת ' + (s.f?.kid ?? 'הנכד'), 330, 92, 'frank', { max: 1 }), L(s.msg, 472, 64, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1755, 62, 'heebo', { max: 1 })] },
  savta2: { photo: { x: 540, y: 235, w: 340, h: 400, k: .68, t: 462 }, w: 1, of: 'savta', name: 'מזל טוב לסבתא', who: 'הנעליים הקטנות ליד המשקפיים של סבתא, ולב מצמר', price: 50, text: 112, voice: 3, ink: [980, 100], msg: 'צעדים קטנים בדרך אליך,\nוהמון נחת', max: 60, from: 'באהבה, כל המשפחה',
    fields: [['kid', 'מי נולד?', 'הנכדה', 16]],
    lines: (s) => [L('מזל טוב, ' + (s.who || 'סבתא'), 140, 150, 'hand', { max: 1 }), L('להולדת ' + (s.f?.kid ?? 'הנכדה'), 330, 92, 'frank', { max: 1 }), L(s.msg, 472, 64, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1755, 62, 'heebo', { max: 1 })] },
  bday: { w: 1, name: 'יום הולדת', who: 'הנרות נכבים, והעשן כותב את הברכה', price: 50, text: 200, voice: 3, ink: [980, 100], msg: 'שתהיה שנה מתוקה\nומלאה בשמחה', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('יום הולדת שמח', 140, 150, 'hand', { max: 1 }), L(s.who, 325, 112, 'frank', { max: 1 }), L(s.msg, s.who ? 490 : 350, 64, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1755, 62, 'heebo', { max: 1 })] },
  bday2: { w: 1, of: 'bday', name: 'יום הולדת', who: 'מגדל מקרונים מסתובב, ובלונים עולים', price: 50, text: 200, voice: 3, ink: [980, 100], msg: 'שכל יום השנה\nיהיה מתוק כמו היום', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('יום הולדת שמח', 140, 150, 'hand', { max: 1 }), L(s.who, 325, 112, 'frank', { max: 1 }), L(s.msg, s.who ? 490 : 350, 64, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1822, 56, 'heebo', { max: 1 })] },
  erk: { photo: { x: 540, y: 215, w: 310, h: 350, k: 0.64, t: 420 }, w: 1, name: 'אירוסין לכלה', who: 'הקופסה נפתחת, והטבעת מתגלה', price: 50, text: 178, voice: 3, ink: [980, 100], msg: 'שתזכו לבנות בית\nמלא באהבה ובשמחה', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('מזל טוב לאירוסין', 140, 150, 'hand', { max: 1 }), L(s.who, 325, 112, 'frank', { max: 1 }), L(s.msg, s.who ? 490 : 350, 64, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1840, 56, 'heebo', { max: 1 })] },
  erk2: { photo: { x: 540, y: 205, w: 300, h: 330, k: 0.62, t: 398 }, w: 1, of: 'erk', name: 'אירוסין לכלה', who: 'הזר פורח, והטבעת קשורה בסרט', price: 50, text: 190, voice: 3, ink: [980, 100], msg: 'שהאהבה שלכם\nתפרח כל יום מחדש', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('מזל טוב לאירוסין', 140, 150, 'hand', { max: 1 }), L(s.who, 325, 112, 'frank', { max: 1 }), L(s.msg, s.who ? 490 : 350, 64, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1840, 56, 'heebo', { max: 1 })] },
  erh: { photo: { x: 540, y: 240, w: 340, h: 400, k: 0.68, t: 470 }, w: 1, name: 'אירוסין לחתן', who: 'הקופסה הכחולה נפתחת, והטבעת מתגלה', price: 50, text: 178, voice: 3, ink: [980, 100], msg: 'שיהיה לכם בית\nעם הרבה אהבה וצחוק', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('מזל טוב לאירוסין', 140, 150, 'hand', { max: 1 }), L(s.who, 325, 112, 'frank', { max: 1 }), L(s.msg, s.who ? 490 : 350, 64, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1840, 56, 'heebo', { max: 1 })] },
  erh2: { photo: { x: 540, y: 215, w: 305, h: 352, k: .64, t: 414 }, w: 1, of: 'erh', name: 'אירוסין לחתן', who: 'העוגה מתקשטת לבד, והטבעת נוחתת עליה', price: 50, text: 184, voice: 3, ink: [980, 100], msg: 'שכל החיים ביחד\nיהיו מתוקים', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('מזל טוב לאירוסין', 140, 150, 'hand', { max: 1 }), L(s.who, 325, 112, 'frank', { max: 1 }), L(s.msg, s.who ? 490 : 350, 64, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1840, 56, 'heebo', { max: 1 })] },
  bt: { photo: { x: 540, y: 270, w: 370, h: 450, k: 0.72, t: 526 }, w: 1, name: 'בת מצווה', who: 'הכתר יורד ונוחת על כרית הקטיפה', price: 50, text: 182, voice: 3, ink: [980, 100], msg: 'שתגשימי כל חלום\nשיש לך בלב', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('מזל טוב לבת המצווה', 140, 150, 'hand', { max: 1 }), L(s.who, 325, 112, 'frank', { max: 1 }), L(s.msg, s.who ? 490 : 350, 64, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1840, 56, 'heebo', { max: 1 })] },
  bt2: { photo: { x: 540, y: 210, w: 300, h: 350, k: .64, t: 408 }, w: 1, of: 'bt', name: 'בת מצווה', who: 'כל מה שהיא אוהבת נוחת על המדרגות, ובסוף הכתר', price: 50, text: 200, voice: 3, ink: [980, 100], msg: 'לכי עם הלב שלך,\nצעד אחרי צעד', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('מזל טוב לבת המצווה', 110, 146, 'hand', { max: 1 }), L(s.who, 285, 108, 'frank', { max: 1 }), L(s.msg, s.who ? 440 : 310, 62, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1840, 56, 'heebo', { max: 1 })] },
  bm: { photo: { x: 540, y: 190, w: 300, h: 300, k: 0.6, t: 362 }, w: 1, name: 'בר מצווה', who: 'חדר ההלבשה נדלק, והשם שלו על החולצה', price: 50, text: 190, voice: 3, ink: [980, 100], shirt: { x: 540, y: 1004, w: 236 }, msg: 'שתצליח בכל מה שתבחר,\nבמגרש ובחיים', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('מזל טוב לבר המצווה', 96, 146, 'hand', { c: '#FFF3DA', max: 1 }), L(s.who, 268, 104, 'frank', { c: '#FFF3DA', max: 1 }), L(s.msg, s.who ? 416 : 290, 60, 'heebo', { c: '#FFEBD2', b: 400 }), L(s.from, 1836, 54, 'heebo', { c: '#FFF3DA', max: 1 })] },
  bm2: { photo: { x: 540, y: 260, w: 360, h: 430, k: 0.72, t: 506 }, w: 1, of: 'bm', name: 'בר מצווה', who: 'הנורות נדלקות אחת אחרי השנייה על הבמה שלו', price: 50, text: 178, voice: 3, ink: [980, 100], msg: 'הבמה כולה שלך,\nתיהנה מכל רגע', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('מזל טוב לבר המצווה', 140, 150, 'hand', { c: '#FFF3DA', max: 1 }), L(s.who, 325, 112, 'frank', { c: '#FFF3DA', max: 1 }), L(s.msg, s.who ? 490 : 350, 64, 'heebo', { c: '#FFEBD2', b: 400 }), L(s.from, 1836, 56, 'heebo', { c: '#FFF3DA', max: 1 })] },
  ima: { w: 1, name: 'מזל טוב לאמא', who: 'חצר אבן בשעת ערב, בריכה מלאה בנרות, ובסוף דלת שנפתחת לאור', price: 50, text: 176, voice: 4, ink: [980, 100], msg: 'כל האור הזה,\nהוא ממך', max: 60, from: 'באהבה, הילדים',
    lines: (s) => [L('מזל טוב', 84, 150, 'hand', { max: 1, c: '#FFE2A0' }), L(s.who || 'אמא', 258, 108, 'frank', { max: 1, c: '#FFF3DA' }), L(s.msg, 392, 64, 'heebo', { c: '#FFEBD2', b: 400 }), L(s.from, 580, 54, 'heebo', { max: 1, c: '#FFE2A0' })] },
  aba: { w: 1, name: 'מזל טוב לאבא', who: 'שעון כיס מזהב שבתוכו אב וילד קטן על הכתפיים', price: 50, text: 150, voice: 4, ink: [980, 100], msg: 'תמיד היה לך\nזמן בשבילנו', max: 60, from: 'באהבה, הילדים',
    lines: (s) => [L('מזל טוב', 84, 150, 'hand', { max: 1, c: '#FFE2A0' }), L(s.who || 'אבא', 258, 108, 'frank', { max: 1, c: '#FFF3DA' }), L(s.msg, 392, 64, 'heebo', { c: '#FFEBD2', b: 400 }), L(s.from, 580, 54, 'heebo', { max: 1, c: '#FFE2A0' })] },
  ima2: { w: 1, of: 'ima', name: 'יום הולדת לאמא', who: 'עוגת ורדים בשעת ערב, והשמיים נמלאים זיקוקים זהובים', price: 50, text: 176, voice: 4, ink: [980, 100], msg: 'כל שנה איתך\nהיא מתנה', max: 60, from: 'באהבה, הילדים',
    lines: (s) => [L('יום הולדת שמח', 98, 150, 'hand', { max: 1, c: '#FFE2B4' }), L(s.who || 'אמא', 274, 108, 'frank', { max: 1, c: '#fff' }), L(s.msg, 410, 60, 'heebo', { c: '#FFF0EA', b: 400 }), L(s.from, 582, 54, 'heebo', { max: 1, c: '#FFE2B4' })] },
  aba2: { w: 1, of: 'aba', name: 'יום הולדת לאבא', who: 'עוגת שוקולד ותאנים, וזהב שנשפך סביבה כמו משי', price: 50, text: 176, voice: 4, ink: [980, 100], msg: 'כל שנה איתך\nשווה זהב', max: 60, from: 'באהבה, הילדים',
    lines: (s) => [L('יום הולדת שמח', 98, 150, 'hand', { max: 1, c: '#FFE3A6' }), L(s.who || 'אבא', 274, 108, 'frank', { max: 1, c: '#fff' }), L(s.msg, 410, 60, 'heebo', { c: '#F3F1E4', b: 400 }), L(s.from, 582, 54, 'heebo', { max: 1, c: '#FFE3A6' })] },
  gm: { w: 1, name: 'יום הולדת לסבתא', who: 'העץ של סבתא, ועל כל לוחית שם של נכד או נכדה', price: 50, text: 150, voice: 6, ink: [980, 100], names: [[236, 992], [803, 1119], [119, 1113], [687, 1236], [405, 1113], [908, 1201], [238, 1242]], msg: 'כל מה שצמח כאן\nהתחיל בך', max: 60, from: 'באהבה, כל הנכדים', fields: [['kids', 'איך קוראים לנכדים? עד 7 שמות, עם פסיק ביניהם', 'נועה, איתן, מאיה, יונתן, תמר, אורי, הילה', 76]],
    lines: (s) => [L('יום הולדת שמח', 56, 142, 'hand', { max: 1 }), L(s.who || 'סבתא', 214, 100, 'frank', { max: 1 }), L(s.msg, 338, 58, 'heebo', { c: INK, b: 500 }), L(s.from, 1826, 56, 'heebo', { c: '#fff', max: 1 })] },
  gm2: { w: 1, of: 'gm', name: 'יום הולדת לסבתא', who: 'ציור בצבעי מים שמצטייר לבד מול העיניים', price: 50, text: 196, voice: 3, ink: [980, 100], msg: 'תודה על החיבוקים,\nהעוגות והסיפורים', max: 60, from: 'באהבה, כל הנכדים',
    lines: (s) => [L('יום הולדת שמח', 70, 146, 'hand', { max: 1 }), L(s.who || 'סבתא', 236, 104, 'frank', { max: 1 }), L(s.msg, 378, 60, 'heebo', { c: SOFT, b: 400 }), L(s.from, 590, 54, 'heebo', { max: 1 })] },
  mora: { w: 1, name: 'תודה למורה', who: 'הציור בגיר מצטייר לבד על הלוח, ומטוס הנייר ממריא', price: 50, text: 150, voice: 3, ink: [980, 100], msg: 'לימדת אותנו הרבה יותר\nממה שכתוב בספרים', max: 60, from: 'באהבה, כל הכיתה',
    lines: (s) => [L('תודה למורה', 165, 156, 'hand', { c: '#FFF3DA', max: 1 }), L(s.who, 345, 104, 'frank', { c: '#FFF3DA', max: 1 }), L(s.msg, s.who ? 478 : 380, 60, 'heebo', { c: '#FFEBD2', b: 400 }), L(s.from, s.who ? 650 : 560, 52, 'heebo', { c: '#FFF3DA', max: 1 })] },
  ganenet: { w: 1, name: 'תודה לגננת', who: 'כפות ידיים קטנות נטבעות בצבע ומנופפות לשלום', price: 50, text: 160, voice: 3.5, ink: [980, 100], msg: 'כל ילד אצלך פורח\nבצבע שלו', max: 60, from: 'באהבה, כל ילדי הגן',
    lines: (s) => [L('תודה לגננת', 180, 156, 'hand', { max: 1 }), L(s.who, 360, 104, 'frank', { max: 1 }), L(s.msg, s.who ? 492 : 390, 60, 'heebo', { c: SOFT, b: 500 }), L(s.from, s.who ? 664 : 570, 52, 'heebo', { max: 1 })] },
  melamed: { w: 1, name: 'תודה למלמד', who: 'הדבש ממלא את האות א, שחרוטה בעץ זית', price: 50, text: 150, voice: 3, ink: [980, 100], msg: 'המתקת לנו\nכל אות ואות', max: 60, from: 'בתודה, כל התלמידים',
    lines: (s) => [L('תודה למלמד', 130, 156, 'hand', { c: '#FFF3DA', max: 1 }), L(s.who, 312, 104, 'frank', { c: '#FFF3DA', max: 1 }), L(s.msg, s.who ? 452 : 350, 64, 'heebo', { c: '#FFEBD2', b: 400 }), L(s.from, 1826, 54, 'heebo', { c: '#FFF3DA', max: 1 })] },
  ht1: { w: 1, name: 'חתונה', who: 'הנרות נדלקים אחד אחרי השני מתחת לחופה', price: 50, text: 178, voice: 6, ink: [980, 100], msg: 'שתבנו בית מלא\nבאור, באהבה ובצחוק', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('מזל טוב', 130, 170, 'hand', { c: '#FFF3DA', max: 1 }), L(s.who, 326, 108, 'frank', { c: '#FFF3DA', max: 1 }), L(s.msg, s.who ? 474 : 380, 60, 'heebo', { c: '#FFEBD2', b: 400 }), L(s.from, 1832, 54, 'heebo', { c: '#FFF3DA', max: 1 })] },
  ht2: { w: 1, of: 'ht1', name: 'חתונה', who: 'מכונית חתונה מקושטת, ועלי כותרת יורדים מהשמיים', price: 50, text: 84, ink: [980, 100], msg: 'שתבנו בית מלא\nבאור, באהבה ובצחוק', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('מזל טוב', 120, 170, 'hand', { c: '#1F3F63', max: 1 }), L(s.who, 316, 108, 'frank', { c: '#1F3F63', max: 1 }), L(s.msg, s.who ? 464 : 350, 62, 'heebo', { c: '#1F3F63', b: 500 }), L(s.from, 1790, 56, 'heebo', { max: 1 })] },
  gy: { w: 1, name: 'גיוס לצה"ל', who: 'הדברים מהבית נוחתים ליד התיק, והשם נרשם על התווית', price: 50, text: 196, voice: 7, ink: [980, 100], tag2: { x: 486, y: 1036, w: 134 }, msg: 'כל הבית איתך,\nבכל צעד', max: 60, from: 'באהבה, אמא ואבא',
    lines: (s) => [L('גיוס קל', 120, 160, 'hand', { c: '#FFF3DA', max: 1 }), L(s.who, 306, 108, 'frank', { c: '#FFF3DA', max: 1 }), L(s.msg, s.who ? 450 : 350, 62, 'heebo', { c: '#FFEBD2', b: 400 }), L(s.from, s.who ? 628 : 530, 52, 'heebo', { c: '#FFF3DA', max: 1 })] },
  hf1: { w: 1, name: 'חופשה נעימה', who: 'המכונית נוסעת בכביש החוף, והים גולש על הסלעים', price: 50, text: 120, voice: 5, ink: [980, 100], msg: 'סעו לאט, צחקו הרבה\nותביאו תמונות', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('חופשה נעימה', 130, 160, 'hand', { c: '#1F4650', max: 1 }), L(s.who, 318, 104, 'frank', { c: '#B5442F', max: 1 }), L(s.msg, s.who ? 458 : 350, 62, 'heebo', { c: '#1F4650', b: 500 }), L(s.from, s.who ? 640 : 540, 54, 'heebo', { c: '#1F4650', max: 1 })] },
  hf2: { w: 1, of: 'hf1', name: 'חופשה נעימה', who: 'המזוודה נפתחת, ויש בה ים שלם', price: 50, text: 168, voice: 6, ink: [980, 100], msg: 'שכחו מהשעון,\nהים כבר מחכה לכם', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('חופשה נעימה', 130, 160, 'hand', { max: 1 }), L(s.who, 318, 104, 'frank', { max: 1 }), L(s.msg, s.who ? 458 : 350, 62, 'heebo', { c: SOFT, b: 500 }), L(s.from, 1800, 54, 'heebo', { max: 1 })] },
  by2: { w: 1, name: 'בית חדש', who: 'הדלת נפתחת לבית מואר, ופרפרים יוצאים לקראתכם', price: 50, text: 146, voice: 6, ink: [980, 100], msg: 'שהדלת תמיד תהיה פתוחה\nלאנשים שאוהבים אתכם', max: 60, from: 'באהבה, כל המשפחה',
    lines: (s) => [L('מזל טוב לבית החדש', 80, 130, 'hand', { max: 1 }), L(s.who, 232, 92, 'frank', { max: 1 }), L(s.msg, s.who ? 354 : 260, 56, 'heebo', { c: INK, b: 500, lh: 1.2 }), L(s.from, 1822, 54, 'heebo', { max: 1 })] },
  gn2: { w: 1, of: 'ganenet', name: 'תודה לגננת', who: 'הצעצועים יוצאים לתהלוכה, והעפיפון עולה', price: 50, text: 150, voice: 5, ink: [980, 100], msg: 'איתך כל בוקר\nהוא משחק חדש', max: 60, from: 'באהבה, כל ילדי הגן',
    lines: (s) => [L('תודה לגננת', 110, 156, 'hand', { max: 1 }), L(s.who, 292, 104, 'frank', { x: 640, w: 700, max: 1 }), L(s.msg, s.who ? 428 : 330, 62, 'heebo', { x: 640, w: 700, c: INK, b: 500 }), L(s.from, s.who ? 606 : 510, 52, 'heebo', { x: 640, w: 700, max: 1 })] },
  an1: { w: 1, name: 'יום נישואין', who: 'הפרחים ממלאים את הסל, והבלונים עולים מעל האופניים לשניים', price: 50, text: 150, voice: 6, ink: [980, 100], msg: 'עוד שנה ביחד,\nועדיין באותו קצב', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('יום נישואין שמח', 110, 150, 'hand', { c: '#A8323F', max: 1 }), L(s.who, 292, 100, 'frank', { c: '#1C6A70', max: 1 }), L(s.msg, s.who ? 426 : 320, 62, 'heebo', { c: INK, b: 500 }), L(s.from, 1772, 56, 'heebo', { max: 1 })] },
  an2: { w: 1, of: 'an1', name: 'יום נישואין', who: 'ארוחת בוקר לשניים, ושתי ציפורים נוחתות יחד על המעקה', price: 50, text: 104, voice: 5, ink: [980, 100], msg: 'שכל בוקר שלכם\nיתחיל ככה, ביחד', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('יום נישואין שמח', 110, 150, 'hand', { c: '#1F3F6B', max: 1 }), L(s.who, 292, 100, 'frank', { c: '#1F3F6B', max: 1 }), L(s.msg, s.who ? 426 : 320, 62, 'heebo', { c: '#1F3F6B', b: 500 }), L(s.from, s.who ? 610 : 510, 54, 'heebo', { c: '#1F3F6B', max: 1 })] },
  by1: { w: 1, of: 'by2', name: 'בית חדש', who: 'הארגז נפתח, ובית שלם עולה מתוכו', price: 50, text: 176, voice: 6, ink: [980, 100], msg: 'ארגז אחרי ארגז,\nוזה כבר הבית שלכם', max: 60, from: 'באהבה, כל המשפחה',
    lines: (s) => [L('מזל טוב לבית החדש', 90, 132, 'hand', { c: '#1E6469', max: 1 }), L(s.who, 248, 96, 'frank', { max: 1 }), L(s.msg, s.who ? 376 : 280, 58, 'heebo', { c: INK, b: 500, lh: 1.2 }), L(s.from, 1800, 56, 'heebo', { max: 1 })] },
  mo2: { w: 1, of: 'mora', name: 'תודה למורה', who: 'הילקוט נפתח ומתמלא בפרחים ובעפרונות', price: 50, text: 156, voice: 5, ink: [980, 100], msg: 'מה שלימדת אותנו\nהולך איתנו לכל מקום', max: 60, from: 'באהבה, כל הכיתה',
    lines: (s) => [L('תודה למורה', 80, 150, 'hand', { c: '#173F55', max: 1 }), L(s.who, 254, 96, 'frank', { c: '#173F55', max: 1 }), L(s.msg, s.who ? 376 : 280, 58, 'heebo', { c: '#173F55', b: 500, lh: 1.2 }), L(s.from, s.who ? 536 : 440, 50, 'heebo', { c: '#173F55', max: 1 })] },
  ml2: { w: 1, of: 'melamed', name: 'תודה למלמד', who: 'א, ב, ג נוחתות על השולחן, והצנצנת מתמלאת בממתקים', price: 50, text: 206, voice: 7, ink: [980, 100], msg: 'אות אחרי אות,\nבסבלנות ובאהבה', max: 60, from: 'בתודה, כל התלמידים',
    lines: (s) => [L('תודה למלמד', 130, 156, 'hand', { max: 1 }), L(s.who, 316, 104, 'frank', { c: '#9A3524', max: 1 }), L(s.msg, s.who ? 456 : 350, 64, 'heebo', { c: INK, b: 500 }), L(s.from, s.who ? 640 : 540, 54, 'heebo', { max: 1 })] },
  st1: { w: 1, name: 'הקפה מחכה לך', who: 'ספל קפה מחכה במרפסת, עד שמגיע הספל שהוא התגעגע אליו', price: 50, text: 214, voice: 10, ink: [960, 120], msg: 'בלעדייך הקפה פחות טעים', max: 60, from: 'באהבה, ממני',
    lines: (s) => [L('סתם התגעגעתי', 60, 150, 'hand', { max: 1, c: '#7A4524' }), L(s.who, 232, 100, 'frank', { max: 1 }), L(s.msg, s.who ? 366 : 250, 54, 'heebo', { b: 500, max: 2 }), L(s.from, 1764, 58, 'heebo', { max: 1, c: '#fff' })] },
  st2: { w: 1, name: 'הלב שרץ אליך', who: 'לב קטן במגפיים רץ עם פרח, עד הדלת שלך', price: 50, text: 196, voice: 9, ink: [960, 120], cap: ['רגע, אני בדרך', 110, '#fff', 104, 525], tag2: { x: 838, y: 792, w: 206, s: 62, r: 9, at: 128 }, msg: '', max: 60, from: 'באהבה, ממני',
    lines: (s) => [L('הלב שלי אצלך', 48, 158, 'hand', { max: 1, c: '#fff' }), L(s.msg, 1610, 52, 'heebo', { max: 2, c: '#fff', lh: 1.1 }), L(s.from, 1764, 58, 'heebo', { max: 1, c: '#fff' })] },
  st3: { w: 1, name: 'הגרב שחיפש זוג', who: 'גרב אחד מחפש את הזוג שלו בכל המגירה', price: 50, text: 238, voice: 10, ink: [860, 200], msg: 'בלעדייך אני סתם גרב', max: 60, from: 'באהבה, ממני',
    lines: (s) => [L('אין עוד זוג כמונו', 130, 128, 'hand', { max: 1, c: '#8A5410', x: 565, w: 640 }), L(s.who, 292, 98, 'frank', { max: 1, x: 565, w: 640 }), L(s.msg, s.who ? 424 : 300, 54, 'heebo', { b: 500, max: 2, x: 565, w: 620 }), L(s.from, 1764, 58, 'heebo', { max: 1, c: '#fff' })] },
  st4: { w: 1, name: 'המטרייה', who: 'עציץ קטן מחזיק מטרייה מעל חבר, ביום קשה', price: 50, text: 214, voice: 10, ink: [960, 120], cap: ['יום קשה?', 210, '#5B4A3A', 124], msg: 'גם עם מטרייה, אם צריך', max: 60, from: 'באהבה, ממני',
    lines: (s) => [L('אני כאן איתך', 60, 152, 'hand', { max: 1, c: '#8A3B2A', w: 860 }), L(s.who, 238, 100, 'frank', { max: 1, w: 860 }), L(s.msg, s.who ? 372 : 256, 54, 'heebo', { b: 500, max: 2, w: 860 }), L(s.from, 1764, 58, 'heebo', { max: 1, c: '#fff' })] },
  sh1: { w: 1, name: 'השכונה מדליקה אור', who: 'יורד ערב, והחלונות נדלקים אחד אחרי השני', price: 50, text: 178, voice: 8, ink: [960, 120], msg: '', max: 60, from: 'מכולנו, באהבה',
    lines: (s) => [L('שבת שלום', 84, 196, 'hand', { max: 1, c: '#fff' }), L(s.who, 312, 108, 'frank', { max: 1, c: '#fff' }), L(s.msg, s.who ? 448 : 330, 54, 'heebo', { max: 2, c: '#fff', lh: 1.16 }), L(s.from, 1764, 58, 'heebo', { max: 1, c: '#fff' })] },
  sh2: { w: 1, name: 'כתוב בקמח', who: 'הברכה נכתבת בקמח, ליד החלות החמות', price: 50, text: 70, voice: 3, ink: [980, 100], msg: 'שהבית יהיה מלא\nבריח של חלות', max: 60, from: 'באהבה, ממני',
    lines: (s) => [L('שבת שלום', 150, 208, 'hand', { max: 1, c: '#6B4426' }), L(s.who, 396, 112, 'frank', { max: 1, c: '#6B4426' }), L(s.msg, s.who ? 546 : 410, 62, 'heebo', { max: 2, c: '#5A3A20', lh: 1.2 }), L(s.from, s.who ? 726 : 590, 54, 'heebo', { max: 1, c: '#5A3A20' })] },
  sh3: { w: 1, name: 'זר ליד הדלת', who: 'זר מחכה על המפתן, עם כרטיס בכתב יד', price: 50, text: 84, voice: 3, ink: [736, 368], msg: '', max: 60, from: 'באהבה, ממני',
    lines: (s) => [L('שבת שלום', s.who ? 1052 : 1090, 92, 'hand', { max: 1, c: '#3B2213', x: 553, w: 318, r: 1 }), L(s.who, 1164, 64, 'frank', { max: 1, c: '#3B2213', x: 551, w: 318, r: 1 }), L(s.msg, 1622, 52, 'heebo', { max: 2, c: '#fff', lh: 1.14 }), L(s.from, 1764, 58, 'heebo', { max: 1, c: '#fff' })] },
  sh4: { w: 1, name: 'השולחן ערוך', who: 'הנרות נדלקים מול השקיעה, והכרטיס מחכה ליד החלות', price: 50, text: 112, voice: 5, ink: [880, 190], msg: 'שתהיה שבת של מנוחה', max: 60, from: 'באהבה, ממני',
    lines: (s) => [L('שבת שלום', 1210, 150, 'hand', { max: 1, c: '#4A2C14', x: 532, w: 620 }), L(s.who, 1386, 92, 'frank', { max: 1, c: '#4A2C14', x: 532, w: 600 }), L(s.msg, s.who ? 1500 : 1392, 46, 'heebo', { max: 2, c: '#4A2C14', x: 532, w: 600, lh: 1.14 }), L(s.from, 1616, 42, 'heebo', { max: 1, c: '#4A2C14', x: 532, w: 600 })] },
  girl2: { of: 'girl', name: 'העגלה הפורחת', who: 'עגלה סרוגה מלאה בפרחים, וציפור קטנה באה לבקר', price: 50, text: 104, voice: 3, ink: [985, 95], msg: 'שתגדל באהבה, בבריאות\nובהרבה צחוק', max: 60, from: 'אוהבים, משפחת כהן',
    lines: (s) => [L(s.who ? 'מזל טוב, ' + s.who : 'מזל טוב', 130, 146, 'hand', { max: 1 }), L('להולדת הנסיכה', 310, 84, 'frank', { max: 1 }), L(s.msg, 432, 58, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1772, 54, 'heebo', { max: 1 })] },
  boy2: { of: 'boy', name: 'הספן הקטן', who: 'ארנב ספן שט על גלים מצמר, ומנופף לשלום', price: 50, text: 104, voice: 3, ink: [985, 95], msg: 'שיפליג רחוק,\nותמיד יחזור הביתה', max: 60, from: 'אוהבים, משפחת לוי',
    lines: (s) => [L(s.who ? 'מזל טוב, ' + s.who : 'מזל טוב', 130, 146, 'hand', { max: 1 }), L('להולדת הנסיך', 310, 84, 'frank', { max: 1 }), L(s.msg, 432, 58, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1772, 54, 'heebo', { max: 1 })] },
  twins2: { of: 'twins', name: 'הנדנדה על הירח', who: 'שני כבשים מתנדנדים יחד על ירח', price: 50, text: 104, voice: 3, ink: [985, 95], msg: 'כפול שמחה, כפול חיבוקים,\nוגם כפול חיתולים', max: 60, from: 'אוהבים, משפחת ביטון',
    lines: (s) => [L(s.who ? 'מזל טוב, ' + s.who : 'מזל טוב', 130, 146, 'hand', { max: 1 }), L('להולדת התאומים', 310, 84, 'frank', { max: 1 }), L(s.msg, 432, 58, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1772, 54, 'heebo', { max: 1 })] },
  globe2: { of: 'globe', name: 'תיבת הנגינה', who: 'עריסה קטנה מסתובבת בתוך תיבת נגינה', price: 50, text: 104, voice: 3, ink: [985, 95], msg: 'שיהיו לכם לילות שקטים\nובית מלא אור', max: 60, from: 'אוהבים, סבא וסבתא',
    lines: (s) => [L(s.who ? 'מזל טוב, ' + s.who : 'מזל טוב', 130, 146, 'hand', { max: 1 }), L('עולם קטן וחדש', 310, 84, 'frank', { max: 1 }), L(s.msg, 432, 58, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1772, 54, 'heebo', { max: 1 })] },
  toys2: { of: 'toys', name: 'רכבת הברוכים הבאים', who: 'הדובי מגיע ברכבת עם שלט', price: 50, text: 150, voice: 3, ink: [985, 95], msg: 'כל הצעצועים כבר בתחנה,\nמחכים רק לכם', max: 60, from: 'אוהבים, כל המשפחה',
    lines: (s) => [L(s.who ? 'מזל טוב, ' + s.who : 'מזל טוב', 130, 146, 'hand', { max: 1 }), L('ברוכים הבאים הביתה', 310, 84, 'frank', { max: 1 }), L(s.msg, 432, 58, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1772, 54, 'heebo', { max: 1 })] },
  beged: { name: 'בגדי התינוק', who: 'בגדים קטנטנים מתנופפים על החבל, ולב נוחת על הענן', price: 50, text: 176, voice: 3, ink: [985, 95], msg: 'שיהיו לכם ימים רכים\nוחיבוקים בלי סוף', max: 60, from: 'אוהבים, כל החברות',
    lines: (s) => [L(s.who ? 'מזל טוב, ' + s.who : 'מזל טוב', 130, 146, 'hand', { max: 1 }), L('הכביסה הכי קטנה בעולם', 310, 84, 'frank', { max: 1 }), L(s.msg, 432, 58, 'heebo', { c: SOFT, b: 400 }), L(s.from, 596, 54, 'heebo', { max: 1 })] },
  update2: { of: 'update', name: 'השמיכה הנסרגת', who: 'שמיכה קטנה נסרגת מעצמה, והודעה אחת ממנה לכולם', price: 50, text: 104, voice: 3, ink: [985, 95], msg: 'נולד לנו בן,\nותודה על כל ההודעות\nוהתפילות', max: 64, from: 'משפחת מזרחי', self: true,
    lines: (s) => [L('עדכון קטן מאיתנו', 110, 136, 'hand', { max: 1 }), L('ברוך השם, בידיים מלאות', 280, 78, 'frank', { max: 1 }), L(s.msg, 392, 58, 'heebo', { c: SOFT, b: 400, lh: 1.24, max: 3 }), L(s.from, 1790, 58, 'heebo', { max: 1 })] },
  bday3: { w: 1, of: 'bday', name: 'יום הולדת', who: 'קטנוע עמוס מתנות ובלונים, מוכן ליציאה', price: 50, text: 196, voice: 5, ink: [980, 100], msg: 'שנה של שמש,\nדרכים וחברים', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('יום הולדת שמח', 60, 140, 'hand', { c: '#fff', max: 1 }), L(s.who, 330, 96, 'frank', { x: 222, w: 390, c: '#fff', max: 2 }), L(s.msg, s.who ? (s.who.length > 12 ? 545 : 452) : 340, 50, 'heebo', { x: 222, w: 390, c: '#fff', b: 500, max: 4 }), L(s.from, 1016, 48, 'heebo', { x: 230, w: 400, max: 2 })] },
  bday4: { w: 1, of: 'bday', name: 'יום הולדת', who: 'קרמל חם נמזג על עוגת שוקולד ופופקורן', price: 50, text: 196, voice: 7, ink: [980, 100], msg: 'שתהיה שנה טעימה\nעם הרבה סיבות לחגוג', max: 60, from: 'באהבה, מכולנו',
    lines: (s) => [L('יום הולדת שמח', 140, 150, 'hand', { c: '#FFE2A0', max: 1 }), L(s.who, 325, 112, 'frank', { c: '#FFF3DA', max: 1 }), L(s.msg, s.who ? 480 : 350, 62, 'heebo', { c: '#FFF3DA', b: 400 }), L(s.from, s.who ? 665 : 540, 54, 'heebo', { c: '#FFE2A0', max: 1 })] },
  gy2: { w: 1, of: 'gy', name: 'גיוס לצה"ל', who: 'החולצה הירוקה בין הכביסה של הבית, ופרפר נוחת על התיק', price: 50, text: 130, voice: 5, ink: [980, 100], msg: 'החולצה התחלפה,\nהבית נשאר אותו בית', max: 60, from: 'באהבה, אמא ואבא',
    lines: (s) => [L('גיוס קל', 60, 160, 'hand', { c: '#2F4A2C', max: 1 }), L(s.who, 234, 100, 'frank', { c: '#2F4A2C', max: 1 }), L(s.msg, s.who ? 354 : 260, 56, 'heebo', { c: '#26352A', b: 500 }), L(s.from, s.who ? 508 : 420, 50, 'heebo', { c: '#26352A', b: 700, max: 1 })] },
  heal: { w: 1, name: 'החלמה מהירה', who: 'הניצנים נפתחים לזר שלם', price: 50, text: 104, ink: [960, 120], msg: 'חושבים עליך\nומחכים לראות אותך', max: 60, from: 'באהבה, כל המשפחה',
    lines: (s) => [L('החלמה מהירה', 130, 150, 'hand', { max: 1 }), L(s.who, 325, 82, 'frank', { max: 1 }), L(s.msg, s.who ? 440 : 320, 62, 'heebo', { c: SOFT, b: 400 }), L(s.from, 1780, 54, 'heebo', { c: '#fff', max: 1 })] },
  heal2: { w: 1, of: 'heal', name: 'החלמה מהירה', who: 'הקופסה נפתחת, וזר שלם פורח מתוכה', price: 50, text: 92, ink: [960, 120], msg: 'חושבים עליך\nומחכים לראות אותך', max: 60, from: 'באהבה, כל המשפחה',
    lines: (s) => [L('החלמה מהירה', 130, 150, 'hand', { c: '#A8402F', max: 1 }), L(s.who, 325, 82, 'frank', { max: 1 }), L(s.msg, s.who ? 440 : 320, 62, 'heebo', { c: INK, b: 400 }), L(s.from, 1782, 54, 'heebo', { max: 1 })] },
  card: { w: 1, name: 'שנה טובה', who: 'כרטיס נצנצים של פעם, והיונים עפות סביבו', price: 50, text: 172, voice: 7.4, ink: [800, 330], msg: 'שנה של בריאות\nוהרבה שמחה', max: 44, from: 'משפחת כהן', mark: 1.5, photo: { x: 565, y: 772, w: 312, h: 372 },
    lines: (s) => pic.photo ? [L('שנה טובה', 962, 84, 'hand', { x: 562, w: 350, c: '#8A2F35', max: 1 }), L(s.who ? 'ל' + s.who : '', 1064, 38, 'frank', { x: 560, w: 330, max: 1 }), L(s.msg, s.who ? 1112 : 1070, 36, 'frank', { x: 560, w: 330, c: SOFT, b: 400, lh: 1.22, max: 2 }), L(s.from, s.who ? 1206 : 1172, 36, 'frank', { x: 555, w: 300, c: GOLD, max: 1 })] : [L('שנה\nטובה', 640, 136, 'hand', { x: 566, w: 330, lh: .92, c: '#8A2F35' }), L(s.who ? 'ל' + s.who : '', 900, 46, 'frank', { x: 562, w: 320, max: 1 }), L(s.msg, 960, 48, 'frank', { x: 560, w: 320, c: SOFT, b: 400, lh: 1.25, max: 3 }), L(s.from, 1130, 46, 'frank', { x: 555, w: 300, c: GOLD, max: 1 })] },
  card2: { w: 1, of: 'card', name: 'שנה טובה', who: 'כרטיס של פעם נפתח קומה אחרי קומה, במפל של נצנצים', price: 50, text: 196, voice: 7, ink: [850, 330], msg: 'שנה מתוקה, בריאה\nומלאה בשמחה', max: 44, from: 'משפחת כהן',
    lines: (s) => [L('שנה טובה', s.who ? 330 : 356, 118, 'hand', { x: 592, w: 440, c: '#8A2F35', max: 1 }), L(s.who ? 'ל' + s.who : '', 462, 50, 'frank', { x: 592, w: 440, max: 1 }), L(s.msg, s.who ? 532 : 506, 50, 'frank', { x: 592, w: 430, c: SOFT, b: 500, lh: 1.24, max: 2 }), L(s.from, 1838, 56, 'heebo', { c: '#FFF3DA', max: 1 })] },
  card3: { w: 1, of: 'card', name: 'שנה טובה', who: 'תיבת הדואר מתמלאת בכרטיסים של פעם, והמילים שלכם על הכרטיס', price: 50, text: 214, voice: 3, ink: [790, 340], msg: 'שנה מתוקה, בריאה\nומלאה בשמחה', max: 44, from: 'משפחת כהן',
    lines: (s) => [L('שנה טובה', s.who ? 806 : 838, 108, 'hand', { x: s.who ? 556 : 558, w: 430, r: -5, c: '#A3262B', max: 1, flat: 1 }), L(s.who ? 'ל' + s.who : '', 930, 54, 'frank', { x: 566, w: 420, r: -5, max: 1, flat: 1 }), L(s.msg, s.who ? 1004 : 984, 50, 'frank', { x: 575, w: 430, r: -5, c: SOFT, b: 500, lh: 1.2, max: 2, flat: 1 }), L(s.from, 1770, 58, 'heebo', { c: '#fff', max: 1 })] },
};
/* הבלונים של החברות, לפי סדר הבלונים בקובץ התנועה */
const B = [{ x: 288, y: 575, w: 178, s: 38, c: '#5b2f33' }, { x: 802, y: 572, w: 172, s: 36, c: '#fff' }, { x: 762, y: 838, w: 172, s: 36, c: '#4A3010' }, { x: 355, y: 862, w: 178, s: 36, c: '#fff' }];
export const PER = 4, MAXF = 300; // אין הגבלה לחברות. 300 זו רק הגנה מהזמנות זבל
/* שמונה חברות ראשונות נכנסות לסרטון הרגיל. על כל ארבע נוספות הסרטון מתארך בשלוש שניות וחצי, והבלונים ממשיכים לרחף */
const CUT = 232, LOOP = 338, SEG = 84, MIX = 14;
export const pages = (id, s) => (G[id].group ? Math.max(1, Math.ceil(Math.min(MAXF, (s.wishes || []).length) / PER)) : 1);
export const loud = (id) => SND || !!G[id].snd; // בהזמנה המונפשת יש מנגינה. בברכות שקט, חוץ מהקול של השולחים
export const frames = (id, s) => { if (G[id].len) return G[id].len; const p = pages(id, s); return p < 3 ? N : LOOP + (p - 2) * SEG; };
/* כל הבלונים מתחלקים שווה בין המסכים, כדי שחברה לא תישאר לבד במסך האחרון */
const share = (w, P, i) => { const b = Math.floor(w.length / P), e = w.length % P, a = i * b + Math.min(i, e); return w.slice(a, a + b + (i < e ? 1 : 0)); };
/* מתי הקול של השולחת מתחיל. בכל ברכה יש לו עשר שניות */
export const voiceAt = (id) => Math.min(G[id].voice ?? 2.4, 3.4);
let T = { friends: [], update: [] };
export const ready = Promise.all([
  fetch('a/tracks.json').then((r) => r.json()).then((j) => { T = j; }).catch(() => {}),
  ...['400 40px Hand', '500 40px Frank', '400 40px Heebo', '700 40px Heebo', '700 40px HandN'].map((f) => document.fonts.load(f, 'מזל א7')),
]);
/* לוגו והקלטה של הלקוחה: נשארים במכשיר שלה */
export const pic = { logo: null, photo: null, voice: null };
const FAM = { hand: 'Hand', handn: 'HandN', frank: 'Frank', heebo: 'Heebo' };
const font = (l, s) => `${l.f === 'hand' ? 400 : l.f === 'handn' ? 700 : l.b} ${s}px ${FAM[l.f]}`;
/* שובר טקסט לשורות ומקטין אותו עד שהוא נכנס, בלי לחתוך מילים */
function lay(ctx, l) {
  for (let s = l.s; s > 14; s -= 2) {
    ctx.font = font(l, s); const out = [];
    for (const p of String(l.t).split('\n')) { let cur = ''; for (const w of p.trim().split(/\s+/)) { const n = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(n).width > l.w) { out.push(cur); cur = w; } else cur = n; } out.push(cur); }
    if (out.length <= Math.max(l.max, String(l.t).split('\n').length) && out.every((o) => ctx.measureText(o).width <= l.w)) return { s, out };
  }
  return { s: 14, out: [String(l.t).replace(/\n/g, ' ')] };
}
function line(ctx, l, k, mid) {
  if (!l.t || !String(l.t).trim()) return; if (l.f === 'handn') l = { ...l, t: String(l.t).replace(/(\d)([!?])/g, '$1\u2009$2') }; const { s, out } = lay(ctx, l); ctx.save();
  ctx.font = font(l, s); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.direction = 'rtl'; ctx.fillStyle = l.c;
  const low = l.y > 1700, h = s * l.lh, top = mid ? l.y - h * out.length / 2 : l.y + (out.length === 1 ? (l.s - s) * l.lh / 2 : 0);
  ctx.translate(l.x, top + h * out.length / 2); ctx.rotate(l.r * Math.PI / 180);
  const m = ctx.measureText('מ'), d = (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
  ctx.shadowColor = l.c[1] === '#' || l.c.startsWith('#FF') ? 'rgba(40,26,12,.8)' : l.c === '#fff' ? 'rgba(40,50,80,.75)' : 'rgba(255,250,240,.95)'; ctx.shadowBlur = l.flat ? 0 : (low ? 14 : l.c === '#fff' ? 8 : 16) * k; if (l.flat) ctx.shadowColor = 'transparent';
  for (let q = l.flat ? 1 : low ? -3 : l.c.startsWith('#FF') ? -1 : 0; q < 2; q++) out.forEach((o, i) => ctx.fillText(o, 0, h * (i + .5 - out.length / 2) + d));
  ctx.restore();
}
/* הלוגו של המשרד מוצג שלם ובלי שום שינוי, על הרקע שלו */
function badge(ctx, b, k) {
  const im = pic.logo, r = Math.min((b.w - 44) / im.width, (b.h - 30) / im.height), w = im.width * r, h = im.height * r, W = im.bg ? w : w + 44, H = im.bg ? h : h + 30;
  ctx.save(); ctx.beginPath(); ctx.roundRect(540 - W / 2, b.y - H / 2, W, H, 16); ctx.shadowColor = 'rgba(20,10,4,.5)'; ctx.shadowBlur = 22 * k; ctx.shadowOffsetY = 8 * k; ctx.fillStyle = im.bg || '#FFFBF4'; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.clip(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im.src, 540 - w / 2, b.y - h / 2, w, h); ctx.restore();
}
/* התווית של הבקבוק: שם החברה מודפס עליה, או הלוגו שלם על הרקע שלו */
function label(ctx, b, s, g, k) {
  ctx.save(); const im = pic.logo;
  if (im) { const r = Math.min((b.w - 16) / im.width, (b.h - 16) / im.height), w = im.width * r, h = im.height * r; if (im.bg) { ctx.fillStyle = im.bg; ctx.fillRect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h); } ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im.src, b.x - w / 2, b.y - h / 2, w, h); ctx.restore(); return; }
  const co = (s.f?.co ?? g.fields[0][2]).trim(), one = { x: b.x, w: b.w - 6, r: 0 }; ctx.globalCompositeOperation = 'multiply';
  line(ctx, { ...one, t: co || 'לחיים', y: b.y - 24, s: 74, f: 'frank', c: '#3A2817', b: 500, lh: 1.02, max: 2, flat: 1 }, k, true);
  ctx.fillStyle = '#A07A35'; ctx.fillRect(b.x - 58, b.y + 54, 116, 2.5); line(ctx, { ...one, t: 'לחיי הצוות', y: b.y + 80, s: 33, f: 'heebo', c: '#6B4A17', b: 700, lh: 1.1, max: 1, flat: 1 }, k, true); ctx.restore();
}
/* תמונה אמיתית בתוך הכרטיס: רק נחתכת לצורה, בלי לשנות את הפנים */
function oval(ctx, b, z, k) {
  const im = pic.photo, r = Math.max(b.w / im.width, b.h / im.height), w = im.width * r, h = im.height * r, e = (q) => { ctx.beginPath(); ctx.ellipse(0, 0, b.w / 2 + q, b.h / 2 + q, 0, 0, 7); };
  ctx.save(); ctx.translate(b.x, b.y); ctx.scale(.86 + .14 * z, .86 + .14 * z); ctx.save(); e(7); ctx.shadowColor = 'rgba(70,45,20,.45)'; ctx.shadowBlur = 20 * k; ctx.shadowOffsetY = 7 * k; const m = ctx.createLinearGradient(-b.w / 2, -b.h / 2, b.w / 2, b.h / 2); m.addColorStop(0, '#E8CF92'); m.addColorStop(.45, '#B4893C'); m.addColorStop(.6, '#F0DDAA'); m.addColorStop(1, '#A87B2C'); ctx.fillStyle = m; ctx.fill(); ctx.restore();
  ctx.save(); e(0); ctx.clip(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im.src, -w / 2, -b.h / 2 - (h - b.h) * .36, w, h); ctx.restore(); ctx.restore();
}
/* התמונה נרקמת מתוך נצנצים: ענן קטן נאסף, המסגרת נפתחת, אור עובר עליה, והתמונה מתקרבת לאט. הפנים לא משתנות */
const DUST = Array.from({ length: 110 }, (_, i) => { const r = (n) => { const v = Math.sin((i + 1) * n) * 43758.5453; return v - Math.floor(v); }; return { a: r(12.9) * 6.283, d: r(78.2), t: r(37.7), z: r(93.1), c: ['#F6DE9E', '#FFF6DC', '#E3B659', '#FFFFFF'][i % 4], v: r(51.3) }; });
function frame(ctx, b, f, st, k) {
  const n = f - st; if (n <= 0) return; const big = 1 - io((n - 58) / 28), q0 = 1 + (690 / b.w - 1) * big; b = { x: b.x, y: b.y + (790 - b.y) * big, w: b.w * q0, h: b.h * q0 }; // קודם גדולה באמצע, ואז עולה למקום שלה
  const z = ez((n - 8) / 34), im = pic.photo, rx = b.w / 2, ry = b.h / 2;
  if (z > 0) {
    const q = 1 + .055 * cl((n - 8) / 190), r = Math.max(b.w / im.width, b.h / im.height) * q, w = im.width * r, h = im.height * r, e = (g) => { ctx.beginPath(); ctx.ellipse(0, 0, rx + g, ry + g, 0, 0, 7); }, m = ctx.createLinearGradient(-rx, -ry, rx, ry);
    [[0, '#E8CF92'], [.35, '#B4893C'], [.55, '#F6E6B8'], [.75, '#B98E42'], [1, '#E2C684']].forEach((c) => m.addColorStop(...c));
    ctx.save(); ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalAlpha = cl(z * 1.5); ctx.translate(b.x, b.y); ctx.scale(.8 + .2 * z, .8 + .2 * z);
    ctx.save(); e(13); ctx.shadowColor = 'rgba(60,38,16,.42)'; ctx.shadowBlur = 30 * k; ctx.shadowOffsetY = 12 * k; ctx.fillStyle = m; ctx.fill(); ctx.restore(); e(7); ctx.fillStyle = '#FFFBF2'; ctx.fill(); e(2.5); ctx.fillStyle = m; ctx.fill();
    e(0); ctx.save(); ctx.clip(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im.src, -w / 2, -ry - (h - b.h) * .36, w, h);
    const p = (n - 40) / 34; if (p > 0 && p < 1) { const x = -rx * 2 + p * rx * 4, g = ctx.createLinearGradient(x - 70, -40, x + 70, 40); g.addColorStop(0, 'rgba(255,248,225,0)'); g.addColorStop(.5, 'rgba(255,248,225,.55)'); g.addColorStop(1, 'rgba(255,248,225,0)'); ctx.fillStyle = g; ctx.fillRect(-rx, -ry, b.w, b.h); } ctx.restore();
    for (let i = 0; i < 44; i++) { const a = i / 44 * 6.283; ctx.beginPath(); ctx.arc(Math.cos(a) * (rx + 10), Math.sin(a) * (ry + 10), 3.1, 0, 7); ctx.fillStyle = i % 2 ? '#FFF4D2' : '#D9B766'; ctx.fill(); }
    ctx.restore();
  }
  ctx.save(); ctx.setTransform(k, 0, 0, k, 0, 0);
  DUST.forEach((d) => { const o = n - d.t * 16, u = o / (46 + d.v * 40); if (u <= 0 || u >= 1) return; const go = ez(u * 1.1), sw = d.a + (1 - go) * 1.5, m = 1.75 - go * (.68 - d.d * .16), x = b.x + Math.cos(sw) * (rx + 12) * m, y = b.y + Math.sin(sw) * (ry + 12) * m + u * u * 60, tw = .55 + .45 * Math.sin(n * .7 + d.a * 9), r = 2 + d.z * 4.2; ctx.globalAlpha = Math.min(1, u * 6, (1 - u) * 3) * tw; ctx.fillStyle = d.c; ctx.shadowColor = '#F3CF7A'; ctx.shadowBlur = 9 * k; ctx.beginPath(); if (d.z > .72) { ctx.moveTo(x, y - r * 2.4); ctx.quadraticCurveTo(x, y, x + r * 2.4, y); ctx.quadraticCurveTo(x, y, x, y + r * 2.4); ctx.quadraticCurveTo(x, y, x - r * 2.4, y); ctx.quadraticCurveTo(x, y, x, y - r * 2.4); } else ctx.arc(x, y, r, 0, 7); ctx.fill(); });
  ctx.restore(); ctx.globalAlpha = 1;
}
const cl = (v) => Math.max(0, Math.min(1, v)), ez = (v) => 1 - Math.pow(1 - cl(v), 4), io = (v) => { v = cl(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
/* עד שלוש שורות, בלי שורות ריקות, כדי שהטקסט לא יכסה את התמונה */
const three = (t) => { const a = String(t ?? '').split('\n').map((x) => x.trim()).filter(Boolean); return [...a.slice(0, 2), a.slice(2).join(' ')].filter(Boolean).join('\n'); };
let off;
/* מצייר את המילים על קנבס ברוחב W. f = מספר התמונה. full = הכל גלוי (לזמן הכתיבה) */
export function draw(ctx, W, id, f, s, full) {
  if (G[id].inv) return G[id].lines(s).forEach((o, i) => { const a = full ? 1 : ez((f - G[id].at[i] * FPS) / 20); if (a <= 0) return; ctx.setTransform(W / 1080, 0, 0, W / 1080, 0, 0); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * 18); line(ctx, o, W / 1080); ctx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); });
  const g = G[id], k = W / 1080, H = W * 16 / 9, ph = g.photo && pic.photo ? g.photo : null; let l = g.lines({ ...s, msg: three(s.msg ?? g.msg), from: s.from ?? g.from }).map((o) => (o.y > 1784 && !o.keep ? { ...o, y: 1784 } : o));
  if (ph?.k) { const y0 = l[0].y; l = l.map((o) => (o.y > 1400 ? o : { ...o, y: ph.t + (o.y - y0) * ph.k, s: Math.round(o.s * ph.k) })); }
  const at = (c, i) => { c.setTransform(k, 0, 0, k, 0, 0); const n = g.group && !full && pages(id, s) > 2 && f >= LOOP ? (f - LOOP) % SEG : -1, q = n < 0 ? Math.min(f, 339) : LOOP - SEG + n;
    const G2 = g.group && T[id]; if (G2 && i >= 0 && G2[q]) { const p = G2[q][i], o = G2[LOOP - 1][i], z = n < 0 ? 1 : cl(n / MIX), m = (j) => o[j] + (p[j] - o[j]) * z; if (p) { c.translate(m(0), m(1)); if (p.length > 2) { const b = i === g.mid ? l[2] : (g.B || B)[i - 1]; c.translate(b.x, b.y); c.rotate(m(3)); c.scale(m(2), m(2)); c.translate(-b.x, -b.y); } } }
    if (id === 'update' && i > 0 && T.update[q]) { const u = T.update[q], z = cl((l[i].y + 40 - 670) / 555); c.translate(u[0] + (u[2] - u[0]) * z, u[1] + (u[3] - u[1]) * z); } };
  if (g.tag) { ctx.setTransform(k, 0, 0, k, 0, 0); label(ctx, g.tag, s, g, k); }
  const mark = (st, x, y, w, z, t, c, r = 0) => { const a = full ? 1 : ez((f - st) / 20); if (a <= 0 || !t) return; ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalAlpha = a; line(ctx, { t, x, y, w, s: z, f: 'heebo', c, lh: 1.05, b: 700, r, max: 1, flat: 1 }, k, true); ctx.globalAlpha = 1; };
  if (g.names) (s.f?.kids ?? g.fields[0][2]).split(/[,،\n]/).map((n) => n.trim()).filter(Boolean).slice(0, g.names.length).forEach((n, i) => mark(40 + i * 14, ...g.names[i], 112, 46, n, '#3A2210'));
  if (g.tag2) { const t = g.tag2; mark(t.at ?? 238, t.x, t.y, t.w, t.s ?? 44, s.who, '#4A4028', t.r); }
  if (g.cap && !full) { const [t, y, c, z, x = 540] = g.cap, a = ez((f - 6) / 22) * cl((102 - f) / 12); if (a > 0) { ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalAlpha = a; line(ctx, L(t, y, z, 'hand', { max: 1, c, x, w: 860 }), k); ctx.globalAlpha = 1; } }
  if (g.shirt) mark(168, g.shirt.x, g.shirt.y, g.shirt.w, 62, s.who, '#EFE6D2');
  const late = ph?.k ? 30 : 0, p = full ? 1 : io((f - g.text - late) / (late ? 32 : 40)); // עם תמונה המילים מחכות שהיא תגיע למקום
  if (p > 0) {
    if (p < 1) { off ??= document.createElement('canvas'); off.width = W; off.height = H; const o = off.getContext('2d'); at(o, 0); line(o, l[0], k); o.setTransform(k, 0, 0, k, 0, 0); const x = g.ink[0] + (g.ink[1] - g.ink[0]) * p, m = o.createLinearGradient(x - 26, 0, x + 26, 0); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, '#000'); o.globalCompositeOperation = 'destination-in'; o.fillStyle = m; o.fillRect(0, 0, 1080, 1920); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(off, 0, 0); }
    else { at(ctx, 0); line(ctx, l[0], k); }
  }
  if (ph?.k) frame(ctx, ph, full ? 339 : f, g.text - 48, k);
  else if (ph) { const z = full ? 1 : ez((f - g.text + 14) / 30); if (z > 0) { ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalAlpha = Math.min(1, z * 1.4); oval(ctx, g.photo, z, k); ctx.globalAlpha = 1; } }
  if (g.logo && !g.tag && pic.logo) { const z = full ? 1 : ez((f - g.text + 16) / 26); if (z > 0) { ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalAlpha = z; ctx.translate(0, (1 - z) * -26); badge(ctx, g.logo, k); ctx.globalAlpha = 1; } }
  const pop = (st, i, fn, born) => { const a = full ? (born ? ez((performance.now() - born) / 700) : 1) : ez((f - st) / 26); if (a <= 0) return; at(ctx, i); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * 26); fn(); ctx.globalAlpha = 1; };
  if (g.group) {
    const w = (s.wishes || []).slice(0, MAXF), P = pages(id, s), two = P > 1, page = Math.min(P - 1, full ? s.page || 0 : f < CUT ? 0 : f < LOOP || P < 3 ? 1 : 2 + Math.floor((f - LOOP) / SEG)), from = page < 2 ? CUT : LOOP + (page - 2) * SEG, till = page ? (page < 2 ? LOOP : from + SEG) : CUT, now = share(w, P, page);
    (g.B || B).forEach((b, i) => { const it = now[i]; if (!it) return; const st = page ? from + 4 + i * 7 : g.text + 26 + i * (two ? 9 : 18);
      const fade = page < P - 1 && !full ? cl((till - f) / 10) : 1; if (fade <= 0) return;
      pop(st, i + 1, () => { ctx.globalAlpha *= fade; if (b.fit) { line(ctx, { t: it.t, x: b.x, y: b.y - 25, w: b.w, s: 50, f: 'heebo', c: b.c, lh: 1.05, b: 600, r: 0, max: 1, flat: 1 }, k, true); line(ctx, { t: it.n, x: b.x, y: b.y + 32, w: b.w, s: 46, f: 'heebo', c: '#9A5B1E', lh: 1.05, b: 700, r: 0, max: 1, flat: 1 }, k, true); } else line(ctx, { t: it.t + '\n' + it.n, x: b.x, y: b.y, w: b.w, s: b.s, f: 'heebo', c: b.c, lh: 1.12, b: 700, r: 0, max: 3 }, k, true); }, it.at); });
    if (g.mid) pop(g.text - 46, g.mid, () => line(ctx, l[2], k, true));
    pop(g.text + (two ? 70 : 112), -1, () => line(ctx, l[1], k));
  } else l.slice(1).forEach((x, i) => pop(g.text + late + (late ? [24, 38, 58, 74] : [28, 42, 58, 74])[i], i + 1, () => line(ctx, x, k)));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
/* נגן: סרטון בלי מילים, ומעליו קנבס עם המילים */
/* בלי צלילים בברכות (מיטל, 29.12). נשמע רק קול שהלקוחה הקליטה בעצמה. true מחזיר את הפסקול */
export const SND = false;
const seal = new Image(); seal.src = 'a/logo.png';
/* סימן המים של הטיוטה: החותם באמצע, עד התשלום */
const mark = (x, w, at) => { const c = w / 2, y = w * at, r = w * .19; x.save(); x.globalAlpha = .5; x.fillStyle = '#FBF7EF'; x.beginPath(); x.arc(c, y, r, 0, 7); x.fill(); x.globalAlpha = .75; x.drawImage(seal, seal.width * .57, seal.height * .18, seal.width * .19, seal.height * .62, c - r, y - r * 1.03, r * 2, r * 2.06); x.globalAlpha = .85; x.fillStyle = '#6B4F1B'; x.font = `700 ${w * .036}px Heebo`; x.textAlign = 'center'; x.fillText('לפני תשלום', c, y + r * .66); x.restore(); };
const live = new Set(); let on = false;
const loop = () => { for (const p of live) p.paint(); if (live.size) requestAnimationFrame(loop); else on = false; };
export class Player {
  constructor(el, id, get, o = {}) {
    Object.assign(this, { el, get, o }); el.classList.add('scr'); el.innerHTML = '<img alt=""><video muted loop playsinline preload="none"></video><canvas></canvas>';
    [this.im, this.v, this.c] = el.children; this.c.width = o.w || 540; this.c.height = this.c.width * 16 / 9; this.x = this.c.getContext('2d'); this.v.addEventListener('playing', () => el.classList.add('run')); this.set(id);
  }
  set(id) { const k = film(id, this.get(id)); if (this.id === id && this.k === k) return this.paint(1); const was = live.has(this); this.stop(); this.id = id; this.k = k; this.im.src = `a/${k}.jpg`; this.v.src = `a/${k}${this.o.w && this.o.w < 400 ? '-s' : ''}.mp4`; this.paint(1); if (was) this.play(); }
  paint() { const more = this.intro ? pages(this.id, this.get(this.id)) - 2 : 0, left = more > (this.lap || 0); if (left && this.v.currentTime * FPS > LOOP - 4) { this.lap = (this.lap || 0) + 1; this.v.currentTime = (LOOP - SEG) / FPS; } const f0 = Math.floor(this.v.currentTime * FPS), f = !this.el.classList.contains('run') ? (G[this.id].len ?? N) - 1 : this.lap && this.intro ? LOOP + (this.lap - 1) * SEG + Math.min(SEG - 1, Math.max(0, f0 - LOOP + SEG)) : f0; const hold = G[this.id].at?.[0] ?? 6.3; if (this.o.full && this.v.currentTime < hold - .1 && !this.v.seeking && this.v.readyState > 1 && !this.intro) this.v.currentTime = hold; if (this.intro && pic.voice && !G[this.id].inv && !this.say && this.v.currentTime >= voiceAt(this.id)) { this.say = new Audio(pic.voice.url); this.say.onended = () => (this.v.volume = 1); this.v.volume = .26; this.say.play().catch(() => {}); } if (this.intro && !left && this.v.currentTime > (G[this.id].len ?? 340) / FPS - .37) { this.intro = false; this.v.muted = true; this.o.end?.(); } this.x.clearRect(0, 0, this.c.width, this.c.height); draw(this.x, this.c.width, this.id, f, this.get(this.id), this.o.full && !this.intro); if (this.o.mark && seal.complete) mark(this.x, this.c.width, G[this.id].mark ?? 1.06); }
  play() { if (this.o.skip && this.v.currentTime < 1) this.v.currentTime = this.o.skip; live.add(this); if (!on) { on = true; requestAnimationFrame(loop); } this.v.play().catch(() => { if (!this.v.muted && this.intro) { this.v.muted = true; this.v.play().catch(() => {}); } }); }
  whole() { this.hush(); this.lap = 0; this.intro = true; this.v.currentTime = 0; this.v.muted = !loud(this.id); this.play(); }
  hush() { this.say?.pause(); this.say = null; this.v.volume = 1; }
  stop() { live.delete(this); this.hush(); this.lap = 0; this.intro = false; this.v.muted = true; this.v.pause(); this.el.classList.remove('run'); }
}
/* חותמת השעווה שסוגרת כל סרטון: 60 תמונות, שתיים וחצי שניות */
const wax = new Image(); wax.src = 'a/seal.webp'; const END = 60, HIT = 13;
export function stamp(x, W, last, n) {
  const k = W / 1080, H = W * 16 / 9, v = ez(n / 14), sh = n >= HIT ? 9 * Math.exp(-(n - HIT) / 3) * Math.sin((n - HIT) * 2.1) : 0;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.drawImage(last, 0, sh * k, W, H); x.globalAlpha = v; x.fillStyle = '#FBF7EF'; x.fillRect(0, 0, W, H); x.globalAlpha = 1;
  if (n >= 5) { const p = cl((n - 5) / (HIT - 5)), z = n < HIT ? 2.1 - 1.1 * p * p * p : 1 + .035 * Math.exp(-(n - HIT) / 3), s = 470 * z, c = 540, y = 820 + sh, up = 1 - p;
    x.setTransform(k, 0, 0, k, 0, 0); x.save(); x.globalAlpha = Math.min(1, p * 2.4); x.shadowColor = `rgba(84,58,24,${.5 - up * .3})`; x.shadowBlur = (26 + up * 120) * k; x.shadowOffsetY = (14 + up * 150) * k; x.drawImage(wax, c - s / 2, y - s / 2, s, s); x.restore();
    const q = (n - 22) / 20; if (q > 0 && q < 1) { off ??= document.createElement('canvas'); off.width = off.height = 470; const o = off.getContext('2d'); o.drawImage(wax, 0, 0, 470, 470); o.globalCompositeOperation = 'source-atop'; const m = o.createLinearGradient(-200 + q * 800, 0, -60 + q * 800, 90); m.addColorStop(0, 'rgba(255,240,210,0)'); m.addColorStop(.5, 'rgba(255,240,210,.5)'); m.addColorStop(1, 'rgba(255,240,210,0)'); o.fillStyle = m; o.fillRect(0, 0, 470, 470); x.drawImage(off, c - 235, y - 235); } }
  const t = ez((n - HIT - 3) / 16); if (t > 0) { x.setTransform(k, 0, 0, k, 0, 0); x.globalAlpha = t; x.translate(0, (1 - t) * 18); line(x, L('הסרטון הופק על ידי', 1120, 44, 'heebo', { c: SOFT, b: 400, max: 1 }), k); line(x, L('סדר בעסק', 1180, 92, 'frank', { max: 1 }), k); x.globalAlpha = 1; }
  x.setTransform(1, 0, 0, 1, 0, 0);
}
/* הפסקול: המוזיקה, הקול של השולחת, ומכת החותמת. המוזיקה נחלשת כשמדברים */
async function sound(id, blob, all) {
  const film = loud(id), say = pic.voice && !G[id].inv; if (!film && !say) return null;
  const rate = 48000, D = (all - 1 + END) / FPS, o = new OfflineAudioContext(2, Math.ceil(D * rate), rate), dec = async (b) => o.decodeAudioData(await b.arrayBuffer()), play = (buf, t, to) => { const s = o.createBufferSource(); s.buffer = buf; s.connect(to); s.start(t); return s; };
  const mus = o.createGain(); mus.connect(o.destination); const tune = film ? await dec(blob) : o.createBuffer(2, 1, rate);
  /* סרטון ארוך: המנגינה חוזרת בנקודה שבה היא דומה לעצמה, ונחלשת בסוף */
  if (all <= N || !SND || G[id].inv) play(tune, 0, mus); else { const A = .7, Z = 11.4, X = .16, end = (all - 1) / FPS, out = o.createGain(); out.connect(mus); out.gain.setValueAtTime(1, end - 1.4); out.gain.linearRampToValueAtTime(0, end);
    for (let t = 0, a = 0; t < end; ) { const q = o.createBufferSource(), v = o.createGain(), len = Z - a; q.buffer = tune; v.gain.setValueAtTime(a ? 0 : 1, t); if (a) v.gain.linearRampToValueAtTime(1, t + X); v.gain.setValueAtTime(1, t + len); v.gain.linearRampToValueAtTime(0, t + len + X); q.connect(v).connect(out); q.start(t, a, len + X); t += len; a = A; } }
  if (say) { const b = await dec(pic.voice.blob), t = voiceAt(id), len = Math.min(b.duration, 13.6 - t); let top = .01; for (const v of b.getChannelData(0)) { const m = Math.abs(v); if (m > top) top = m; }
    const lo = o.createBiquadFilter(); lo.type = 'highpass'; lo.frequency.value = 90; const co = o.createDynamicsCompressor(); co.threshold.value = -20; co.ratio.value = 3; const vo = o.createGain(); vo.gain.setValueAtTime(0, t); vo.gain.linearRampToValueAtTime(.8 / top, t + .06); vo.gain.setValueAtTime(.8 / top, t + len - .12); vo.gain.linearRampToValueAtTime(0, t + len); play(b, t, lo); lo.connect(co).connect(vo).connect(o.destination);
    mus.gain.setValueAtTime(1, Math.max(0, t - .5)); mus.gain.linearRampToValueAtTime(.26, t); mus.gain.setValueAtTime(.26, t + len); mus.gain.linearRampToValueAtTime(1, t + len + .5); }
  if (!SND) return o.startRendering();
  const T = (all - 1 + HIT) / FPS, tone = (f, to, g, d) => { const s = o.createOscillator(), v = o.createGain(); s.frequency.setValueAtTime(f, T); s.frequency.exponentialRampToValueAtTime(to, T + d); v.gain.setValueAtTime(g, T); v.gain.exponentialRampToValueAtTime(.0005, T + d); s.connect(v).connect(o.destination); s.start(T); s.stop(T + d); };
  tone(118, 46, .62, .32); tone(236, 90, .16, .14); [1568, 2093, 2637].forEach((f) => tone(f, f, .018, 1.1));
  const nb = o.createBuffer(1, rate * .09, rate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * Math.exp(-i / 700); const nf = o.createBiquadFilter(); nf.type = 'lowpass'; nf.frequency.value = 1500; const ng = o.createGain(); ng.gain.value = .3; play(nb, T, nf); nf.connect(ng).connect(o.destination);
  return o.startRendering();
}
/* הסרטון הסופי: נוצר בתוך הדפדפן, תמונה אחר תמונה, ובסוף החותמת */
export async function make(id, s, tick) {
  const M = await import('./a/mediabunny.min.mjs'), blob = await fetch(`a/${film(id, s)}.mp4`).then((r) => r.blob()); await wax.decode().catch(() => {});
  const input = new M.Input({ formats: M.ALL_FORMATS, source: new M.BlobSource(blob) }), output = new M.Output({ format: new M.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new M.BufferTarget() });
  const c = document.createElement('canvas'); c.width = 720; c.height = 1280; const x = c.getContext('2d', { alpha: false }), track = await input.getPrimaryVideoTrack(), codec = (await M.canEncodeAudio('aac', { numberOfChannels: 2, sampleRate: 48000, bitrate: 128e3 })) ? 'aac' : 'opus';
  const all = frames(id, s), long = all > N && !G[id].inv, vs = new M.CanvasSource(c, { codec: 'avc', bitrate: long ? 28e5 : G[id].inv ? 3e6 : 4e6 }), as = new M.AudioBufferSource({ codec, bitrate: 128e3 }); output.addVideoTrack(vs, { frameRate: FPS }); const buf = await sound(id, blob, all); if (buf) output.addAudioTrack(as); await output.start(); let i = 0;
  await Promise.all([buf && as.add(buf).then(() => as.close()), (async () => {
    const sink = new M.VideoSampleSink(track), raw = document.createElement('canvas'); raw.width = 720; raw.height = 1280;
    const put = async (v, n) => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; v.draw(x, 0, 0, 720, 1280); v.close(); if (n < 0) { if (i === LOOP - 1) raw.getContext('2d').drawImage(c, 0, 0); } else if (n < MIX) { x.globalAlpha = 1 - n / MIX; x.drawImage(raw, 0, 0); x.globalAlpha = 1; } draw(x, 720, id, i, s); await vs.add(i / FPS, 1 / FPS); i++; tick?.(i / (all + END)); };
    for await (const v of sink.samples()) { if (long && i >= LOOP) { v.close(); break; } await put(v, -1); }
    while (long && i < all) { let n = 0; for await (const v of sink.samples((LOOP - SEG) / FPS - .01, LOOP / FPS - .01)) { if (n >= SEG || i >= all) { v.close(); break; } await put(v, n++); } if (!n) break; }
    const last = document.createElement('canvas'); last.width = 720; last.height = 1280; last.getContext('2d').drawImage(c, 0, 0);
    for (let n = 0; n < END; n++) { stamp(x, 720, last, n); await vs.add((i + n) / FPS, 1 / FPS); tick?.((i + n) / (all + END)); } vs.close(); })()]);
  await output.finalize(); return new Blob([output.target.buffer], { type: 'video/mp4' });
}
