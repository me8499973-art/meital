import { G, KIPA, film, Player, ready, make, stamp, pic, MAXF, PER, pages, frames, loud, decor } from './greet.js';
import { DECO, COLORS, FONTS, FALLS, read, write, hexOf } from './zaz.js';
import { DOCS, ADDR, waDocs } from './docs.js';
import { LUACH } from './luach.js';
import { door } from './door.js';
import { knisa } from './knisa.js';
import { Curtain, BH } from './curtain.js';
import { makeShop, CATS, inCat, nameOf, EX, LIKE, SIMHA, priceOf, itzBtn } from './shop.js';
/* ---------- שתי ההגדרות של החנות ---------- */
/* הכתובת של מערכת ההזמנות, מהפריסה "אתר" (נגמרת ב-/exec). כל עוד היא ריקה, החנות היא הדגמה ושום דבר לא נשלח */
const API = 'https://script.google.com/macros/s/AKfycbzHG3Wx8x3JQu7CX7EoFkypV5LeWlbrHOk520Q1_2dqJNE5PL-l6u5KrWptWdA1AFt-/exec';
/* שעות הפעילות: 'רגיל' או '24'. לשנות יחד עם אותה שורה בתחילת קוד הסוכן. בשבת ובחג סגור בכל מצב */
const OPEN = '24';
const TRY = (API && new URLSearchParams(location.search).get('nisuy')) || ''; // נכנסו מקישור הניסוי שבמסך הניהול
const $ = (i) => document.getElementById(i), WA = '972548499973', COL = ['#E5A9AC', '#7FA9CB', '#E0AF55', '#6F97B8', '#EFE3CD', '#D98F96', '#F0C9C4', '#A9C3D6'];
const el = (t, p = {}, ...k) => { const e = document.createElement(t); for (const [a, v] of Object.entries(p)) a in e && a !== 'list' ? (e[a] = v) : e.setAttribute(a, v); e.append(...k.filter((x) => x != null)); return e; };
/* ההזמנה נשמרת בדפדפן בלבד, כדי שלא תלך לאיבוד אם סוגרים בטעות */
const KEY = 'lulaahava1'; let S = { id: 'friends', who: '', msg: {}, from: {}, f: {}, wishes: [], mail: '' };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* אין זיכרון בדפדפן */ }
if (inCat(S.id) < 0 || S.id === 'photo') S.id = 'girl'; // ברכה שנשמרה בדפדפן וכבר לא נמכרת
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* אין זיכרון בדפדפן */ } };
const base = (id) => G[id].of ?? id, ALTS = (id) => Object.keys(G).filter((k) => base(k) === base(id)); /* כל העיצובים של אותה ברכה */
const data = (id) => ({ who: S.who, msg: S.msg[base(id)] ?? G[id].msg, from: S.from[base(id)] ?? G[id].from, f: S.des?.[id] ? { ...S.f, itz: S.des[id] } : S.f, wishes: S.wishes });
const say = (d, ...k) => { d.replaceChildren(...k.filter((x) => x != null)); d.showModal(); };
const dlg = $('dlg'); dlg.onclick = (e) => { if (e.target === dlg && !sending) dlg.close(); }; dlg.oncancel = (e) => { if (sending) e.preventDefault(); };
if (API) { $('demo').hidden = !TRY; $('demo').firstChild.textContent = 'ניסוי בלי תשלום, והברכה נשלחת רק למייל של מיטל'; }
/* שליחה לוואטסאפ. false: כבוי, והכול כמו קודם. 'ניסוי': רק מקישור הניסוי של מיטל. true: לכולם. מדליקים רק אחרי שהחיבור למטא עובד והשרת עודכן */
const WAP = false, WAON = WAP === true || (!!WAP && !!TRY);
if (WAON) { waDocs(); document.querySelectorAll('[data-wa]').forEach((e) => (e.textContent = e.dataset.wa)); if (TRY) $('demo').firstChild.textContent = 'ניסוי בלי תשלום. בוואטסאפ הברכה מגיעה למספר שתכתבי, ובמייל רק למיטל'; }
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

/* מאיפה הגיעו. לכל מקום שמפרסמים בו יש קישור משלו: ?m=fb, ?m=igad וכו'. שומרים ל-30 יום את המקום הראשון ואת האחרון, ושולחים אותם עם ההזמנה. אין כאן שום פרט אישי */
const SRC = (() => { try { return JSON.parse(localStorage.getItem('makor')) || {}; } catch { return {}; } })();
const source = () => { const ok = (x) => (x && Date.now() - x.t < 30 * 864e5 ? x.m : ''), b = ok(SRC.b); return [ok(SRC.a) || b, b]; };
{ const u = new URL(location.href), q = u.searchParams, m = (q.get('m') ?? '').toLowerCase(), utm = (q.get('utm_source') ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-/, '').slice(0, 20), same = { facebook: 'fb', instagram: 'ig', tiktok: 'tt', linkedin: 'li', youtube: 'yt', whatsapp: 'wa', email: 'mail' };
  const now = /^[a-z0-9][a-z0-9-]{0,19}$/.test(m) ? m : m ? '' : Object.hasOwn(same, utm) ? same[utm] : utm;
  if (now) { const x = { m: now, t: Date.now() }; if (!source()[0]) SRC.a = x; else if (!SRC.a || Date.now() - SRC.a.t >= 30 * 864e5) SRC.a = SRC.b; SRC.b = x; try { localStorage.setItem('makor', JSON.stringify(SRC)); } catch { /* אין זיכרון בדפדפן */ } }
  /* מונה הכניסות סופר רק מכאן, כדי שהמקור יירשם אצלו גם אחרי שהכתובת נוקתה. חזרה מדף התשלום היא לא כניסה חדשה */
  if (!q.has('tashlum')) { const s = $('gc'), hit = () => { try { window.goatcounter.count({ path: location.pathname, referrer: now || undefined }); } catch { /* חסימת פרסומות */ } }; window.goatcounter?.count ? hit() : s?.addEventListener('load', hit); }
  if (q.has('m') || q.has('utm_source')) { q.delete('m'); q.delete('utm_source'); history.replaceState(null, '', u.pathname + u.search + u.hash); } }
/* גרסת ההזמנות בביקור הזה. ?g=k מציג קודם את הגרסה עם הכיפה, ובלי זה את הקיימת. גם בחירה בלחיצה נשמרת כאן, עד שסוגרים את הדף. הזמנה שבאמצע שומרת את הגרסה שלה ב-S.f.gir */
let kova = false; const worn = () => /^עם/.test(S.f.gir ?? ''), word = () => (kova ? 'עם כיפה' : 'בלי כיפה'), girOf = (id) => (KIPA.includes(id) ? { gir: word() } : undefined), faceOf = (id) => `a/h/${film(id, { f: girOf(id) })}.jpg`;
const wear = (v) => { kova = v; try { sessionStorage.setItem('gir', v ? 'k' : 'r'); } catch { /* אין זיכרון בדפדפן */ } };
{ const u = new URL(location.href), q = u.searchParams; let was = ''; try { was = sessionStorage.getItem('gir'); } catch { /* אין זיכרון בדפדפן */ }
  if (q.has('g')) { wear(q.get('g').toLowerCase() === 'k'); q.delete('g'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); }
  else kova = was ? was === 'k' : (q.has('tashlum') || /^#(order|done)/.test(u.hash)) && worn(); }
/* שני הכפתורים, אותם כפתורים בחנות ובדף ההזמנה */
const girBtns = (on) => [true, false].map((v) => el('button', { type: 'button', textContent: v ? 'עם כיפה' : 'בלי כיפה', ariaPressed: String(v === kova), onclick: () => { if (v === kova) return; wear(v); dress(); on(); } }));
const dress = () => { document.querySelectorAll('#hzl a').forEach((a) => { const m = a.querySelector('img'), u = faceOf(a.hash.slice(3)); if (m.getAttribute('src') !== u) m.src = u; }); shop.dress(); };

/* ---------- נגישות ---------- */
const ACC = (() => { try { return JSON.parse(localStorage.getItem('negishut')) || []; } catch { return []; } })();
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches || ACC.includes('still');
/* תפריט הנגישות. הבחירה נשמרת בדפדפן, ו"בלי תנועה" נכנסת לתוקף בטעינה מחדש */
{ const b = $('acc'), p = $('accp'), H = document.documentElement, on = new Set(ACC), shut = () => { p.hidden = true; b.setAttribute('aria-expanded', false); };
  p.querySelectorAll('[data-a]').forEach((q) => { const k = q.dataset.a, put = () => { q.setAttribute('aria-pressed', on.has(k)); H.classList.toggle('a-' + k, on.has(k)); }; put(); q.onclick = () => { on.has(k) ? on.delete(k) : on.add(k); put(); try { localStorage.setItem('negishut', JSON.stringify([...on])); } catch {} if (k === 'still') location.reload(); }; });
  b.onclick = () => { p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); if (!p.hidden) p.querySelector('button').focus(); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !p.hidden) { shut(); b.focus(); } }); addEventListener('pointerdown', (e) => { if (!p.hidden && !p.contains(e.target) && !b.contains(e.target)) shut(); });
  $('jump').onclick = (e) => { e.preventDefault(); const h = document.querySelector('main:not([hidden]) :is(h2,h1)'); h.tabIndex = -1; h.focus(); h.scrollIntoView({ block: 'center' }); }; }
/* ---------- החנות: הוילון, הדלפק וחמשת החפצים ---------- */
/* הכתובת הולכת אחרי מה שרואים: #home, השמחה (#yoledet) או הברכה (#k-...). up: חוזרים שלב אחד. אם הגענו משם, זו חזרה אחורה של הדפדפן */
const spot = (t) => (!t ? '#home' : t[0] === '@' ? '#' + CATS[t.slice(1)].key : '#k-' + t);
const at = (t, how) => { const h = spot(t); if (how === 'up' && history.state?.from === h) { history.back(); return true; } if (how) history.replaceState(history.state, '', h); else history.pushState({ from: location.hash || '#home' }, '', h); return false; };
/* רוצים לשנות משהו? הודעה לוואטסאפ עם שם הברכה בלבד, בלי שום פרט שכתבו */
const fixUrl = (id) => wa(`שלום, אני רוצה לשנות משהו ${G[id].inv ? 'בהזמנה' : 'בברכה'} '${nameOf(id)}'`);
const fix = (id) => el('a', { className: 'btn two wide fix', target: '_blank', rel: 'noopener', href: fixUrl(id), ariaLabel: 'רוצים לשנות משהו? כתבו לנו (נפתח בוואטסאפ, בחלון חדש)', textContent: 'רוצים לשנות משהו? כתבו לנו' });
document.querySelectorAll('[data-us]').forEach((a) => Object.assign(a, { href: wa('שלום, יש לי שאלה על הברכות באתר'), target: '_blank', rel: 'noopener', ariaLabel: 'יצירת קשר, נפתח בוואטסאפ בחלון חדש' }));
const shop = makeShop({ calm, who: () => S.who, setWho: (v) => { S.who = v; save(); }, nav: at, fix: fixUrl, photo: wa('היי, אשמח להזמין ברכה מהתמונה של היולדת'), buy: (id) => { go(id); location.hash = 'order'; }, design: (id) => { go(id); location.hash = 'itzuv'; }, record: (id) => { go(id); toVoice = true; location.hash = 'order'; }, gir: { f: girOf, face: faceOf, btns: girBtns } });
/* בחירה בין העיצובים של אותה ברכה, לפי השמות שלהם */
const styles = (id, on) => { const l = ALTS(id); if (l.length < 2) return null; const w = el('div', { className: 'alts', role: 'group', ariaLabel: 'בחירת עיצוב' }, ...l.map((k) => el('button', { type: 'button', textContent: nameOf(k), ariaPressed: String(k === id), onclick: () => on(k) }))); return w; };
/* בזמן שרואים את החנות עצמה, בטלפון שני הכפתורים העגולים עומדים למעלה ולא על הדלפק */
new IntersectionObserver(([e]) => $('home').classList.toggle('inshop', e.intersectionRatio > .5), { threshold: [0, .5, 1] }).observe($('shop'));
/* בטלפון: יורדים בדף, והכפתורים הצפים מפנים את המקום לטקסט. עולים קצת, והם חוזרים */
{ const sv = document.querySelector('.svc'); let y = 0; addEventListener('scroll', () => { const n = scrollY, end = n + innerHeight > document.documentElement.scrollHeight - 60; if (Math.abs(n - y) < 8 && !end) return; sv.classList.toggle('shy', n > y && !end); y = n; }, { passive: true }); }
const row = (w, i, del) => { const c = el('i'); c.style.setProperty('--c', COL[i % 8]); return el('li', {}, c, el('div', {}, el('b', { textContent: w.t }), el('span', { textContent: w.n })), del ? el('button', { type: 'button', textContent: '×', ariaLabel: `להסיר את הברכה של ${w.n}`, onclick: del }) : null); };
/* הברכה מכל החברות, כמו שהיא באמת. מה שכותבים בשדה עולה על הבלון הראשון */
const PALS = [['דנה', 'המון נחת'], ['שירה', 'חיבוק ענק'], ['רונית', 'לישון כשאפשר'], ['יעל', 'מתגעגעות']]; let pals;
{ const show = () => { pals ??= new Player($('ex'), 'friends', () => ({ who: S.who || 'מיכל', wishes: PALS.map(([n, t], i) => ({ n: (i ? '' : $('bn').value.trim()) || n, t })) }), { w: 720 }); pals.paint(); };
  $('bn').oninput = () => pals?.paint(); $('bn').onkeydown = (e) => { if (e.key === 'Enter') $('bn').blur(); }; new IntersectionObserver((l, o) => { if (l.some((e) => e.isIntersecting)) { o.disconnect(); ready.then(show); } }, { rootMargin: '600px' }).observe($('ex')); }
/* פינה לבקשה מיוחדת: ההודעה לוואטסאפ נכתבת לבד */
const ask = () => { const t = $('pt').value.trim(); $('pw').href = wa('היי מיטל, הגעתי ממאחלים בקליק ואשמח למשהו מיוחד' + (t ? ' ' + t : '')); }; $('pt').oninput = ask; ask();
/* מתוך טופס ההזמנה התקנון נפתח בחלון נוסף מעליו, כדי שמה שכתבו לא ייסגר */
const doc = (k, box = dlg) => { const [t, rows] = DOCS[k]; say(box, el('h3', { ariaLevel: '2', textContent: t }), el('div', { className: 'law', tabIndex: 0 }, ...rows.flatMap(([h, p]) => [el('h4', { ariaLevel: '3', textContent: h }), el('p', { textContent: p.replaceAll('054-8', '054-\u20608') })])), el('button', { className: 'btn', textContent: 'סגירה', onclick: () => box.close() })); };
const over = el('dialog', { ariaLabel: 'תקנון', onclick: (e) => { if (e.target === over) over.close(); } }); document.body.append(over);
/* כתובת העסק מופיעה בתחתית הדף ברגע שהיא כתובה ב-docs.js */
if (ADDR) $('ad').textContent = `כתובת: ${ADDR}`;
document.querySelectorAll('[data-doc]').forEach((b) => (b.onclick = () => doc(b.dataset.doc)));
document.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => go(b.dataset.go)));

