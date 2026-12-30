/* הכניסה מהרחוב: עומדים מול החנות, הולכים אל הדלת ונכנסים. פעם אחת בכל ביקור, רק בדף הבית.
   נגיעה או מקש מזרזים. מי שביקש בלי תנועה, או שאין לו מנוע גרפי, נכנס ישר. לבדיקה: ?knisa */
export async function knisa(calm, shop) {
  const ask = /[?&]knisa/.test(location.search); let seen = false; try { seen = sessionStorage.getItem('nichnas') === '1'; } catch {}
  if (calm || (!ask && (seen || navigator.webdriver)) || !/^#?(home)?$/.test(location.hash) || /nogl/.test(location.search)) return;
  const V = document.getElementById('shop'), b = Object.assign(document.createElement('button'), { id: 'knisa', type: 'button' }); b.setAttribute('aria-label', 'להיכנס לחנות'); V.classList.add('bahutz'); V.append(b);
  let w = null, early = false; const end = () => { removeEventListener('keydown', go); removeEventListener('hashchange', end); b.remove(); V.classList.remove('bahutz'); if (w && !w.out) shop.olam?.stop(); }, go = (e) => { if (e?.type === 'keydown' && ['Tab', 'Shift'].includes(e.key)) return; w ? w.go() : (early = true); };
  b.onclick = go; addEventListener('keydown', go); addEventListener('hashchange', end);
  try { await shop.up(); if (!shop.olam || !b.isConnected || scrollY > innerHeight / 2) return end(); w = await shop.olam.enter(end); V.classList.add('rehov'); try { sessionStorage.setItem('nichnas', '1'); } catch {} if (early) w.go(); } catch (e) { console.log('כניסה', e.message); end(); }
}
