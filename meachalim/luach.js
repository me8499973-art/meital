/* ---------- שבת וחג לפי הלוח העברי. אותו חישוב בדיוק באתר ובקוד הסוכן ----------
   נסגר 40 דקות לפני השקיעה בירושלים, נפתח בצאת הכוכבים (8.5 מעלות). שעות עגולות: סוגרים מוקדם יותר, פותחים מאוחר יותר */
export const LUACH = (() => {
  const D = 864e5, rd = Math.PI / 180, day = (ms) => Math.floor(ms / D);
  const el = (y) => { const m = Math.floor((235 * y - 234) / 19), p = 12084 + 13753 * m, d = m * 29 + Math.floor(p / 25920); return (3 * (d + 1)) % 7 < 3 ? d + 1 : d; };
  const rosh = (y) => { const a = el(y - 1), b = el(y), c = el(y + 1); return b + (c - b === 356 ? 2 : b - a === 382 ? 1 : 0) - 2092590; }; // א' בתשרי, מספר היום מאז 1970
  /* שם החג, או ריק. d = מספר היום לפי התאריך בישראל */
  const feast = (d) => { const g = new Date(d * D).getUTCFullYear(); for (const y of [g + 3760, g + 3761]) { const a = d - rosh(y), z = rosh(y + 1) - d; const n = { 0: 'ראש השנה', 1: 'ראש השנה', 9: 'יום הכיפורים', 14: 'סוכות', 21: 'שמחת תורה' }[a] || { 163: 'פסח', 157: 'פסח', 113: 'שבועות' }[z]; if (n) return n; } return ''; };
  const rest = (d) => (((d + 4) % 7) + 7) % 7 === 6 || !!feast(d);
  /* שעת השמש בירושלים, כשהיא deg מעלות מתחת לאופק, אחר הצהריים */
  const sun = (d, deg) => { const n = d - 10957 - 35.235 / 360, M = (357.5291 + 0.98560028 * n) % 360, C = 1.9148 * Math.sin(M * rd) + 0.02 * Math.sin(2 * M * rd) + 0.0003 * Math.sin(3 * M * rd), L = (M + C + 282.9372) % 360, tr = n + 0.0053 * Math.sin(M * rd) - 0.0069 * Math.sin(2 * L * rd), dl = Math.asin(Math.sin(L * rd) * Math.sin(23.4393 * rd)), w = Math.acos((Math.sin(-deg * rd) - Math.sin(31.778 * rd) * Math.sin(dl)) / (Math.cos(31.778 * rd) * Math.cos(dl))) / rd; return (tr + w / 360 + 10957 + 0.5) * D; };
  const F = 3e5;
  /* הסגירה הקרובה או הנוכחית: from, to, השמות, והאם סגור עכשיו */
  return { rest, feast, day, next: (now) => { let d = day(now) - 4; for (;; d++) { if (!rest(d)) continue; let e = d; while (rest(e + 1)) e++; const from = Math.floor((sun(d - 1, 0.833) - 24e5) / F) * F, to = Math.ceil(sun(e, 8.5) / F) * F; if (to > now) { const names = []; for (let i = d; i <= e; i++) { const f = feast(i) || 'שבת'; if (!names.includes(f)) names.push(f); } return { from, to, names, last: feast(e) || 'שבת', shut: now >= from }; } d = e; } } };
})();