/* לוגו של המשרד: נטען מהמכשיר, ונשאר בדיוק כמו שהוא */
/* מוריד רק שוליים ריקים ושקופים מסביב ללוגו. הלוגו עצמו לא משתנה */
const trim = (i, w, h) => { const z = Math.min(1, 1600 / Math.max(w, h)), W = Math.round(w * z), H = Math.round(h * z), c = el('canvas', { width: W, height: H }), q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(i, 0, 0, W, H); const d = q.getImageData(0, 0, W, H).data; let l = W, t = H, r = 0, b = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 8) { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y; } if (r <= l || b <= t) return null; const o = el('canvas', { width: r - l + 1, height: b - t + 1 }); o.getContext('2d').drawImage(c, -l, -t); return o; };
/* ברכה עם תמונה: אותו מחיר, 50 ₪ (מיטל, 27.12) */
const cost = (g) => g.price + (g.photo && pic.photo ? 0 : 0);
const PB = { logo: { h: 'הלוגו שלכם', alt: 'הלוגו שלכם', no: 'הלוגו של המשרד או של החברה, על התווית של הבקבוק או מעל הכותרת (לא חובה)', yes: 'הלוגו מופיע בסרטון בלי שום שינוי', add: 'להוסיף לוגו', ch: 'להחליף לוגו' }, photo: { h: 'רוצים להוסיף תמונה?', alt: 'התמונה שלכם', no: 'התמונה מופיעה בתוך הברכה מתוך נצנצים, במסגרת זהב, והפנים נשארות בדיוק כמו בתמונה. התוספת כלולה במחיר, ולא חובה להוסיף.', yes: 'התמונה בתוך הברכה, והיא נשארת במכשיר שלכם עד שליחת ההזמנה. אם סוגרים את הדף, צריך לצרף אותה שוב.', add: 'להוסיף תמונה', ch: 'להחליף תמונה' } };
/* פותח תמונה מקובץ. אותה פעולה בכתיבת הברכה ובפתיחה שלה, כדי שהתוצאה תהיה זהה */
const openPic = async (kd, f) => { const url = URL.createObjectURL(f), i = new Image(); i.src = url; await i.decode(); const w = i.naturalWidth || 600, h = i.naturalHeight || 300, c = el('canvas', { width: 40, height: 40 }), q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(i, 0, 0, 40, 40); const d = q.getImageData(0, 0, 40, 40).data, cr = [0, 39, 1560, 1599].map((n) => d.slice(n * 4, n * 4 + 4)); const bx = kd === 'logo' && cr.every((p) => p[3] < 9) ? trim(i, w, h) : null; return { src: bx || i, url, width: bx ? bx.width : w, height: bx ? bx.height : h, bg: cr.every((p) => p[3] > 250) ? `rgb(${cr[0][0]},${cr[0][1]},${cr[0][2]})` : '', file: f, img: i, w, h }; };
const picBox = (kd) => { const W = PB[kd], inp = el('input', { type: 'file', id: 'lg', accept: 'image/*', className: 'vh' }), t = el('p', {}), im = el('img', { alt: W.alt, hidden: true }), x = el('button', { type: 'button', className: 'link', textContent: 'להסיר', hidden: true }), lab = el('label', { className: 'btn two', htmlFor: 'lg' });
  const show = () => { const p = pic[kd]; im.hidden = x.hidden = !p; if (p) { im.src = p.url; im.style.background = p.bg || '#FFFBF4'; } lab.textContent = p ? W.ch : W.add; t.textContent = p ? W.yes : W.no; t.className = ''; ed?.paint(); const c = $('cost'); if (c && G[ed.id]) c.textContent = cost(G[ed.id]) + ' ₪'; };
  inp.onchange = async () => { const f = inp.files[0]; inp.value = ''; if (!f) return; try { pic[kd] = await openPic(kd, f); show(); } catch { t.textContent = 'את הקובץ הזה לא הצלחנו לפתוח, נסו תמונה מסוג PNG או JPG'; t.className = 'err'; } };
  x.onclick = () => { pic[kd] = null; show(); }; show(); return el('div', { className: 'box own' }, el('h3', { ariaLevel: '2', textContent: W.h }), t, im, el('div', { className: 'go' }, inp, lab, x)); };
/* ברכה בקול: עד 10 שניות, מוקלט במכשיר או מצורף מוואטסאפ */
let rec; const voiceBox = () => { const T = talk(S.id), t = el('p', {}), bar = el('i'), b = el('div', { className: 'bar', hidden: true }, bar), go = el('button', { type: 'button', className: 'btn two' }), x = el('button', { type: 'button', className: 'link', textContent: 'למחוק', hidden: true }), inp = el('input', { type: 'file', id: 'vf', accept: 'audio/*,.opus,.ogg,.m4a', className: 'vh' }), lab = el('label', { className: 'link', htmlFor: 'vf', textContent: 'לצרף הקלטה' });
  const show = (e) => { x.hidden = !pic.voice; b.hidden = true; go.textContent = pic.voice ? 'להקליט שוב' : 'להקליט'; t.className = e ? 'err' : ''; t.textContent = e || (pic.voice?.sec > T + .5 ? `לברכה הזאת נכנסות ${T} שניות, והסוף של ההקלטה לא יישמע` : pic.voice ? 'הקול שלכם בפנים, לחצו על הסרטון כדי לשמוע. אם סוגרים את הדף, צריך להקליט שוב.' : `עד ${T} שניות (לא חובה)`); };
  const keep = async (blob) => { try { const c = new OfflineAudioContext(1, 1, 48000), d = await c.decodeAudioData(await blob.arrayBuffer()); if (d.duration < .5) return show('ההקלטה קצרה מדי, נסו שוב'); if (pic.voice) URL.revokeObjectURL(pic.voice.url); pic.voice = { blob, url: URL.createObjectURL(blob), sec: d.duration }; if (!t.isConnected && !$('order').hidden) return order(); show(); } catch { show('את ההקלטה הזאת לא הצלחנו לפתוח, נסו להקליט כאן'); } };
  go.onclick = async () => { if (rec) return rec.stop(); let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch { return show('אין גישה למיקרופון: אשרו אותו בדפדפן או צרפו הקלטה'); }
    ed.stop(); const parts = [], t0 = performance.now(); rec = new MediaRecorder(st); rec.ondataavailable = (e) => parts.push(e.data); const tm = setInterval(() => { const s = (performance.now() - t0) / 1000; bar.style.width = s / T * 100 + '%'; t.textContent = `מקליטים, נשארו ${Math.max(0, Math.ceil(T - s))} שניות`; if (s >= T && rec?.state === 'recording') rec.stop(); }, 100); rec.onstop = () => { clearInterval(tm); st.getTracks().forEach((k) => k.stop()); const ty = rec.mimeType; rec = null; keep(new Blob(parts, { type: ty })); ed.play(); }; rec.start(); show(); b.hidden = false; go.textContent = 'לסיים'; };
  inp.onchange = () => { const f = inp.files[0]; inp.value = ''; if (f) keep(f); }; x.onclick = () => { pic.voice = null; show(); }; show(); return el('div', { className: 'box own kolbox' }, el('h3', { ariaLevel: '2', textContent: 'ברכה בהקלטה, בקול שלכם' }), t, b, el('div', { className: 'go' }, go, inp, lab, x)); };

/* ---------- שעות הפעילות: אותו חישוב כמו בקוד הסוכן, לפי השעון בישראל ---------- */
const DAY = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const israel = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jerusalem' })), rest = (t, d = 0) => LUACH.rest(LUACH.day(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())) + d);
const hours = (t) => (rest(t) ? null : rest(t, 1) ? [OPEN === '24' ? 0 : 8, 13] : OPEN === '24' ? [0, 24] : [8, 23]);
const due = (now = israel()) => { const w = hours(now), t = new Date(now); if (w && now.getHours() >= w[0] && now.getHours() < w[1]) { t.setMinutes(Math.ceil((now.getMinutes() + 30) / 5) * 5, 0, 0); if (t.getDate() === now.getDate()) return `היום עד ${t.getHours()}:${String(t.getMinutes()).padStart(2, '0')}`; return 'הלילה, תוך חצי שעה'; } if (w && now.getHours() < w[0]) return 'הבוקר עד 9:00'; do t.setDate(t.getDate() + 1); while (!hours(t)); return (t - now < 9e7 ? 'מחר בבוקר' : 'ביום ' + DAY[t.getDay()] + ' בבוקר') + ' עד 9:00'; };
/* סוף חישוב השעות */
const SOON = OPEN === '24' ? 'תוך חצי שעה' : 'תוך שעה בשעות הפעילות';
$('hq').textContent = (OPEN === '24' ? 'תוך חצי שעה, 24 שעות ביממה. בשבת ובחג החנות סגורה, וברכה שכבר קניתם נפתחת תמיד. ברכה שהוזמנה ביום שישי אחרי 13:00 או במוצאי שבת מגיעה ביום ראשון עד 9:00.' : 'תוך שעה, בימים ראשון עד חמישי בין 8:00 ל-23:00, וביום שישי ובערב חג בין 8:00 ל-13:00. ברכה שהוזמנה בלילה מגיעה בבוקר עד 9:00, וברכה שהוזמנה בשבת מגיעה ביום ראשון עד 9:00.') + ' ציור מתמונה (90 ₪) מוכן תוך יום עסקים אחד.';

/* חתימה עם שם של משפחה, תאריך, מקום ושמות הנכדים הם רק דוגמה. עד שלא כותבים את האמיתיים אי אפשר לשלם */
const SAMPLE = /משפחת|סבא/, must = (g) => SAMPLE.test(g.from), OPT = ['kid', 'time', 'mid', 'more', 'open'], PRE = ['kid', 'mid', 'open'];
const lack = (g, b) => { if (g.self && !(S.msg[b] ?? '').trim()) return ['מה נולד? בחרו או כתבו במילים שלכם', 'msg']; for (const [n, q] of g.fields ?? []) if (!(OPT.includes(n) && !(g.inv && n === 'time')) && !(S.f[n] ?? '').trim()) return [g.inv ? { shem: 'חסר השם', when: 'חסר היום', time: 'חסרה השעה', place: 'חסר המקום' }[n] ?? 'חסרה הכותרת' : 'כתבו ' + q.split('?')[0], 'f-' + n]; if ((S.f.kids ?? '').split(/[,،\n]/).filter((x) => x.trim()).length > 7 && g.names) return ['אפשר עד 7 שמות', 'f-kids']; if (must(g) ? !(S.from[b] ?? '').trim() : S.from[b] != null && !S.from[b].trim()) return [g.self || g.solo ? 'כתבו איך לחתום' : 'כתבו ממי הברכה', 'from']; return null; };
/* כמה זמן נשאר לקול בכל ברכה */
const talk = () => 10;
/* כתיבת הברכה */
let ed, fp, view, page = 0;
const field = (label, input, small) => el('label', { className: 'l' }, label, input, small ? el('small', { textContent: small }) : null);
const inp = (id, v, max, ph, on) => el('input', { id, value: v, maxLength: max, placeholder: ph, autocomplete: 'off', oninput: (e) => { on(e.target.value); save(); ed.paint(); } });
let toVoice = false; const go = (id) => { if (S.id !== id) delete S.f.open; S.id = id; page = 0; if (KIPA.includes(id)) S.f.gir = word(); save(); };
function order() {
  const id = S.id, g = G[id], f = $('of'), err = el('p', { className: 'err', role: 'alert', hidden: true });
  if (KIPA.includes(id)) { S.f.gir ??= word(); if (worn() !== kova) { wear(worn()); dress(); } } else delete S.f.gir;
  document.querySelector('#pv .bg i').style.backgroundImage = `url(a/${film(id, data(id))}.jpg)`;
  ed ? ed.set(id) : (ed = new Player($('ps'), id, () => ({ ...data(S.id), page }), { full: true, mark: true, end: () => ($('plt').textContent = 'לראות מההתחלה') })); ed.paint();
  const pay = () => { const m = API && rec ? ['ההקלטה עוד רצה, קודם לחצו על לסיים'] : !S.who.trim() && !g.solo && !g.self ? [g.w ? 'כתבו למי הברכה' : 'כתבו את השם של היולדת', 'who'] : g.group && !S.wishes.length ? ['עוד אין ברכות על הבלונים', 'mn'] : lack(g, base(S.id)); f.querySelectorAll('.lo').forEach((x) => x.remove()); if (m) { err.textContent = m[0]; err.hidden = false; const q = $(m[1]), l = q?.closest('label.l'); if (l) { const lo = el('small', { className: 'lo', textContent: m[0] }), off = () => { lo.remove(); q.removeAttribute('aria-invalid'); err.hidden = true; }; q.after(lo); q.setAttribute('aria-invalid', 'true'); q.addEventListener('input', off, { once: true }); q.focus({ preventScroll: true }); l.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); } else q?.focus(); return; } err.hidden = true; checkout(); };
  const b = base(id), pickS = styles(id, (n) => { if (rec) rec.stop(); S.id = n; save(); order(); ed.play(); }), k = [el('div', {}, el('h2', { ariaLevel: '1', textContent: nameOf(S.id) }), el('p', { textContent: 'כל מה שכותבים כאן מופיע מיד על הסרטון', style: 'margin-top:8px' }), pickS, KIPA.includes(id) ? el('div', { className: 'alts gir', role: 'group', ariaLabel: 'גרסת ההזמנה' }, ...girBtns(() => { S.f.gir = word(); save(); order(); ed.play(); f.querySelector('.gir [aria-pressed=true]').focus({ preventScroll: true }); })) : null)];
  if (!g.self && !g.solo) k.push(field('למי הברכה?', inp('who', S.who, 18, 'למשל: ' + (LIKE[b] ?? 'מיכל'), (v) => { S.who = v; })));
  if (g.group) { for (const [n, q, d, m] of g.fields ?? []) { const x = inp('f-' + n, S.f[n] ?? d, m, d, (v) => { S.f[n] = v; }); k.push(field(q, x), el('div', { className: 'ide', role: 'group', ariaLabel: 'מה נולד?' }, ...[['שיגדל בנחת', 'בן'], ['שתגדל בנחת', 'בת'], ['שיגדלו בנחת', 'תאומים']].map(([v, t]) => el('button', { type: 'button', textContent: t, onclick: () => { x.value = S.f[n] = v; save(); ed.paint(); } })))); } k.push(group(id)); } else {
    const t = el('textarea', { id: 'msg', maxLength: g.max, value: S.msg[b] ?? (g.self ? '' : g.msg), placeholder: g.msg, oninput: (e) => { S.msg[b] = e.target.value; save(); ed.paint(); } }); if (!g.inv) k.push(field(g.w ? 'מה לכתוב?' : 'מה לכתוב לה?', t, g.self ? '' : 'אפשר להשאיר את הנוסח שלנו'));
    if (g.self) k.push(el('div', { className: 'ide', role: 'group', ariaLabel: 'מה נולד?' }, ...[['נולד לנו בן', 'בן'], ['נולדה לנו בת', 'בת'], ['נולדו לנו תאומים', 'תאומים']].map(([x, n]) => el('button', { type: 'button', textContent: n, onclick: () => { t.value = S.msg[b] = x + ',\nותודה על כל ההודעות\nוהתפילות'; save(); ed.paint(); } }))));
    (g.fields ?? []).forEach(([n, q, d, m]) => k.push(field(q, inp('f-' + n, S.f[n] ?? (PRE.includes(n) ? d : ''), m, d ? 'למשל: ' + d : '', (v) => { S.f[n] = v; }))));
    if (g.self) k[1].firstChild.textContent = 'מה לכתוב לכולם?';
  }
  if (!g.inv) k.push(field(g.self || g.solo ? 'איך לחתום?' : 'ממי הברכה?', inp('from', S.from[b] ?? (must(g) ? '' : g.from), 30, 'למשל: ' + g.from, (v) => { S.from[b] = v; if (g.self) S.who = v; })));
  if (g.self) S.who = S.from[b] ?? '';
  if (!g.inv) k.push(voiceBox()); if (g.logo) k.push(picBox('logo')); if (g.photo) k.push(picBox('photo'));
  k.push(desBox());
  k.push(el('div', { className: 'sum' }, el('span', { textContent: 'תשלום חד-פעמי' }), el('strong', { id: 'cost', textContent: cost(g) + ' ₪' })), el('div', { className: 'pb' }, err, el('button', { className: 'btn wide', id: 'pay', onclick: pay }, el('span', { textContent: 'ממשיכים לתשלום' }), ' ', el('span', { textContent: cost(g) + ' ₪' }))), fix(S.id), el('p', { textContent: `אחרי התשלום ${g.inv ? 'ההזמנה' : 'הברכה'} תישלח אליכם ${WAON ? '' : 'במייל '}${due()}, בגרסה הסופית וללא סימן המים של הלוגו` }));
  f.replaceChildren(...k);
  /* הגיעו מהכפתור להקליט ברכה: עוברים ישר לתיבת ההקלטה */
  if (toVoice) { toVoice = false; setTimeout(() => { const v = f.querySelector('.kolbox'); if (!v || $('order').hidden) return; v.classList.add('ping'); v.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); v.querySelector('button').focus({ preventScroll: true }); }, 350); }
}
/* ---------- לעצב לבד: מסך אחד לכל הזמנה ולכל ברכה. הבחירות נשמרות במילים ב-S.des, עוברות עם ההזמנה, ומהן מצויר גם הסרטון הסופי ---------- */
const TXT = { לבן: '#FFFFFF', שמנת: '#F6EEDF', זהב: '#C99A3E', שוקולד: '#5A3A26', בורדו: '#8A2340', אדום: '#C8302F', שזיף: '#5B2450', לילה: '#1C2F52', יער: '#214A3A' };
const what = (id) => DECO[id]?.what ?? '', birth = (id) => CATS[inCat(id)].key === 'yoledet';
const tell = (id) => { const d = read(S.des?.[id]); if (!d) return ''; const c = (v) => (v[0] === '#' ? 'צבע שבחרתם' : v); return [d.c && `${what(id)} ב${c(d.c)}`, d.f && 'גופן ' + d.f, d.t && 'מילים ב' + c(d.t), d.g && (d.g === 'בלי' ? 'בלי נצנצים' : d.g + ' נצנצים'), d.n && (d.n === 'כלום' ? 'בלי דברים שיורדים' : d.n + (d.q === 'הרבה' ? ', הרבה' : ''))].filter(Boolean).join(', '); };
const desBox = () => { const id = S.id, t = tell(id); return el('div', { className: 'box own desb' }, el('h3', { ariaLevel: '2', textContent: t ? 'העיצוב שלכם' : 'מעוניינים לעצב לבד?' }), el('p', { textContent: t || (DECO[id] ? 'אפשר להחליף את הצבע של ' + what(id) + ', את הכתב ואת הנצנצים' : 'אפשר להחליף את הכתב ואת הצבע שלו, ולהוסיף נצנצים') }), el('div', { className: 'go' }, el('a', { className: 'btn two', href: '#itzuv', textContent: t ? 'לשנות את העיצוב' : 'לעצב לבד' }), t ? el('button', { type: 'button', className: 'link', textContent: 'לחזור לעיצוב המקורי', onclick: () => { delete S.des[id]; save(); ed.paint(); const n = desBox(); document.querySelector('.desb').replaceWith(n); n.querySelector('a').focus({ preventScroll: true }); } }) : null)); };
function itzuv() {
  const id = S.id, g = G[id], f = $('of'), d = { ...(read(S.des?.[id]) ?? {}) }, own = DECO[id];
  document.querySelector('#pv .bg i').style.backgroundImage = `url(a/${film(id, data(id))}.jpg)`;
  ed ? ed.set(id) : (ed = new Player($('ps'), id, () => ({ ...data(S.id), page }), { full: true, mark: true, end: () => ($('plt').textContent = 'לראות מההתחלה') })); ed.paint();
  let wait; const put = () => { const t = write(d); S.des = { ...S.des }; if (t) S.des[id] = t; else delete S.des[id]; back.disabled = !t; ed.paint(); decor(id, data(id)).then(() => S.id === id && ed.paint()); clearTimeout(wait); wait = setTimeout(save, 200); };
  const set = (k, v) => { if (v) d[k] = v; else delete d[k]; if (k === 'n') { if (!v || v === 'כלום') delete d.q; else d.q ??= 'מעט'; } put(); };
  const sync = []; const group = (title, kids, cls, small) => el('div', { className: 'dz', role: 'group', ariaLabel: title }, el('h3', { ariaLevel: '2', textContent: title }), small ? el('p', { textContent: small }) : null, el('div', { className: cls }, ...kids));
  const pick = (k, v, b) => { b.type = 'button'; b.onclick = () => { set(k, v); sync.forEach((s) => s()); }; sync.push(() => b.setAttribute('aria-pressed', (d[k] ?? '') === v)); return b; };
  /* עיגול צבע עם השם שלו, ובסוף בחירה חופשית */
  const dots = (k, list, hex0) => [...list.map(([n, h]) => { const i = el('i'); i.style.background = h || hex0; return pick(k, n, el('button', {}, i, el('span', { textContent: n || 'המקורי' }))); }),
    (() => { const x = el('input', { type: 'color', value: hexOf(d[k])?.toLowerCase() || '#b76e79', ariaLabel: 'לבחור צבע אחר' }), l = el('label', { className: 'free' }, x, el('span', { textContent: 'צבע אחר' })); x.oninput = () => { set(k, x.value); sync.forEach((s) => s()); }; sync.push(() => { const on = d[k]?.[0] === '#'; l.classList.toggle('on', on); l.style.setProperty('--c', on ? d[k] : 'conic-gradient(#E89AA8,#F2C54B,#6F8A4C,#3FA7A6,#2F5FA8,#7A3C96,#E89AA8)'); }); return l; })()];
  const chips = (k, list) => list.map(([v, n]) => pick(k, v, el('button', { textContent: n })));
  const back = el('button', { type: 'button', className: 'btn two wide', textContent: 'לחזור לעיצוב המקורי', onclick: () => { for (const k of Object.keys(d)) delete d[k]; put(); sync.forEach((s) => s()); $('live2').textContent = 'העיצוב המקורי חזר'; f.querySelector('.dz button')?.focus({ preventScroll: true }); } });
  const word1 = (g.zaz ? (S.f.shem || g.fields[1][2]) : 'מזל טוב').slice(0, 14), k = [el('div', {}, el('h2', { ariaLevel: '1', textContent: 'לעצב לבד' }), el('p', { style: 'margin-top:8px', textContent: nameOf(id) + '. ' + (own ? 'כל מה שבוחרים מתחלף מיד בהזמנה' : 'הסרטון עצמו נשאר כמו שהוא. מחליפים את הכתב, את הצבע שלו ואת מה שיורד על המסך') }))];
  if (own) k.push(group('הצבע של ' + own.what, dots('c', own.pal.map((n) => [n, COLORS[n]]), hexOf(own.c) || own.ref), 'dots'));
  const s0 = g.lines({ ...data(id), who: S.who || 'מיכל', wishes: EX }); const f0 = s0.find((l) => l.f !== 'heebo' && !l.flat)?.f; if (f0) k.push(group('הכתב', [['', 'המקורי'], ...Object.keys(FONTS).filter((n) => n !== 'עגול' && FONTS[n] !== f0.replace('handn', 'hand')).map((n) => [n, n])].map(([v, n]) => { const b = el('b', { textContent: word1 }); b.className = 'f-' + (FONTS[v] || f0); return pick('f', v, el('button', {}, b, el('span', { textContent: n }))); }), 'fonts'));
  k.push(group('הצבע של המילים', dots('t', [['', ''], ...Object.entries(TXT)], s0[g.zaz ? 1 : 0].c || '#fff'), 'dots'));
  k.push(group('נצנצים', chips('g', own ? [['', 'כמו במקור'], ['הרבה', 'הרבה'], ['בלי', 'בלי']] : [['', 'בלי'], ['מעט', 'מעט'], ['הרבה', 'הרבה']]), 'ide'));
  /* על ברכות ליולדת לא מעיפים חפצים, רק נצנוץ עדין */
  if (!birth(id)) { const much = group('כמה?', chips('q', [['מעט', 'מעט'], ['הרבה', 'הרבה']]), 'ide'); sync.push(() => (much.hidden = !d.n || d.n === 'כלום')); k.push(group('מה יורד על המסך?', chips('n', own ? [['', 'כמו במקור'], ...FALLS.slice(1).map((x) => [x, x]), ['כלום', 'כלום']] : [['', 'כלום'], ...FALLS.slice(1).map((x) => [x, x])]), 'ide'), much); }
  k.push(el('p', { id: 'live2', className: 'vh', role: 'status' }), el('div', { className: 'go col' }, el('a', { className: 'btn wide', href: '#order', textContent: 'מוכן, ממשיכים לפרטים' }), back), el('p', { textContent: 'העיצוב לבד כלול במחיר. מה שרואים כאן הוא מה שמקבלים' }));
  f.replaceChildren(...k); back.disabled = !write(d); sync.forEach((s) => s());
}
/* קישור אחד לכל החברות. הבלונים נשמרים אצלנו, והדף מתעדכן כשמישהי כותבת */
const ringUrl = () => location.origin + location.pathname + '#friend=' + S.ring.key + (S.id === 'friends' ? '' : '.' + S.id);
const ringDo = (what, more) => call(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ do: 'ring', what, ...more }) }, 45000, 'התשובה מתעכבת, נסו שוב');
let tick;
function pull(redraw) {
  clearInterval(tick); if (!API || !S.ring || !G[S.id].group) return; const own = S.ring.own;
  const go = async () => { if (document.hidden || $('order').hidden || S.ring?.own !== own) return; try { const r = await ringDo('pull', { own, who: S.who.trim(), from: S.from.friends ?? G.friends.from }); if (S.ring?.own !== own || JSON.stringify(r.wishes) === JSON.stringify(S.wishes)) return; S.wishes = r.wishes; save(); redraw(); } catch (x) { if (/כבר/.test(x.message)) { S.ring = null; save(); redraw(); } } };
  go(); tick = setInterval(go, 20000);
}
function ringBox(redraw) {
  const err = el('p', { className: 'err', role: 'alert', hidden: true }), bad = (m) => { err.textContent = m; err.hidden = false; };
  if (!S.ring) { const b = el('button', { type: 'button', className: 'btn wide', textContent: 'לקבל קישור לחברות', onclick: async () => {
    if (!S.who.trim()) { bad('קודם כותבים למעלה למי הברכה'); return $('who')?.focus(); } if (b.disabled) return; b.disabled = true; b.textContent = 'מכינים את הקישור'; err.hidden = true;
    try { const r = await ringDo('open', { who: S.who.trim(), from: S.from.friends ?? G.friends.from, wishes: S.wishes }); S.ring = { key: r.key, own: r.own }; S.wishes = r.wishes; save(); redraw(); pull(redraw); } catch (x) { bad(x.user ? x.message : 'משהו השתבש, נסו שוב בעוד רגע'); b.disabled = false; b.textContent = 'לקבל קישור לחברות'; } } });
    return el('div', { className: 'box' }, el('h3', { ariaLevel: '2', textContent: 'או שולחים לחברות קישור, וכל אחת כותבת לבד' }), el('p', { textContent: 'שולחים קישור אחד לקבוצה. כל חברה כותבת ברכה, והיא נכנסת לסרטון.' }), err, b); }
  const u = ringUrl(), copy = el('button', { type: 'button', className: 'btn two', textContent: 'להעתיק את הקישור', onclick: async () => { try { await navigator.clipboard.writeText(u); copy.textContent = 'הקישור הועתק'; setTimeout(() => (copy.textContent = 'להעתיק את הקישור'), 2500); } catch { bad('לא הצלחנו להעתיק, לחצו על השליחה בוואטסאפ'); } } });
  return el('div', { className: 'box' }, el('h3', { ariaLevel: '2', textContent: 'הקישור לחברות מוכן' }), el('p', { textContent: 'שולחים אותו לקבוצה, וכל ברכה שחברה כותבת מופיעה כאן תוך חצי דקה. כשכולן כתבו, ממשיכים לתשלום והקישור נסגר.' }), el('div', { className: 'go' }, el('a', { className: 'btn', target: '_blank', rel: 'noopener', href: 'https://wa.me/?text=' + encodeURIComponent(`מכינים ל${S.who.trim()} סרטון ברכה מכולן. כותבים שם וברכה קצרה, והן נכנסות לסרטון:\n${u}`), textContent: 'לשלוח בוואטסאפ' }), copy), err);
}
/* הברכות של החברות */
function group() {
  const mn = el('input', { id: 'mn', maxLength: 12, placeholder: 'שם החברה', ariaLabel: 'שם החברה', autocomplete: 'off' }), mw = el('input', { id: 'mw', maxLength: 20, placeholder: 'הברכה שלה, למשל: חיבוק ענק', ariaLabel: 'הברכה שלה, עד 20 אותיות', autocomplete: 'off' }), me = el('p', { className: 'err', role: 'alert', hidden: true });
  const add = el('button', { type: 'button', className: 'btn two', textContent: 'להוסיף את הברכה לסרטון', onclick: () => { const n = mn.value.trim(), t = mw.value.trim(); me.hidden = !!(n && t); if (!n || !t) { me.textContent = n ? 'חסרה הברכה' : 'חסר השם של החברה'; (n ? mw : mn).focus(); return; } const ok = () => { mn.value = mw.value = ''; page = pages('friends', S) - 1; save(); draw(); ed.paint(); mn.focus(); }; if (!API || !S.ring) { S.wishes.push({ n, t }); return ok(); } add.disabled = true; ringDo('add', { key: S.ring.key, n, t }).then((r) => { S.wishes = r.wishes; ok(); }, (x) => { me.textContent = x.message; me.hidden = false; }).finally(() => { add.disabled = false; }); } });
  const box = el('div', { className: 'box' }), draw = () => {
    const list = el('ul', { className: 'wl' }); S.wishes.forEach((w, i) => list.append(row(w, i, () => { const off = (l) => { S.wishes = l; page = 0; save(); draw(); ed.paint(); }; if (!API || !S.ring) return off(S.wishes.filter((_, j) => j !== i)); ringDo('drop', { own: S.ring.own, i: w.i }).then((r) => off(r.wishes), (x) => { me.textContent = x.message; me.hidden = false; }); })));
    box.replaceChildren(...[el('h3', { ariaLevel: '2', textContent: 'הברכות של החברות' }), el('p', { textContent: `כותבים שם של חברה וברכה קצרה, עד 20 אותיות, והן מופיעות בסרטון על בלון משלה. אפשר להוסיף כמה חברות שרוצים.` }), ...(S.wishes.length < MAXF ? [mn, mw, me, add] : []),
      API ? ringBox(() => { draw(); ed.paint(); }) : el('div', { className: 'box' }, el('h3', { ariaLevel: '2', textContent: 'או שולחים לחברות קישור, וכל אחת כותבת לבד' }), el('p', { textContent: 'שולחים קישור אחד לקבוצה. כל חברה כותבת ברכה, והיא נכנסת לסרטון.' }), el('a', { className: 'btn two', href: '#friend', textContent: 'לראות מה החברה רואה' })),
      el('p', { className: 'price', textContent: S.wishes.length ? `${S.wishes.length === 1 ? 'ברכה אחת בסרטון' : S.wishes.length + ' ברכות בסרטון'}${pages('friends', S) > 2 ? `, והסרטון מתארך ל-${Math.round((frames('friends', S) + 60) / 24)} שניות, כדי שיהיה זמן לקרוא את כולם` : ''}` : 'עוד אין ברכות בסרטון' }), list,
      S.wishes.length > PER ? el('button', { type: 'button', className: 'link', textContent: `לבלונים הבאים (מסך ${page + 1} מתוך ${pages('friends', S)})`, onclick: () => { page = (page + 1) % pages('friends', S); draw(); ed.paint(); } }) : null,
      S.wishes.length ? null : el('button', { type: 'button', className: 'btn two', textContent: 'למלא 5 ברכות לדוגמה', onclick: () => { S.wishes = [...EX, { n: 'נועה', t: 'גאה בך' }]; save(); draw(); ed.paint(); } })].filter(Boolean));
   
  }; draw(); pull(() => { draw(); ed.paint(); }); return box;
}
$('pl').onclick = () => { if (ed.intro) { ed.v.currentTime = 6.3; ed.intro = false; ed.v.muted = true; $('plt').textContent = 'לראות מההתחלה'; } else { ed.whole(); $('plt').textContent = 'חזרה לכתיבה'; } };

/* הדף שהחברה רואה */
async function friend(key) {
  const [, look] = String(key ?? '').split('.'), fid = key ? (G[look]?.group ? look : 'friends') : G[S.id].group ? S.id : 'friends'; if (key) key = key.split('.')[0]; // העיצוב שנבחר עובר בקישור
  const f = $('ff'), far = !!key, back = document.querySelector('#friend .top .link'); back.hidden = far; let R = { who: S.who || 'מיכל', from: S.from.friends ?? G.friends.from, wishes: S.wishes };
  if (far) { const me = turn; fp?.stop(); $('fv').hidden = true; f.replaceChildren(el('h2', { ariaLevel: '1', textContent: 'רגע, פותחים את הדף' }));
    try { if (!API) throw mine('הקישור הזה עוד לא פעיל'); R = await call(API + '?b=' + encodeURIComponent(key), {}, 45000, 'התשובה מתעכבת, נסו שוב'); if (me !== turn) return; }
    catch (x) { if (me === turn) f.replaceChildren(el('h2', { ariaLevel: '1', textContent: x.user ? x.message : 'משהו השתבש, נסו שוב בעוד רגע' }), el('div', { className: 'go' }, el('button', { type: 'button', className: 'btn two', textContent: 'לנסות שוב', onclick: () => friend(key) }), el('a', { className: 'btn', href: '#home', textContent: 'לשלוח ברכה משלך' }))); return; } }
  $('fv').hidden = false; let n = '', t = ''; const who = R.who, full = R.wishes.length >= MAXF; const mine = () => ({ n: n || 'השם שלך', t: t || 'הברכה שלך' });
  const get = () => { const base = R.wishes.length % PER, w = R.wishes.slice(R.wishes.length - base); return { who, from: R.from, f: far ? { mid: 'בשעה טובה' } : S.f, wishes: [...w, mine()] }; };
  view = get; if (far && fp && !calm) setTimeout(() => fp.play(), 0); fp ??= new Player($('fs'), fid, () => view(), { full: true }); fp.set(fid);
  if (full) return f.replaceChildren(el('h2', { ariaLevel: '1', textContent: `כל הבלונים של ${who} כבר מלאים` }), el('p', { textContent: 'אפשר לשלוח לה ברכה משלך' }), el('a', { className: 'btn', href: '#berachot', textContent: 'לבחור ברכה' }));
  $('fv').classList.add('crop'); const err = el('p', { className: 'err', role: 'alert', hidden: true }), wt = el('input', { id: 'ft', maxLength: 20, placeholder: 'חיבוק ענק', autocomplete: 'off', oninput: (e) => { t = e.target.value; fp.paint(); } });
  const names = R.wishes.map((w) => w.n);
  f.replaceChildren(el('div', {}, el('h2', { ariaLevel: '1', textContent: `מכינים סרטון ברכה ל${who}` }), el('p', { style: 'margin-top:10px', textContent: names.length ? `${names.slice(0, 3).join(', ')}${names.length > 3 ? ' ועוד' : ''} כבר כתבו ל${who}, ועכשיו תורך` : `כותבים כמה מילים, והן מופיעות בסרטון עם השם שלך` })),
    field('איך קוראים לך?', el('input', { id: 'fn', maxLength: 12, placeholder: 'נועה', autocomplete: 'given-name', oninput: (e) => { n = e.target.value; fp.paint(); } })), field(`מה לכתוב ל${who}?`, wt, 'עד 20 אותיות, כדי שיהיה קל לקרוא'),
    el('div', { className: 'ide' }, ...['המון נחת', 'חיבוק ענק', 'גאה בך', 'בשעה טובה', 'לישון כשאפשר'].map((x) => el('button', { type: 'button', textContent: x, onclick: () => { t = wt.value = x; fp.paint(); } }))), err,
    el('button', { className: 'btn wide', textContent: 'להוסיף את הברכה שלי', onclick: async (e) => { if (!n.trim() || !t.trim()) { err.textContent = !n.trim() ? 'חסר השם שלך' : 'חסרה הברכה'; err.hidden = false; $(!n.trim() ? 'fn' : 'ft').focus(); return; } const b = e.currentTarget, all = [...get().wishes.slice(0, -1), { n: n.trim(), t: t.trim() }]; if (far) { if (b.disabled) return; b.disabled = true; b.textContent = 'רגע, הברכה נכנסת לסרטון'; err.hidden = true; try { await ringDo('add', { key, n: n.trim(), t: t.trim() }); } catch (x) { err.textContent = x.user ? x.message : 'משהו השתבש, נסו שוב בעוד רגע'; err.hidden = false; b.disabled = false; b.textContent = 'להוסיף את הברכה שלי'; return; } } else { S.wishes.push({ n: n.trim(), t: t.trim() }); save(); } view = () => ({ who, from: R.from, wishes: all }); $('fv').classList.remove('crop'); fp.o.full = false; fp.v.currentTime = 0; fp.play();
      f.replaceChildren(el('h2', { ariaLevel: '1', textContent: `הברכה שלך נכנסה לסרטון` }), el('p', { textContent: `כשכולן יכתבו, ${who} תקבל את הסרטון` }), el('div', { className: 'box' }, el('h3', { ariaLevel: '2', textContent: 'גם לך יש למי לשלוח?' }), el('p', { textContent: 'לידה, יום הולדת או סתם חיבוק: פותחים ברכה חדשה תוך דקה' }), el('a', { className: 'btn', href: '#berachot', textContent: 'לראות את הברכות' })), far ? '' : el('a', { className: 'link', href: '#order', textContent: 'חזרה לדף של מי שפתחה את הברכה' })); scrollTo(0, 0); } }));
}

/* ---------- שליחת ההזמנה למערכת ---------- */
let sending = false, sent;
const mine = (m, retry) => Object.assign(new Error(m), { user: true, retry });
/* בקשה פשוטה, בלי כותרות מיוחדות: גוגל לא עונה לבדיקה המקדימה של הדפדפן */
async function call(url, opt, ms, late) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms); let r;
  try { r = await (await fetch(url, { ...opt, signal: c.signal })).text(); } catch { throw mine(navigator.onLine === false ? 'אין חיבור לאינטרנט, לחצו שוב כשהוא יחזור' : c.signal.aborted ? late : 'לא הצלחנו להתחבר, בדקו את האינטרנט ולחצו שוב', true); } finally { clearTimeout(t); }
  try { r = JSON.parse(r); } catch { throw mine('משהו השתבש אצלנו, לחצו שוב בעוד רגע או כתבו לשירות הלקוחות', true); }
  if (r.error) throw mine(r.error); return r;
}
const b64 = (b) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.slice(r.result.indexOf(',') + 1)); r.onerror = no; r.readAsDataURL(b); });
/* לוגו קטן נשלח כמו שהוא. תמונה או לוגו גדול מוקטנים, עד 1600 נקודות, כדי שקובץ כבד מהטלפון יעבור */
const packPic = async (p, kd) => {
  let b = kd === 'logo' && /^image\/(png|jpeg|webp)$/.test(p.file.type) && p.file.size < 2e6 ? p.file : null;
  for (const m of [1600, 1000, 600]) { if (b) break; const z = Math.min(1, m / Math.max(p.w, p.h)), c = el('canvas', { width: Math.max(1, Math.round(p.w * z)), height: Math.max(1, Math.round(p.h * z)) }); c.getContext('2d').drawImage(p.img, 0, 0, c.width, c.height); b = await new Promise((ok) => c.toBlob(ok, kd === 'logo' && !p.bg ? 'image/png' : 'image/jpeg', .92)); if (b && b.size > 3e6 && m > 600) b = null; }
  return { type: b.type, data: await b64(b) };
};
/* ההקלטה נשלחת כקובץ פשוט של עד 12 שניות, שנפתח בכל טלפון, לא משנה איפה הוקלטה */
const packVoice = async (blob) => {
  const R = 24000, d = await new OfflineAudioContext(1, 1, R).decodeAudioData(await blob.arrayBuffer()), n = Math.min(d.length, 12 * R), v = new DataView(new ArrayBuffer(44 + n * 2)), ch = [...Array(d.numberOfChannels)].map((_, i) => d.getChannelData(i));
  [[0, 0x52494646], [8, 0x57415645], [12, 0x666d7420], [36, 0x64617461]].forEach(([o, x]) => v.setUint32(o, x)); [[4, 36 + n * 2], [16, 16], [24, R], [28, R * 2], [40, n * 2]].forEach(([o, x]) => v.setUint32(o, x, true)); [[20, 1], [22, 1], [32, 2], [34, 16]].forEach(([o, x]) => v.setUint16(o, x, true));
  for (let i = 0; i < n; i++) { let s = 0; for (const c of ch) s += c[i] / ch.length; v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true); } return { type: 'audio/wav', data: await b64(new Blob([v])) };
};
async function place() {
  const id = S.id, g = G[id], d = data(id), files = {};
  try { for (const k of ['logo', 'photo']) if (g[k] && pic[k]) files[k] = await packPic(pic[k], k); if (pic.voice && !g.inv) files.voice = await packVoice(pic.voice.blob); } catch (x) { console.error(x); throw mine('לא הצלחנו לצרף את הקובץ, נסו קובץ אחר או הסירו אותו'); }
  if (Object.values(files).some((f) => f.data.length > 1e7)) throw mine('הקובץ גדול מדי, נסו קובץ קטן יותר');
  const q = JSON.stringify({ do: 'order', id, who: g.self || g.solo ? '' : S.who.trim(), from: d.from, msg: d.msg ?? '', f: { ...(KIPA.includes(id) && { gir: worn() ? 'עם כיפה' : 'בלי כיפה' }), ...Object.fromEntries((g.fields ?? []).map(([n, , v]) => [n, S.f[n] ?? (PRE.includes(n) ? v : '')])), ...(S.des?.[id] && { itz: S.des[id] }) }, wishes: g.group ? S.wishes.slice(0, MAXF).map((w) => ({ n: w.n, t: w.t })) : [], ...(g.group && S.ring && { ring: S.ring.own }), mail: dest ? dest.mail : S.mail.trim(), tel: S.tel, ...(join && { club: true }), ...(dest?.wa && { wa: true }), ...(off && { code: off.code }), terms: true, src: source(), api: API, files, ...(TRY && { test: TRY }) });
  /* אותה הזמנה בלחיצה חוזרת מקבלת את אותו סימן, וכך היא לא נרשמת פעמיים */
  if (sent?.q !== q) sent = { q, cid: [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join('') };
  const r = await call(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: q.slice(0, -1) + ',"cid":"' + sent.cid + (S.by === 'bit' ? '","by":"bit"}' : '"}') }, 90000, 'התשובה מתעכבת. אפשר ללחוץ שוב, וההזמנה לא תירשם פעמיים.');
  if (!r.ok || !r.no) throw mine('ההזמנה לא נרשמה, לחצו שוב בעוד רגע', true);
  const again = S.last?.no === r.no; return [{ no: r.no, price: r.price, full: r.full, test: !!r.test, hand: !!r.hand, wait: !!r.wait, pk: r.pk, id, mail: dest ? dest.mail : S.mail.trim(), ...(dest?.wa && { tel: S.tel.trim() }) }, again ? '' : r.pay, again];
}

/* ההזמנה הבאה מתחילה נקייה. קורה רק אחרי שהתשלום אושר, ועד אז כל מה שכתבו נשאר */
const clean = () => { sent = off = null; Object.assign(S, { who: '', msg: {}, from: {}, f: {}, des: {}, wishes: [], ring: null, kod: '' }); Object.assign(pic, { logo: null, photo: null, voice: null }); };
/* קוד הנחה: השרת בודק אותו מול המייל, וגם המחיר הסופי נקבע אצלו. כאן רק מראים כמה זה יוצא. off: {code, mail, percent} */
let off = null, join = false, dest = null; const post = (b, ms = 45000) => call(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }, ms, 'התשובה מתעכבת, לחצו שוב');
const less = (g) => (off ? Math.round(cost(g) * (100 - off.percent) / 100) : cost(g));
/* הסרה מרשימת הדיוור. מגיעים מהקישור שבתחתית כל מייל: ?k=המפתח#hasara */
function hasara() {
  const f = $('df'), s = new Image(), key = (new URLSearchParams(location.search).get('k') || location.hash.split('=')[1] || '').trim(); s.src = 'a/seal.webp'; s.alt = ''; s.className = 'sew'; $('dv').replaceChildren(s);
  const home = el('a', { className: 'link', href: location.pathname + '#home', textContent: 'לחזור לאתר' }), chat = el('a', { className: 'btn wide', target: '_blank', rel: 'noopener', href: wa('היי, אני רוצה להסיר את המייל שלי מהרשימה של מאחלים בקליק'), textContent: 'לשלוח בקשה בוואטסאפ' });
  if (!/^[\w-]{8,80}$/.test(key)) return f.replaceChildren(el('h2', { ariaLevel: '1', textContent: 'הקישור לא שלם' }), el('p', { textContent: 'פתחו שוב את הקישור מתוך המייל, או כתבו לנו ונסיר אתכם' }), chat, home);
  const err = el('p', { className: 'err', role: 'alert', hidden: true }), go = el('button', { type: 'button', className: 'btn wide', textContent: 'להסיר אותי מהרשימה', onclick: async () => {
    if (go.disabled) return; go.disabled = true; err.hidden = true; go.textContent = 'מסירים'; const me = turn;
    try { if (!API) throw mine('הקישור הזה עוד לא פעיל'); const r = await post({ do: 'leave', key }); if (!r.ok) throw mine('משהו השתבש, לחצו שוב בעוד רגע'); if (me === turn) { const h = el('h2', { ariaLevel: '1', tabIndex: -1, textContent: 'הוסרתם מהרשימה' }); f.replaceChildren(h, el('p', { textContent: 'לא נשלח לכם יותר עדכונים, אבל מיילים על הזמנות שלכם ימשיכו להגיע' }), home); h.focus(); } }
    catch (x) { if (!x.user) console.error(x); err.textContent = x.user ? x.message : 'משהו השתבש, לחצו שוב בעוד רגע'; err.hidden = false; go.disabled = false; go.textContent = 'להסיר אותי מהרשימה'; } } });
  f.replaceChildren(el('h2', { ariaLevel: '1', textContent: 'להפסיק לקבל עדכונים?' }), el('p', { textContent: 'נסיר את המייל שלכם מרשימת הדיוור' }), err, go, home);
}
const mailBad = (v) => { const at = v.trim(); if (!/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(at)) return 'חסר מייל תקין'; if (/\.(con|cmo|comm|co\.li)$|@(gmial|gmal|gamil|gmai)\./i.test(at)) return 'נראה שיש טעות במייל, בדקו אותו שוב'; return ''; };
/* מצטרפים למועדון מהאתר, גם בלי לקנות. הקוד מופיע מיד על המסך, וגם נשלח במייל */
{ const f = $('mf'), m = $('mm'), ok = $('mo'), b = $('mb'), err = $('me'), bad = (t, x) => { err.textContent = t; err.hidden = false; x?.focus(); };
  f.onsubmit = async (e) => {
    e.preventDefault(); if (b.disabled) return; err.hidden = true; const no = mailBad(m.value); if (no) return bad(no, m); if (!ok.checked) return bad('כדי להצטרף, סמנו שאתם רוצים לקבל עדכונים במייל', ok);
    b.disabled = true; b.textContent = 'רגע, מצרפים אתכם';
    try {
      if (!API) throw mine('ההצטרפות תיפתח עם פתיחת החנות'); const at = m.value.trim(), r = await post({ do: 'join', mail: at, yes: true, ...(TRY && { test: TRY }) }); if (!r.ok) throw mine('משהו השתבש, לחצו שוב בעוד רגע');
      const h = el('h3', { ariaLevel: '3', tabIndex: -1, textContent: r.code ? 'ברוכים הבאים למועדון' : 'המייל הזה כבר במועדון' });
      if (r.code) { S.kod = r.code; if (!S.mail) S.mail = at; save(); const c = el('button', { type: 'button', className: 'btn two', textContent: 'להעתיק את הקוד', onclick: async () => { try { await navigator.clipboard.writeText(r.code); c.textContent = 'הקוד הועתק'; } catch { c.textContent = r.code; } } }); f.replaceChildren(h, el('p', { textContent: `זה הקוד שלכם ל-${r.percent}% הנחה:` }), el('bdi', { className: 'kd', id: 'mk', textContent: r.code }), el('div', { className: 'go' }, el('a', { className: 'btn', href: '#hakol', textContent: 'לבחור ברכה' }), c), el('small', { textContent: (r.sent ? 'שלחנו אותו גם למייל. ' : 'כדאי לשמור אותו. ') + 'הקוד לשימוש אחד, עם המייל שכתבתם' })); }
      else f.replaceChildren(h, el('p', { textContent: 'אם נשאר לכם קוד הנחה, שלחנו אותו שוב למייל' }), el('a', { className: 'btn', href: '#hakol', textContent: 'לבחור ברכה' }));
      h.focus();
    } catch (x) { if (!x.user) console.error(x); bad(x.user ? x.message : 'משהו השתבש, לחצו שוב בעוד רגע'); b.disabled = false; b.textContent = 'להצטרף ולקבל קוד'; } }; }
/* תשלום: בחנות האמיתית הכפתור רושם את ההזמנה ועובר ישר לדף התשלום */
function checkout() {
  const g = G[S.id], err = el('p', { className: 'err', role: 'alert', hidden: true }), mail = el('input', { id: 'cm', type: 'email', value: S.mail, placeholder: 'name@mail.com', dir: 'ltr', autocomplete: 'email', oninput: (e) => { S.mail = e.target.value; save(); if (off && off.mail !== S.mail.trim().toLowerCase()) { off = null; told('שיניתם את המייל, לחצו שוב על בדיקת הקוד'); price(); } } }), tel = el('input', { id: 'cp', type: 'tel', value: S.tel ?? '', placeholder: '050-0000000', dir: 'ltr', autocomplete: 'tel', oninput: (e) => { S.tel = e.target.value; save(); } });
  /* אישור התקנון. תמיד מתחיל בלי סימון, ובלעדיו אי אפשר להזמין. חברת הסליקה דורשת את זה */
  const terms = el('input', { type: 'checkbox', id: 'ct', required: true, onchange: () => { err.hidden = true; } });
  const wait = el('p', { role: 'status', hidden: true, textContent: 'זה לוקח קצת יותר מהרגיל, נא להשאיר את הדף פתוח' }), bad = (m, f) => { err.textContent = m; held(m, err); err.hidden = false; f?.focus(); };
  const okMail = () => mailBad(mail.value), badTel = () => (/^(\+?972|0)5\d{8}$/.test(tel.value.replace(/[\s-]/g, '')) ? '' : way === 'mail' ? 'חסר מספר נייד תקין' : 'חסר מספר וואטסאפ תקין');
  /* מועדון: סימון חופשי, תמיד מתחיל ריק */
  join = false; const club = el('input', { type: 'checkbox', id: 'cn', onchange: () => { join = club.checked; lay(); } });
  /* לאן לשלוח: וואטסאפ, מייל, או שניהם. מי שבוחר וואטסאפ כותב רק נייד. המועדון וקוד ההנחה שייכים למייל, ולכן כשמשתמשים בהם נפתח לידם גם שדה המייל */
  const invName = g.inv ? 'ההזמנה המונפשת' : 'הברכה', both = !!S.kod || !!off; let way = WAON ? (both ? 'both' : ['wa', 'mail', 'both'].includes(S.way) ? S.way : 'wa') : 'mail';
  const radio = (v, t) => el('label', {}, el('input', { type: 'radio', name: 'way', value: v, checked: way === v, onchange: () => { way = S.way = v; save(); err.hidden = true; lay(); } }), el('span', { textContent: t })), ways = WAON ? el('fieldset', { className: 'ways' }, el('legend', { className: 'l', textContent: `לאן לשלוח את ${invName}?` }), el('div', {}, radio('wa', 'וואטסאפ'), radio('mail', 'מייל'), radio('both', 'גם וגם'))) : null;
  const mf = field(g.inv ? 'לאיזה מייל לשלוח את ההזמנה המונפשת?' : 'לאיזה מייל לשלוח את הברכה?', mail), tf = field('מספר נייד, אם נצטרך לשאול משהו', tel), needMail = () => way !== 'wa' || club.checked;
  const lay = () => {
    if (!WAON) return; const wa1 = way !== 'mail', code = !kbox.hidden; tf.firstChild.textContent = wa1 ? 'מספר הוואטסאפ שלכם' : 'מספר נייד, אם נצטרך לשאול משהו'; ts.hidden = !wa1;
    mf.hidden = way === 'wa' && !club.checked && !code; mf.firstChild.textContent = way !== 'wa' ? 'המייל שלכם' : code ? 'המייל שבו קיבלתם את הקוד' : 'המייל שלכם, לקוד ולעדכונים';
    /* מזיזים שדה רק אם הוא לא במקום, כדי לא לאבד את הסמן */
    const put = (x, after) => { if (after.nextElementSibling !== x) after.after(x); }; if (way === 'mail') { put(mf, ways); put(tf, mf); } else { put(tf, ways); if (way === 'both') put(mf, tf); else if (code) put(mf, kopen); else put(mf, cl0); }
  };
  const ts = el('small', { hidden: true, textContent: 'לכאן יגיעו אישור ההזמנה והסרטון, בלי פרסומות' }); if (WAON) tf.append(ts);
  const payText = () => (TRY ? 'לשלוח הזמנת ניסוי' : `לשלם בכרטיס אשראי, ${less(g)} ₪`), bitText = () => `לשלם בביט, ${less(g)} ₪`, sum = el('strong', {}), was0 = el('s', { hidden: true }), note = el('p', { role: 'status', id: 'cs' }), told = (t, no) => { note.textContent = t; note.className = no ? 'err' : ''; held(t, note); };
  const held = (t, box) => { const n = /שמור להזמנה (\d+)/.exec(t)?.[1]; if (n && S.last?.wait && String(S.last.no) === n) box.append(el('button', { type: 'button', className: 'btn two wide', id: 'cl', textContent: `לשלם על הזמנה ${n}`, onclick: () => { dlg.close(); location.hash = 'done'; } })); };
  const price = () => { sum.textContent = less(g) + ' ₪'; was0.hidden = !off; was0.textContent = cost(g) + ' ₪'; if (!sending) { go.textContent = payText(); bit.textContent = bitText(); } };
  const kod = el('input', { id: 'ck', maxLength: 24, dir: 'ltr', autocomplete: 'off', autocapitalize: 'characters', spellcheck: false, value: off?.code ?? S.kod ?? '', oninput: () => { if (off) { off = null; price(); } told(''); }, onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); test.click(); } } });
  const test = el('button', { type: 'button', className: 'btn two', id: 'cb', textContent: 'לבדוק', onclick: async () => {
    if (test.disabled || sending) return; const code = kod.value.trim().toUpperCase().replace(/[\s-]/g, ''), at = mail.value.trim().toLowerCase(); if (!code) { told('כתבו את הקוד', true); return kod.focus(); } if (okMail()) { told('קודם כתבו למעלה את המייל שאליו קיבלתם את הקוד', true); return mail.focus(); }
    off = null; price(); test.disabled = true; told('בודקים');
    try { if (!API) throw mine('הקוד נבדק רק באתר הפעיל'); const r = await post({ do: 'code', code, mail: at, ...(TRY && { test: TRY }) }); if (!r.ok || !(r.percent > 0 && r.percent < 100)) throw mine('הקוד לא מתאים'); if (kod.value.trim().toUpperCase().replace(/[\s-]/g, '') !== code || mail.value.trim().toLowerCase() !== at) told(''); else { off = { code, mail: at, percent: r.percent }; told(`הקוד התקבל, ${r.percent}% הנחה`); } }
    catch (x) { if (!x.user) console.error(x); told(x.user ? x.message : 'משהו השתבש, לחצו שוב בעוד רגע', true); } finally { test.disabled = false; price(); } } });
  const kbox = el('div', { className: 'kod', hidden: !off && !S.kod }, el('label', { className: 'l', htmlFor: 'ck', textContent: 'קוד ההנחה' }), kod, test), kopen = el('button', { type: 'button', className: 'link', id: 'co', textContent: 'יש לי קוד הנחה', ariaExpanded: String(!!off || !!S.kod), onclick: () => { kbox.hidden = !kbox.hidden; kopen.setAttribute('aria-expanded', !kbox.hidden); lay(); if (!kbox.hidden) kod.focus(); } });
  let cl0; const buy = async (by) => {
    if (sending) return; const m = needMail() ? okMail() : '', n = badTel(); if (n && way !== 'mail') return bad(n, tel); if (m) return bad(m, mail); if (n) return bad(n, tel);
    dest = WAON ? { wa: way !== 'mail', mail: needMail() || off ? mail.value.trim() : '' } : null;
    if (!terms.checked) return bad('כדי להמשיך, סמנו שקראתם ואישרתם את התקנון', terms);
    if (!API) return bank(g);
    S.by = by; const slow = setTimeout(() => { wait.hidden = false; }, 8000), lock = [go, bit, mail, tel, terms, club, kod, test, ...(ways ? ways.querySelectorAll('input') : [])]; sending = true; err.hidden = true; lock.forEach((x) => (x.disabled = true)); (by ? bit : go).textContent = 'שולחים את ההזמנה';
    try { const [o, pay, again] = await place(); S.last = o; S.ring = null; if (!o.wait) clean(); save(); next = !o.wait ? '' : /^https:\/\//.test(pay) ? pay : again ? 'open' : 'shut'; location.hash = 'done'; } catch (x) { if (!x.user) console.error(x); bad(x.user ? x.message : 'משהו השתבש, לחצו שוב בעוד רגע'); if (ways && /בחרו מייל/.test(x.message)) { way = 'mail'; ways.querySelector('[value=mail]').checked = true; lay(); mail.disabled = false; mail.focus(); } if (off && /קוד/.test(x.message)) { off = null; told(''); } } finally { clearTimeout(slow); sending = false; wait.hidden = true; lock.forEach((x) => (x.disabled = false)); price(); } };
  const go = el('button', { type: 'button', className: 'btn wide', id: 'gc1', textContent: payText(), onclick: () => buy('') }), bit = el('button', { type: 'button', className: 'btn two wide', id: 'gb1', textContent: bitText(), hidden: !!TRY, onclick: () => buy('bit') });
  say(dlg, el('h3', { ariaLevel: '2', textContent: 'עוד רגע זה מוכן' }), el('div', { className: 'sum' }, el('span', { textContent: `${nameOf(S.id)}${S.f.gir ? ', ' + S.f.gir : ''}${g.self || g.solo ? '' : ', ל' + S.who}` }), el('span', { className: 'px' }, was0, ' ', sum)), ways, mf, tf, el('div', {}, kopen, kbox, note), cl0 = el('label', { className: 'ok' }, club, el('span', { textContent: 'אני רוצה להצטרף למועדון ולקבל במייל עדכונים ומבצעים. אחרי ההזמנה מקבלים קוד ל-10% הנחה על הקנייה הבאה. אפשר להסיר את עצמכם בכל רגע.' })),
    el('label', { className: 'ok' }, terms, el('span', {}, 'קראתי ואישרתי את ', el('a', { href: '#takanon', textContent: 'התקנון', onclick: (e) => { e.preventDefault(); doc('takanon', over); } }))), err,
    go, bit, wait, el('p', { textContent: TRY ? (WAON ? 'ניסוי בלי תשלום. בוואטסאפ הסרטון מגיע למספר שכתבת, ובמייל רק למיטל' : 'ניסוי בלי תשלום, והסרטון יישלח רק למייל של מיטל') : API ? `${g.inv ? 'ההזמנה המונפשת' : 'הברכה'} יוצאת אליכם אחרי התשלום, ואפשר לבטל עד 10 דקות מרגע ההזמנה` : 'משלמים בכרטיס אשראי או בביט, ואפשר לבטל עד 10 דקות מרגע ההזמנה', style: 'text-align:center' })); lay(); price(); if (S.kod && !off && API && !okMail()) test.click(); // הקוד מהמועדון כבר בפנים
}
const bank = (g) => say2(el('h3', { ariaLevel: '2', textContent: 'כאן נפתח דף התשלום' }), el('p', { textContent: `הלקוחה עוברת לדף המאובטח של חברת הסליקה ומשלמת ${less(g)} ₪. פרטי הכרטיס נשארים שם, והקבלה יוצאת אליה לבד.` }), el('button', { className: 'btn wide', textContent: 'להמשיך בהדגמה, בלי לשלם', onclick: () => { dlg.close(); location.hash = 'done'; } }));
const say2 = (...k) => dlg.replaceChildren(...k);

/* הסרטון המוכן */
let file, busy, ready4, next = ''; // next: מה עושים במסך שאחרי ההזמנה. כתובת של דף תשלום, open או shut
/* המסך שאחרי ההזמנה. "שולם" כתוב בו רק אחרי שהשרת בדק מול מורנינג */
const askPay = (o, more) => call(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ do: 'pay', no: o.no, pk: o.pk, api: API, ...more }) }, 45000, 'התשובה מתעכבת, לחצו שוב');
function placed() {
  const o = S.last, g = o && G[o.id], me = turn, act = next; next = ''; if (!g && act !== 'lost') { location.hash = 'order'; return; }
  const s = new Image(), P = (...k) => el('p', {}, ...k), to = () => el('bdi', { textContent: o.mail }), lnum = () => el('bdi', { dir: 'ltr', textContent: o.tel }), at2 = () => (!o.tel ? ['למייל ', to()] : o.mail ? ['בוואטסאפ למספר ', lnum(), ' ולמייל ', to()] : ['בוואטסאפ למספר ', lnum()]);
  /* בלי מייל מורנינג לא שולחת את הקבלה, ולכן פותחים אותה מכאן */
  const kabala = () => { if (!o.tel || o.mail || o.test) return []; const b = el('button', { type: 'button', className: 'link', textContent: 'לקבלה על התשלום', onclick: async () => { if (b.disabled) return; b.disabled = true; b.textContent = 'מביאים את הקבלה'; let u = ''; try { u = (await askPay(o, { doc: true })).doc; } catch (x) { if (!x.user) console.error(x); } b.disabled = false; if (!/^https:\/\//.test(u ?? '')) { b.textContent = 'הקבלה עוד לא מוכנה, לנסות שוב'; return; } const a = el('a', { className: 'link', href: u, target: '_blank', rel: 'noopener', textContent: 'הקבלה מוכנה, לפתוח' }); b.replaceWith(a); a.focus(); } }); return [b]; }; s.src = 'a/seal.webp'; s.alt = ''; s.className = 'sew'; $('dv').replaceChildren(s); $('df').setAttribute('aria-live', 'polite');
  const show = (h, ...k) => $('df').replaceChildren(el('h2', { ariaLevel: '1', textContent: h }), ...(g ? [el('p', { className: 'big', textContent: 'הזמנה מספר ' + o.no })] : []), ...k);
  const more = () => el('a', { className: 'link', href: '#berachot', textContent: 'לברכה נוספת' }), help = () => el('a', { className: 'link', target: '_blank', rel: 'noopener', href: wa(g ? `היי, יש לי שאלה על הזמנה מספר ${o.no}` : 'היי, יש לי שאלה על הזמנה באתר'), textContent: 'שאלה? כתבו לנו' });
  if (act === 'lost') return show('חזרתם מדף התשלום', P(WAON ? 'ההזמנה לא נפתחה בדפדפן הזה. אם התשלום עבר, מגיעה אליכם הודעה עם מספר ההזמנה.' : 'ההזמנה לא נפתחה בדפדפן הזה. אם התשלום עבר, מגיע אליכם מייל עם מספר ההזמנה.'), P(WAON ? 'אם לא הגיעה הודעה, כתבו לנו לפני שמשלמים שוב' : 'אם לא הגיע מייל, כתבו לנו לפני שמשלמים שוב'), help());
  /* מה שהשרת קבע. מכאן אין יותר תשלום על ההזמנה הזאת */
  const settled = (st) => { if (!['paid', 'part', 'off'].includes(st)) return false; o.wait = false; o.st = st; if (st !== 'off') clean(); save(); if (me === turn) { last(); watch(); } return true; };
  const last = () => o.st === 'off' ? show('ההזמנה בוטלה', P('אי אפשר לשלם עליה יותר, ואם שילמתם הכסף יחזור אליכם'), help(), more())
    : o.st === 'part' ? show('התקבל תשלום חלקי', P('הסכום שהתקבל נמוך מהמחיר. ההזמנה שמורה, ואנחנו נחזור אליכם.'), help())
    : o.test ? show('הזמנת הניסוי נרשמה', P((o.st ? 'תשלום הניסיון התקבל. ' : 'אין בה תשלום. ') + 'הסוכן בודק אותה תוך רבע שעה, בשעות הפעילות, ואז היא מחכה לאישור במסך הניהול.'), P((g.inv ? 'אחרי האישור הסרטון מגיע ' : 'אחרי האישור הברכה מגיעה ') + (!o.tel ? 'למייל של מיטל' : o.mail ? 'בוואטסאפ, וגם למייל של מיטל' : 'בוואטסאפ')), fix(o.id), more())
    : show('התשלום התקבל', P(`תודה! ${g.inv ? 'ההזמנה המונפשת' : 'הברכה'} תגיע ${o.id === 'photo' ? 'תוך יום עסקים אחד' : SOON} `, ...at2(), ', וגם תופיע כאן, עם כפתור לשליחה בוואטסאפ'), ...(o.hand ? [P('לפני השליחה אני, מיטל, עוברת על הסרטון בעצמי, כדי שהכול יהיה מושלם')] : []), fix(o.id), ...kabala(), more());
  /* הברכה מוכנה: רואים אותה, ובלחיצה אחת בוחרים למי לשלוח בוואטסאפ. אותו קישור מגיע גם במייל */
  const ready = (u) => { const m = headOf(o.id, '') + '\n' + u; show(g.inv ? 'ההזמנה המונפשת מוכנה' : 'הברכה מוכנה', P('פתחו אותה, ראו שהכול כמו שרציתם, ושלחו'), el('a', { className: 'btn wide', target: '_blank', rel: 'noopener', href: 'https://wa.me/?text=' + encodeURIComponent(m), textContent: 'לשלוח בוואטסאפ' }), el('a', { className: 'btn two wide', target: '_blank', rel: 'noopener', href: u, textContent: g.inv ? 'לראות את הסרטון' : 'לראות את הברכה' }), P('הקישור נשלח גם ', ...at2()), help(), ...kabala(), more()); };
  /* שואלים את השרת פעם בחצי דקה, כל עוד הדף פתוח */
  const watch = async () => { if (me !== turn || !o.pk || o.st === 'off' || o.st === 'part') return; if (!document.hidden) try { const r = await askPay(o); if (me !== turn) return; if (/^https?:\/\//.test(r.link ?? '')) { o.st ||= 'paid'; save(); return ready(r.link); } if (r.st === 'off' && o.st !== 'off') { o.st = 'off'; save(); return last(); } } catch (x) { if (!x.user) console.error(x); } setTimeout(watch, 3e4); };
  if (!o.wait && (o.st || o.test)) { last(); watch(); return; }
  const pay = (t, fresh, by = '') => { const b = el('button', { type: 'button', className: by ? 'btn two wide' : 'btn wide', textContent: t, onclick: () => open(b, fresh, by) }); return b; };
  const pays = (fresh) => [pay(`לשלם בכרטיס אשראי, ${o.price} ₪`, fresh), pay(`לשלם בביט, ${o.price} ₪`, fresh, 'bit')];
  /* מבקשים דף תשלום. השרת בודק קודם אם כבר שולם, כדי שאף אחד לא ישלם פעמיים */
  const open = async (b, fresh, by) => {
    if (b?.disabled) return; if (b) { b.disabled = true; b.textContent = 'פותחים את דף התשלום'; } let why = '';
    try { const r = await askPay(o, { open: true, fresh, ...(by && { by }) }); if (settled(r.st)) return; if (me !== turn) return; if (/^https:\/\//.test(r.pay)) return leave(r.pay); } catch (x) { if (!x.user) console.error(x); else why = x.message; }
    if (me === turn) shut(why);
  };
  const leave = (u) => { delete o.back; save(); show('עוברים לדף התשלום', P('הדף לא נפתח לבד? לחצו כאן'), el('a', { className: 'btn wide', href: u, textContent: `לתשלום מאובטח, ${o.price} ₪` })); location.href = u; };
  const shut = (why) => show('דף התשלום לא נפתח', P('ההזמנה שמורה אצלנו, והיא עוד לא שולמה. אין צורך לכתוב הכול מחדש.'), ...(why ? [P(why)] : []), ...pays(true), P('אחרי התשלום הברכה תגיע ', ...at2()), help());
  /* חזרו מדף התשלום: שואלים את השרת שוב ושוב, עד 40 שניות */
  const check = async () => {
    show('בודקים את התשלום', P('זה לוקח כמה שניות, נא להשאיר את הדף פתוח'));
    for (let t0 = Date.now(), n = 0; n < 9 && Date.now() - t0 < 4e4; n++) { if (n) await new Promise((ok) => setTimeout(ok, 4500)); if (me !== turn) return; try { if (settled((await askPay(o)).st)) return; } catch (x) { if (!x.user) console.error(x); } }
    if (me !== turn) return;
    show('עוד לא קיבלנו אישור על התשלום', P('לפעמים זה לוקח כמה דקות. אם שילמתם, לא משלמים שוב. ברגע שהאישור יגיע, נשלח ' + (o.tel ? 'הודעה ' : 'מייל אל '), ...(o.tel ? at2() : [to()])), el('button', { type: 'button', className: 'btn wide', textContent: 'לבדוק שוב', onclick: check }), el('button', { type: 'button', className: 'link', textContent: 'לא שילמתי, לחזור לדף התשלום', onclick: () => show('נשאר רק לשלם', P('ההזמנה שמורה אצלנו, עכשיו בוחרים איך לשלם'), ...pays(true), help()) }), help());
  };
  if (act === 'shut') return shut(); if (act === 'open') { show('פותחים את דף התשלום'); return open(null, false, S.by); } if (act) return leave(act); if (o.back === 'ok') return check();
  if (o.back) show('התשלום לא הושלם', P('ההזמנה שמורה אצלנו, והיא עוד לא שולמה. אפשר לנסות שוב, גם בכרטיס אחר או בביט.'), ...pays(true), help());
  else show('נשאר רק לשלם', ...(o.full > o.price ? [P(`המחיר אחרי ההנחה: ${o.price} ₪ במקום ${o.full} ₪`)] : []), P('ההזמנה שמורה אצלנו, והיא עוד לא שולמה. אחרי התשלום הברכה תגיע ', ...at2()), ...pays(), fix(o.id), help());
  askPay(o).then((r) => settled(r.st)).catch(() => {}); // אולי כבר שולם, למשל אם הדף נסגר באמצע
}
function done() {
  if (API) return placed();
  const s = new Image(); s.src = 'a/seal.webp'; s.alt = ''; s.className = 'sew'; $('dv').replaceChildren(s);
  $('df').replaceChildren(el('h2', { ariaLevel: '1', textContent: 'ההזמנה התקבלה' }), el('p', { className: 'big', textContent: `הברכה תגיע אליכם במייל ${due()}` }), el('p', { textContent: 'לפני השליחה אני, מיטל, עוברת על הסרטון בעצמי, כדי שהכול יהיה מושלם' }), el('div', { className: 'box' }, el('h3', { ariaLevel: '2', textContent: 'רק בהדגמה' }), el('p', { textContent: 'כאן אפשר לראות כבר עכשיו מה יגיע' }), el('button', { type: 'button', className: 'btn wide', id: 'now', textContent: 'לראות את הברכה המוכנה', onclick: build })), fix(S.id));
}
async function build() {
  if (busy) return; busy = true; const fill = el('i'), bar = el('div', { className: 'bar', role: 'progressbar' }, fill), v = $('dv'), f = $('df'), id = S.id, s = structuredClone(data(id)), t0 = performance.now();
  { const l = new Image(); l.src = 'a/seal.webp'; l.alt = ''; l.className = 'sew'; v.replaceChildren(l); } f.replaceChildren(el('h2', { ariaLevel: '1', textContent: 'מכינים את הברכה' }), bar, el('p', { textContent: 'זה לוקח פחות מדקה ברוב הטלפונים, נא להשאיר את הדף פתוח' }));
  try {
    const b = await make(id, s, (p) => (fill.style.width = p * 100 + '%')); file = new File([b], 'beracha.mp4', { type: 'video/mp4' }); window.__made = { ms: performance.now() - t0, size: b.size }; const u = URL.createObjectURL(b); ready4 = { id, u, who: G[id].solo ? '' : S.who };
    v.replaceChildren(el('video', { src: u, controls: true, playsInline: true, loop: true })); const can = navigator.canShare?.({ files: [file] }), dl = el('a', { className: can ? 'btn two wide' : 'btn wide', href: u, download: 'ברכה.mp4', textContent: 'לשמור את הסרטון' });
    f.replaceChildren(...[el('h2', { ariaLevel: '1', textContent: G[id].self ? 'העדכון שלך מוכן' : G[id].solo ? G[id].solo + ' מוכנה' : `הברכה ל${S.who || 'יולדת'} מוכנה` }), el('p', { textContent: 'לחצו על הסרטון כדי לראות אותו, ואז שלחו' }), can ? el('button', { className: 'btn wide', textContent: 'לשלוח בוואטסאפ', onclick: () => navigator.share({ files: [file] }).catch(() => {}) }) : null, dl, el('a', { className: 'btn two wide', href: '#gift', textContent: 'לראות את המעטפה שהם פותחים' }),
      el('a', { className: 'link', href: '#berachot', textContent: 'לברכה נוספת' })].filter(Boolean));
  } catch (e) { console.error(e); f.replaceChildren(el('h2', { ariaLevel: '1', textContent: 'הדפדפן הזה לא יודע להכין סרטון' }), el('p', { textContent: 'נסו לפתוח את הדף בכרום (בחנות האמיתית נשלח לכם את הסרטון מהשרת)' }), el('a', { className: 'btn', href: '#order', textContent: 'חזרה לברכה' })); }
  busy = false;
}

/* הצד השני: אותו וילון לבן כמו בחנות. נוגעים, הוא נפתח, והברכה מתחילה */
const headOf = (id, who) => (G[id].solo ? 'הגיעה אליכם הזמנה' : G[id].self ? 'הגיע אליכם עדכון קטן' : who ? `${who}, הגיעה ברכה` : 'הגיעה ברכה');
const TAP = 'נוגעים, והווילון נפתח', ASK = [['ואתם,', 34], ['את מי תרגשו', 34], ['היום?', 34]];
/* מה רקום על הוילון: למי, ומי מחכה מאחור */
const sewn = (id, who, from) => (G[id].solo ? [['הגיעה אליכם', 40], ['הזמנה', 40]] : G[id].self ? [['הגיע אליכם', 40], ['עדכון קטן', 40]] : [...(who ? [[who + ',', 54]] : []), ['מחכה כאן משהו', 31], ['מאחורי הווילון', 31]]).concat(from && !G[id].solo ? [[from, 18]] : []);
let vil;
function veil() {
  const cv = vil?.cv ?? el('canvas', { className: 'sheet' }), env = el('button', { type: 'button', className: 'env', ariaLabel: 'לפתוח את הווילון' }), pack = el('div', { className: 'pack' }), box = $('gb'); let rows = [];
  if (!vil) { vil = { cv }; try { vil.c = new Curtain(cv, { still: calm, no: /nogl/.test(location.search) }); if (!vil.c.g) vil.c = null; } catch (e) { console.log('וילון', e.message); vil.c = null; } addEventListener('resize', () => vil.fit?.()); }
  const q = vil.c, dye = () => q?.words((x) => { x.direction = 'rtl'; x.textAlign = 'center'; x.fillStyle = '#000'; const W = Math.min(q.W, 420); let y = 150; rows.forEach(([t, n], i) => { let f = n * Math.min(1.35, W / 255); const set = () => (x.font = `${n > 50 ? 500 : 400} ${f}px Frank`); set(); while (x.measureText(t).width > W * .84 && f > 9) { f -= .5; set(); } if (i) y += f * (n < 20 ? 2.5 : 1.28); x.fillText(t, q.W / 2, y); }); });
  /* הבד נחתך לפי צורת המסך, ולכן הקפלים לא נמתחים */
  vil.fit = async () => {
    if (!q || !cv.isConnected) return; const w = pack.clientWidth, h = pack.clientHeight; if (!w || !h) return; const im = new Image(); im.src = w / h < .78 ? 'a/vilon.webp' : 'a/vilon-r.webp'; await Promise.all([im.decode(), document.fonts.load('400 30px Frank', 'אבג')]).catch(() => {}); if (!im.naturalWidth || !cv.isConnected) return;
    const k = document.createElement('canvas'), H = im.naturalHeight, W = Math.min(im.naturalWidth, H * w / h); k.width = W; k.height = H; k.getContext('2d').drawImage(im, (im.naturalWidth - W) / 2, 0, W, H, 0, 0, W, H); const u = w / h * BH; q.dress(k, u, u * .495, u * .4925); q.size(h * Math.min(devicePixelRatio || 1, 2) / BH); dye(); cv.classList.add('on');
  };
  cv.classList.remove('on'); if (q) { q.off = false; q.go(0, .01); } box.classList.toggle('flat', !q); pack.append(cv, env); if (!q) pack.prepend(el('i', { className: 'shl' }), el('i', { className: 'shl two' }));
  const T = (f, ms) => { const me = turn; setTimeout(() => { if (me === turn) f(); }, calm ? 0 : ms); };
  return { env, pack, say(r) { rows = r; dye(); }, fit: vil.fit,
    open(f) { box.classList.remove('fin'); box.classList.add('open'); q?.go(1, 2); T(f, 1000); T(() => box.classList.add('out'), 2300); },
    shut(f) { if (!box.classList.contains('out')) return; rows = ASK; dye(); box.classList.remove('out'); box.classList.add('shut'); q?.go(0, 1.9); T(() => { box.classList.remove('open', 'shut'); box.classList.add('fin'); f?.(); }, 1900); } };
}
/* מה שרואים כשהוילון נסגר: קודם כול לבחור ברכה */
const mine2 = () => el('a', { className: 'btn', href: '#home', textContent: 'לבחור ברכה' });
function gift(key) {
  if (key) return present(key); const r = ready4, box = $('gb'); if (!r) { location.hash = 'order'; return; }
  const v = el('video', { src: r.u, playsInline: true, preload: 'auto' }), z = veil(), { env, pack } = z, end = el('div', { className: 'go after', inert: true });
  const show = () => z.open(() => { v.currentTime = 0; v.play().catch(() => {}); }), again = el('button', { type: 'button', className: 'btn two', textContent: 'לראות שוב', onclick: () => { end.inert = true; show(); } });
  pack.prepend(v); end.replaceChildren(mine2(), again); box.className = box.classList.contains('flat') ? 'gb flat' : 'gb'; box.replaceChildren(pack, el('div', { className: 'hi' }, el('h2', { ariaLevel: '1', textContent: headOf(r.id, r.who) }), el('p', { textContent: TAP })), end); z.say(sewn(r.id, r.who, '')); z.fit();
  v.onended = () => z.shut(() => { end.inert = false; }); env.onclick = () => { if (/open|fin/.test(box.className)) return; v.play().then(() => { v.pause(); v.currentTime = 0; }).catch(() => {}); show(); };
}

/* הברכה שנפתחת מהקישור במייל: #gift= ואחריו הקוד של ההזמנה.
   היא מתנגנת ישר בדף, עם המילים והקול, בכל טלפון. סרטון לשמירה נוצר רק אם מבקשים */
let gp, held, turn = 0;
/* הצדדים שמסביב לסרטון: הסרטון עצמו, במראה ומטושטש, זז יחד איתו. בסוף כל המסך נצבע בצבע של כרטיס הסיום */
function sides(pack, scr, g) {
  const c = el('canvas', { className: 'far', ariaHidden: 'true' }), x = c.getContext('2d'), K = 16, M = 110; let n = 0;
  const o = { c, go: false,
    draw(src, cream = 0) {
      const pw = pack.clientWidth, ph = pack.clientHeight, w = scr.offsetWidth / K, h = scr.offsetHeight / K; if (!w || !h) return;
      const W = Math.round((pw + 2 * M) / K), H = Math.round((ph + 2 * M) / K); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
      const l = (W - w) / 2, t = (H - h) / 2, a = Math.ceil(l / w), b = Math.max(0, Math.ceil(t / h));
      for (let i = -a; i <= a; i++) for (let j = -b; j <= b; j++) { x.setTransform(i % 2 ? -1 : 1, 0, 0, j % 2 ? -1 : 1, l + (i + (i % 2 ? 1 : 0)) * w, t + (j + (j % 2 ? 1 : 0)) * h); x.drawImage(src, 0, 0, w + .5, h + .5); }
      x.setTransform(1, 0, 0, 1, 0, 0); if (cream) { x.globalAlpha = cream * cream * (3 - 2 * cream); x.fillStyle = '#FBF7EF'; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
    },
    run() { if (o.go) return; o.go = true; const f = () => { if (!o.go || g !== gp || !c.isConnected) { o.go = false; return; } if (n++ % 2 === 0) o.draw(g.v.readyState > 1 ? g.v : g.im); requestAnimationFrame(f); }; f(); } };
  return o;
}
async function present(key) {
  const me = turn, box = $('gb'), t = el('h2', { ariaLevel: '1', textContent: 'הברכה בדרך אליכם' }), p = el('p', { textContent: 'עוד רגע היא כאן' }), z = veil(), { env, pack } = z, end = el('div', { className: 'go after', inert: true });
  env.disabled = true; box.className = box.classList.contains('flat') ? 'gb flat' : 'gb'; box.replaceChildren(pack, el('div', { className: 'hi', role: 'status' }, t, p), end); z.say([['הברכה', 40], ['בדרך אליכם', 40]]); z.fit();
  const fail = (m, retry) => { box.className = 'gb no'; pack.remove(); if (vil?.c) vil.c.off = true; t.textContent = retry ? 'הברכה לא נפתחה' : 'אין כאן ברכה פתוחה'; p.textContent = m; end.className = 'go'; end.inert = false; end.replaceChildren(...[retry ? el('button', { type: 'button', className: 'btn', textContent: 'לנסות שוב', onclick: route }) : null, el('a', { className: 'link', target: '_blank', rel: 'noopener', href: wa('היי, יש לי שאלה על ברכה שהגיעה במייל'), textContent: 'לכתוב לנו בוואטסאפ' }), el('a', { className: 'link', href: '#home', textContent: 'לאתר מאחלים בקליק' })].filter(Boolean)); };
  if (!API) return fail('הקישור הזה עוד לא פעיל');
  let r; const got = {};
  try {
    r = await call(API + '?g=' + encodeURIComponent(key), {}, 45000, 'התשובה מתעכבת, נסו שוב'); if (!G[r.id]) throw mine('הברכה הזאת כבר לא באתר, כתבו לנו ונשלח אותה אליכם');
    for (const [k, f] of Object.entries(r.files ?? {})) { const b = new Blob([Uint8Array.from(atob(f.data), (c) => c.charCodeAt(0))], { type: f.type }); got[k] = k === 'voice' ? { blob: b, url: URL.createObjectURL(b) } : await openPic(k, b); }
  } catch (x) { if (!x.user) console.error(x); if (me === turn) fail(x.user ? x.message : 'משהו השתבש, נסו שוב', x.retry || !x.user); return; }
  if (me !== turn) return;
  held ??= { ...pic }; Object.assign(pic, { logo: null, photo: null, voice: null }, got);
  const s = { who: String(r.who ?? ''), from: String(r.from ?? ''), msg: String(r.msg ?? ''), f: r.f ?? {}, wishes: r.wishes ?? [] }, scr = el('div'), W = 720, vo = got.voice && new Audio(got.voice.url), at = G[r.id].voice ?? 2.4; let on = false;
  const shut = () => { if (me === turn) z.shut(() => { end.inert = false; }); };
  /* בסוף הסרטון נחתמת החותמת, כמו בסרטון שנשמר, ואז הוילון נסגר */
  const seal = () => { const g = gp; far.go = false; const l = el('canvas', { width: W, height: W * 16 / 9 }), q = l.getContext('2d'), t0 = performance.now(); q.drawImage(g.v, 0, 0, l.width, l.height); q.drawImage(g.c, 0, 0); g.stop(); const step = () => { if (g !== gp || g.intro) return; const n = calm ? 59 : Math.min(59, Math.floor((performance.now() - t0) / 1000 * 24)); stamp(g.x, W, l, n); far.draw(l, Math.min(1, n / 14)); if (n < 59) requestAnimationFrame(step); else setTimeout(shut, calm ? 0 : 500); }; requestAnimationFrame(step); };
  const g = gp = new Player(scr, r.id, () => s, { w: W, end: seal }); g.v.preload = 'auto'; const far = sides(pack, scr, g); pack.prepend(far.c, scr);
  /* הקול מתנגן מנגן שנפתח כבר בלחיצה, אחרת טלפונים חוסמים אותו */
  let said; if (vo) { vo.onended = () => (g.v.volume = 1); g.v.addEventListener('timeupdate', () => { if (g.intro && !said && g.v.currentTime >= at) { said = true; g.v.volume = .26; vo.play().catch(() => {}); } }); }
  const start = () => { on = true; far.run(); vo?.pause(); g.whole(); if (vo) { said = false; vo.currentTime = 0; g.say = vo; } };
  const own = mine2(), url = location.origin + location.pathname + '#gift=' + key, again = el('button', { type: 'button', className: 'btn two', textContent: 'לראות שוב', onclick: () => { end.inert = true; z.open(start); } });
  const share = el('button', { type: 'button', className: 'btn two', textContent: 'לשלוח את הקישור', onclick: () => { const m = headOf(r.id, s.who); navigator.share ? navigator.share({ text: m, url }).catch(() => {}) : window.open('https://wa.me/?text=' + encodeURIComponent(m + '\n' + url), '_blank', 'noopener'); } });
  const keep = el('button', { type: 'button', className: 'btn two', textContent: 'להכין סרטון לשמירה', onclick: async () => {
    if (busy) return; busy = true; g.stop(); const fill = el('i'); end.replaceChildren(el('p', { textContent: 'מכינים את הסרטון, נא להשאיר את הדף פתוח' }), el('div', { className: 'bar', role: 'progressbar' }, fill));
    try {
      const b = await make(r.id, s, (x) => (fill.style.width = x * 100 + '%')); if (me !== turn) return; const f = new File([b], 'beracha.mp4', { type: 'video/mp4' }), u = URL.createObjectURL(b); scr.replaceWith(el('video', { src: u, controls: true, playsInline: true, preload: 'auto' }));
      end.replaceChildren(...[el('a', { className: 'btn', href: u, download: G[r.id].inv ? 'הזמנה.mp4' : 'ברכה.mp4', textContent: 'לשמור את הסרטון' }), navigator.canShare?.({ files: [f] }) ? el('button', { type: 'button', className: 'btn two', textContent: 'לשלוח את הסרטון', onclick: () => navigator.share({ files: [f] }).catch(() => {}) }) : null, share, own].filter(Boolean));
    } catch (x) { console.error(x); if (me === turn) end.replaceChildren(el('p', { className: 'err', role: 'alert', textContent: 'הדפדפן הזה לא יודע לשמור את הסרטון. פתחו את הקישור בכרום במחשב, או כתבו לנו ונשלח לכם אותו.' }), again, share, own); } finally { busy = false; } } });
  t.textContent = headOf(r.id, s.who); p.textContent = TAP; z.say(sewn(r.id, s.who, s.from)); env.disabled = false; end.replaceChildren(...(key.includes('.') ? [again, el('p', { textContent: 'זו צפייה לפני שליחה, ורק את רואה אותה. חוזרים למסך הניהול כדי לאשר או לתקן' })] : [own, keep, share, again, el('p', { textContent: 'הקישור פתוח 7 ימים, כדאי לשמור את הסרטון' })]));
  env.onclick = () => { if (/open|fin/.test(box.className)) return; g.v.muted = !loud(r.id); for (const m of [g.v, vo]) m?.play().then(() => { if (!on) { m.pause(); m.currentTime = 0; } }).catch(() => {}); far.run(); z.open(() => { if (g === gp) start(); }); };
}

/* ---------- ההזמנות המונפשות: לחיצה פותחת אותן מאחורי הוילון, ומשם מזמינים כמו כל ברכה ---------- */
$('hzl').append(...CATS.find((c) => c.inv).g.map(([t, l, , about], k) => el('section', { ariaLabel: t }, el('h3', { textContent: t }), el('p', { textContent: `${about}. ${priceOf(l)}` }), el('ul', { tabIndex: 0, ariaLabel: t }, ...Object.entries(l).map(([id, n]) => el('li', {}, el('a', { href: '#k-' + id }, el('i', {}, Object.assign(new Image(), { src: faceOf(id), alt: '', width: 540, height: 960, loading: 'lazy' })), el('b', { textContent: n }), el('span', { textContent: SIMHA[id] }), el('span', { className: 'vh', textContent: ', לצפייה בסרטון' })), itzBtn(el('button', { type: 'button', className: 'btn two itz', onclick: () => { go(id); location.hash = 'itzuv'; } }), n)))))));

/* ככה זה עובד: שלוש תמונות חיות. השם נכתב לבד על הברכה */
{ const box = document.querySelector('.how'), who = ['נועה', 'סבתא', 'איתי'], txt = $('hw'); let n = 0, k = 0, tm, t = ''; const p = new Player($('hs'), 'bday3', () => ({ who: t }), { full: true });
  const beat = () => { const w = who[k % 3]; n++; t = n <= w.length ? w.slice(0, n) : n < 13 ? w : w.slice(0, Math.max(0, w.length - (n - 12))); txt.textContent = t; p.paint(); if (n > 13 + w.length) { n = 0; k++; } };
  new IntersectionObserver(([e]) => { clearInterval(tm); box.classList.toggle('go', e.isIntersecting && !calm); if (!e.isIntersecting) return p.stop(); if (calm) { txt.textContent = t = who[0]; return ready.then(() => p.paint()); } ready.then(() => p.play()); tm = setInterval(beat, 260); }, { threshold: .2 }).observe(box); }

/* מעבר בין המסכים */
/* ביטול מהקישור שבמייל: #bitul= ואחריו הקוד. הביטול קורה רק אחרי לחיצה על הכפתור */
function bitul(key) {
  if (!key) return bitulAsk();
  const f = $('df'), s = new Image(); s.src = 'a/seal.webp'; s.alt = ''; s.className = 'sew'; $('dv').replaceChildren(s); $('done').hidden = false;
  const err = el('p', { className: 'err', role: 'alert', hidden: true }), home = el('a', { className: 'link', href: '#home', textContent: 'לחזור לאתר' });
  const go = el('button', { type: 'button', className: 'btn wide', textContent: 'לבטל את ההזמנה', onclick: async () => {
    if (go.disabled) return; go.disabled = true; err.hidden = true; go.textContent = 'מבטלים';
    try { if (!API) throw mine('הקישור הזה עוד לא פעיל'); const r = await call(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ do: 'cancel', key }) }, 45000, 'התשובה מתעכבת, לחצו שוב'); f.replaceChildren(el('h2', { ariaLevel: '1', textContent: 'ההזמנה בוטלה' }), el('p', { className: 'big', textContent: 'הזמנה מספר ' + r.no }), el('p', { textContent: (r.back ? `נחזיר ${r.back} ₪ לאמצעי התשלום ששילמתם בו, ו` : '') + 'השמות, הטקסט והקבצים נמחקו' }), home); }
    catch (x) { err.textContent = x.user ? x.message : 'משהו השתבש, לחצו שוב בעוד רגע'; err.hidden = false; go.disabled = false; go.textContent = 'לבטל את ההזמנה'; if (/עברו/.test(x.message)) { go.replaceWith(el('a', { className: 'btn wide', href: '#bitul', textContent: 'לשלוח בקשה לביטול' })); } } } });
  f.replaceChildren(el('h2', { ariaLevel: '1', textContent: 'לבטל את ההזמנה?' }), el('p', { className: 'big', textContent: 'אפשר לבטל עד 10 דקות מרגע ההזמנה' }), el('p', { textContent: 'אחריהן אנחנו מתחילים להכין את הסרטון במיוחד בשבילכם' }), err, go, home);
}
/* ביטול מהכפתור שבדף הראשי: מספר הזמנה, ונייד או מייל. ההודעה מגיעה מיד לסוכן ולמיטל */
function bitulAsk() {
  const f = $('df'), s = new Image(); s.src = 'a/seal.webp'; s.alt = ''; s.className = 'sew'; $('dv').replaceChildren(s); $('done').hidden = false;
  const no = el('input', { name: 'no', inputMode: 'numeric', maxLength: 8, required: true, autocomplete: 'off' }), by = el('input', { name: 'by', maxLength: 120, required: true, autocomplete: 'tel' });
  const err = el('p', { className: 'err', role: 'alert', hidden: true }), go = el('button', { type: 'submit', className: 'btn wide', textContent: 'לבטל את ההזמנה' });
  const chat = el('a', { className: 'link', target: '_blank', rel: 'noopener', href: wa('היי, אני רוצה לבטל הזמנה במאחלים בקליק'), textContent: 'לבטל בוואטסאפ' }), rules = el('button', { type: 'button', className: 'link', textContent: 'מתי אפשר לבטל', onclick: () => doc('bitul') }), home = el('a', { className: 'link', href: '#home', textContent: 'לחזור לאתר' });
  no.oninput = by.oninput = () => (chat.href = wa(`היי, אני רוצה לבטל את הזמנה מספר ${no.value.trim()} במאחלים בקליק`));
  const form = el('form', { className: 'f', noValidate: true, onsubmit: async (e) => {
    e.preventDefault(); if (go.disabled) return; err.hidden = true;
    try {
      if (!/^\d{1,8}$/.test(no.value.trim())) { no.focus(); throw mine('חסר מספר הזמנה (הוא מופיע במסך שאחרי ההזמנה וגם ' + (WAON ? 'בהודעה ששלחנו)' : 'במייל)')); }
      if (by.value.trim().length < 6) { by.focus(); throw mine('חסר הנייד או המייל שכתבתם בהזמנה'); }
      if (!API) throw mine('הכפתור עוד לא מחובר, ובינתיים מבטלים בוואטסאפ');
      go.disabled = true; go.textContent = 'שולחים';
      const r = await call(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ do: 'bitul', no: no.value.trim(), by: by.value.trim() }) }, 45000, 'התשובה מתעכבת, לחצו שוב');
      f.replaceChildren(...(r.ask ? [el('h2', { ariaLevel: '1', textContent: 'הבקשה הגיעה אלינו' }), el('p', { className: 'big', textContent: 'הזמנה מספר ' + r.no }), el('p', { textContent: r.gone ? 'הסרטון כבר נשלח אליכם, נבדוק ונחזור אליכם' : 'עצרנו את ההזמנה, נבדוק ונחזור אליכם' })] : [el('h2', { ariaLevel: '1', textContent: 'ההזמנה בוטלה' }), el('p', { className: 'big', textContent: 'הזמנה מספר ' + r.no }), el('p', { textContent: (r.back ? `נחזיר ${r.back} ₪ לאמצעי התשלום ששילמתם בו, ו` : '') + 'השמות, הטקסט והקבצים נמחקו' })]), home);
    } catch (x) { err.textContent = x.user ? x.message : 'משהו השתבש, לחצו שוב בעוד רגע'; err.hidden = false; go.disabled = false; go.textContent = 'לבטל את ההזמנה'; }
  } }, field('מספר ההזמנה', no, WAON ? 'מופיע במסך שאחרי ההזמנה וגם בהודעה שנשלחה אחרי התשלום' : 'מופיע במסך שאחרי ההזמנה וגם במייל שנשלח אחרי התשלום'), field('הנייד או המייל שכתבתם בהזמנה', by), err, go);
  f.replaceChildren(el('h2', { ariaLevel: '1', textContent: 'ביטול הזמנה' }), el('p', { textContent: 'עד 10 דקות מההזמנה היא מתבטלת מיד. אחר כך הבקשה מגיעה אלינו, ואנחנו חוזרים אליכם.' }), form, el('div', { className: 'go' }, chat, rules, home));
}
const V = { order, itzuv, friend, done, gift, bitul, hasara };
function route() {
  if (document.body.classList.contains('sagur')) return; // הדלת סגורה, לא מעלים מאחוריה כלום
  const [h, key] = location.hash.slice(1).split('='), kid = h?.startsWith('k-') && inCat(h.slice(2)) >= 0 ? h.slice(2) : '', ci = CATS.findIndex((c) => c.key === h && (c.g.length || c.hub)), k = V[h] ? h : 'home', now = kid || (ci >= 0 ? '@' + ci : '');
  document.querySelector('#order .top .link').href = '#' + CATS[inCat(S.id)].key;
  if (rec) rec.stop(); turn++; if (vil?.c) vil.c.off = true; gp?.stop(); gp = null; if (held) { Object.assign(pic, held); held = null; } if (k !== 'gift') $('gb').replaceChildren(); for (const i of ['home', 'order', 'friend', 'done', 'gift']) $(i).hidden = i !== (k === 'bitul' || k === 'hasara' ? 'done' : k === 'itzuv' ? 'order' : k);
  [ed, fp].forEach((p) => p?.stop()); if (fp) fp.o.full = true; if (dlg.open) dlg.close();
  if (k === 'home') { const part = !now && h && !['home', 'berachot'].includes(h) && !Object.hasOwn(DOCS, h) && $(h); shop.wake(now || null); pals?.paint(); if (part) part.scrollIntoView(); else if (now || scrollY > innerHeight || !Object.hasOwn(DOCS, h ?? '')) scrollTo(0, 0); }
  else { shop.sleep(); V[k](key); scrollTo(0, 0); if (!calm) (k === 'order' || k === 'itzuv' ? ed : k === 'friend' ? fp : null)?.play(); }
  if (document.body.dataset.ready && k !== 'home') { const m = document.querySelector('main:not([hidden])'); m.tabIndex = -1; m.focus({ preventScroll: true }); }
  if (over.open) over.close(); if (k === 'home' && Object.hasOwn(DOCS, h)) doc(h); // קישור ישר לתקנון: #takanon
  $('done').classList.toggle('off', k === 'bitul' || k === 'hasara'); $('acc').hidden = k === 'gift'; $('help').hidden = k === 'gift'; $('help').href = wa(k === 'home' ? 'היי, יש לי שאלה על הברכות' : `היי, יש לי שאלה על הברכה "${G[S.id].name}"`);
}
/* חזרו מדף התשלום. הכתובת אומרת רק שחזרו, לא ששולם. את זה בודקים מול השרת */
{ const b = /^(ok|no)/.exec(new URLSearchParams(location.search).get('tashlum') ?? '')?.[1]; if (b && API) { history.replaceState(null, '', location.pathname + '#done'); if (S.last?.wait) { S.last.back = b; save(); } else if (!S.last) next = 'lost'; } }
addEventListener('pageshow', (e) => { if (e.persisted && location.hash === '#done') route(); });
/* בשבת ובחג הדלת סגורה, והחנות לא נטענת מאחוריה. מי שבאמצע הזמנה מקבל הודעה רבע שעה לפני.
   מה שכבר נקנה פתוח תמיד: ברכה מהקישור, הזמנה ששולמה, מי שחזר מדף התשלום, ביטול והסרה מהרשימה */
const free = () => /^#(gift=.|bitul|hasara)/.test(location.hash) || (location.hash === '#done' && (!S.last || !S.last.wait || S.last.back === 'ok'));
door(() => ready.then(() => { addEventListener('hashchange', route); route(); document.body.dataset.ready = 1; knisa(calm, shop); const V = $('shop'), out = (keys) => { if (V.matches('.bahutz,.kat,.play') || document.getElementById('knisa')) return; scrollTo(0, 0); knisa(calm, shop, { keys }); }; $('yetzia').onclick = (e) => out(!e.detail); $('view').addEventListener('click', (e) => { const R = shop.olam?.at, x = R && (e.clientX - V.getBoundingClientRect().left - R.x) / R.w; if (innerWidth / innerHeight >= .95 && x > .868 && !e.target.closest('button')) out(false); }); }), () => { turn++; gp?.stop(); ed?.stop(); fp?.stop(); shop.sleep(); if (dlg.open) dlg.close(); if (over.open) over.close(); }, free);

