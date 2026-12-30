/* החנות התלת-ממדית: תמונה ומפת עומק. לכל נקודה ידוע כמה היא רחוקה, ולכן המצלמה באמת זזה במרחב:
   נכנסים מהרחוב דרך הדלת, הדברים הקרובים זזים מהר מהרחוקים, וכשנוגעים בחפץ הולכים אליו.
   אין מנוע גרפי בדפדפן? הקובץ הזה לא נכנס לפעולה, והחנות הרגילה נשארת. */
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;varying vec2 v;uniform sampler2D c,z;uniform vec4 r;uniform vec3 m;uniform vec2 f;uniform float n,al,lt;uniform vec4 h;
float D(vec2 u){return texture2D(z,clamp(u,.002,.998)).r;}
/* t: 0 רחוק, 1 קרוב. מאיפה בתמונה מגיע הפיקסל, אם הוא בעומק t */
vec2 at(vec2 V,float t){return f+(V-f)/(1.+m.z*(.12+.88*t))-m.xy*(t-.25);}
void main(){vec2 V=r.xy+(v-.5)*r.zw;float t=1.,k=1./n;for(int i=0;i<96;i++){if(float(i)>=n||D(at(V,t))>=t)break;t-=k;}
float hi=min(1.,t+k),lo=t;for(int i=0;i<5;i++){float q=(hi+lo)*.5;if(D(at(V,q))>=q)lo=q;else hi=q;}vec2 u=at(V,lo);vec3 o=texture2D(c,clamp(u,.001,.999)).rgb;
vec2 d=(u-h.xy)/h.z;o*=1.+h.w*exp(-dot(d,d));gl_FragColor=vec4(mix(o,vec3(1.,.95,.86),lt)*al,al);}`;
/* כל המידות הן בחלקים של התמונה. o: יום הולדת, לידה, שמחות, איחולים, סתם בא לי. בכל אחד: איפה השם, וגבולות המגע (שמאל, למעלה, ימין, למטה) */
const px = (W, H) => ({ p: (x, y) => [x / W, y / H], b: (a, b, c, d) => [a / W, b / H, c / W, d / H] }), w = px(1376, 768), t = px(1438, 2576);
const ROOM = {
  wide: { src: 'pw', W: 1376, H: 768, f: [.51, .6], h: 1, z: .15, cx: .505, low: .97,
    o: [[w.p(583, 574), w.b(526, 436, 640, 644)], [w.p(702, 510), w.b(646, 404, 758, 528)], [w.p(836, 524), w.b(784, 386, 892, 542)], [w.p(731, 629), w.b(670, 532, 794, 670)], [w.p(882, 621), w.b(824, 544, 944, 660)]],
    say: [{ at: w.p(908, 238), t: ['עדיין שולחים', 'מזל טוב', 'בהודעה?'], s: 32 }, { at: w.p(488, 236), t: ['ככה', 'מאחלים', 'ב-2027'], s: 38, hand: 1 }] },
  tall: { src: 'pt', W: 768, H: 1376, f: [.51, .62], h: .74, z: .1, cx: .513, low: .945,
    o: [[t.p(722, 1700), t.b(622, 1470, 826, 1815)], [t.p(957, 1642), t.b(856, 1405, 1070, 1668)], [t.p(520, 1835), t.b(418, 1455, 640, 1955)], [t.p(930, 1880), t.b(806, 1672, 1046, 1955)], [t.p(732, 2020), t.b(586, 1812, 880, 2130)]] },
};
const STREET = { wide: { src: 'rw', W: 1376, H: 768, h: 1, cx: .47, low: 0, door: [.592, .57] }, tall: { src: 'rt', W: 768, H: 1376, h: .86, cx: .5, low: .93, door: [.672, .535] } };
const mix = (a, b, k) => a + (b - a) * k, soft = (k) => (k < .5 ? 4 * k * k * k : 1 - (2 - 2 * k) ** 3 / 2), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export async function makeOlam({ box, objs, calm }) {
  if (/nogl/.test(location.search)) return null;
  const cv = Object.assign(document.createElement('canvas'), { id: 'olam' }), g = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!g || g.isContextLost()) return null; cv.setAttribute('aria-hidden', 'true');
  const sh = (k, s) => { const x = g.createShader(k); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); return x; }, P = g.createProgram();
  g.attachShader(P, sh(g.VERTEX_SHADER, VS)); g.attachShader(P, sh(g.FRAGMENT_SHADER, FS)); g.bindAttribLocation(P, 0, 'p'); g.linkProgram(P); g.useProgram(P);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
  const U = Object.fromEntries(['c', 'z', 'r', 'm', 'f', 'n', 'al', 'lt', 'h'].map((k) => [k, g.getUniformLocation(P, k)]));
  const kir = Object.assign(document.createElement('div'), { id: 'kir' }); kir.setAttribute('aria-hidden', 'true');
  let vw = 0, vh = 0, room = null, street = null, pose = null, goal = null, anim = null, hot = -1, glow = 0, mx = 0, my = 0, sx = 0, sy = 0, off = false, q = 1, slow = 0, last = 0, seen = '', inside = 1, lift = 0, walk = null, busy = false, sig = '';
  /* טוען תמונה ועומק. את העומק של כל חפץ קוראים מהמפה עצמה */
  const load = (s) => (s.ok ??= (async () => {
    const [a, z] = await Promise.all(['', '-z'].map(async (e) => { const i = new Image(); i.src = `a/${s.src}${e}.webp`; await i.decode(); return i; }));
    s.tx = [a, z].map((im) => { const x = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v); return x; });
    const k = document.createElement('canvas'); k.width = z.naturalWidth; k.height = z.naturalHeight; const x = k.getContext('2d', { willReadFrequently: true }); x.drawImage(z, 0, 0); s.deep = ([u, v]) => x.getImageData(clamp(u * k.width, 0, k.width - 1) | 0, clamp(v * k.height, 0, k.height - 1) | 0, 1, 1).data[0] / 255; s.dp = s.o?.map(([p]) => s.deep(p)); s.sp = s.say?.map((e) => s.deep(e.at)); return s;
  })());
  const tall = () => vw < 600 ? vw / vh < .95 : vw / vh < .95;
  /* כמה מהתמונה רואים במסך הזה. h הוא חלק מהגובה */
  const frame = (s) => { const a = vw / vh, i = s.W / s.H, h = Math.min(s.h, i / a), hw = h * a / i / 2, y1 = Math.min(1, Math.max(h, s.low)); return { cx: clamp(s.cx, hw, 1 - hw), cy: y1 - h / 2, h }; };
  const home = () => ({ ...frame(room), fx: room.f[0], fy: room.f[1], z: room.z });
  const near = (k) => { const [, [l, u, r, d]] = room.o[k], x = (l + r) / 2, y = (u + d) / 2, h = tall() ? .3 : .5, wd = h * vw / vh / (room.W / room.H), at = tall() ? [.5, .3] : [.24, .6]; return { cx: x + (.5 - at[0]) * wd, cy: y + (.5 - at[1]) * h, h, fx: x, fy: y, z: .8 }; };
  const S = (s, d) => 1 + s.z * (.12 + .88 * d);
  /* נקודה בתמונה אל המסך, באותה מצלמה */
  const project = (s, u, d, x, y) => { const k = S(s, d), wd = s.h * vw / vh / (room.W / room.H), X = s.fx + (u[0] - s.fx + x * (d - .25)) * k, Y = s.fy + (u[1] - s.fy + y * (d - .25)) * k; return [((X - s.cx) / wd + .5) * vw, ((Y - s.cy) / s.h + .5) * vh, vh / (s.h * room.H) * k]; };
  function draw(s, p, x, y, a, l) {
    s.tx.forEach((e, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, e); }); g.uniform1i(U.c, 0); g.uniform1i(U.z, 1);
    const wd = p.h * vw / vh / (s.W / s.H), far = Math.max(Math.abs(p.cx - p.fx) + wd / 2, Math.abs(p.cy - p.fy) + p.h / 2), move = far * (1 / (1 + p.z * .12) - 1 / (1 + p.z)) + Math.hypot(x, y);
    g.uniform4f(U.r, p.cx, p.cy, wd, p.h); g.uniform3f(U.m, x, y, p.z); g.uniform2f(U.f, p.fx, p.fy); g.uniform1f(U.n, clamp(Math.ceil(move * 520), 10, 96)); g.uniform1f(U.al, a); g.uniform1f(U.lt, l);
    const o = hot >= 0 && s === room ? room.o[hot][1] : null; if (o) g.uniform4f(U.h, (o[0] + o[2]) / 2, (o[1] + o[3]) / 2, (o[2] - o[0]) * .62, glow); else g.uniform4f(U.h, 0, 0, 1, 0);
    a < 1 ? g.enable(g.BLEND) : g.disable(g.BLEND); g.drawArrays(g.TRIANGLES, 0, 3);
  }
  function put(x, y) {
    if (!room || inside < 1) return;
    objs.forEach((b, i) => { const [p, [l, u, r, d]] = room.o[i], z = room.dp[i], A = project(pose, [l, u], z, x, y), B = project(pose, [r, d], z, x, y), C = project(pose, p, z, x, y), e = b.style, n = b.children[2]; e.left = '0'; e.top = '0'; e.width = B[0] - A[0] + 'px'; e.height = B[1] - A[1] + 'px'; e.transform = `translate(${A[0]}px,${A[1]}px)`; n.style.cssText = `left:${C[0] - A[0]}px;top:${C[1] - A[1]}px;font-size:${tall() ? clamp(C[2] * 33, 16, 22) : clamp(C[2] * 20, 17, 30)}px`; });
    [...kir.children].forEach((e, i) => { if (!room.say) return; const c = project(pose, room.say[i].at, room.sp[i], x, y); e.style.transform = `translate(-50%,-50%) translate(${c[0]}px,${c[1]}px)`; e.style.fontSize = room.say[i].s * c[2] + 'px'; });
  }
  function tick(now) {
    if (!busy) return; requestAnimationFrame(tick); if (off || document.hidden || !vw || !room?.tx) return; const dt = Math.min(60, now - last);
    if (!anim && !walk && dt < 30) return; /* במנוחה מספיקות 30 תמונות בשנייה */ last = now;
    if (anim || walk) { slow = mix(slow, dt, .12); if (slow > 34 && q > .5) { q *= .8; slow = 16; fit(); } }
    const w = calm ? 0 : 1, k = Math.min(1, dt / 420); sx += (mx - sx) * k; sy += (my - sy) * k; const x = w * (sx * .02 + .006 * Math.sin(now / 2600)), y = w * (sy * .008 + .003 * Math.sin(now / 3400 + 1)); glow += ((hot >= 0 ? .2 : 0) - glow) * Math.min(1, dt / 160);
    if (walk) return step(now, x, y);
    if (anim) { const e = Math.min(1, (now - anim.t0) / anim.ms), s = soft(e); for (const i in anim.b) pose[i] = mix(anim.a[i], anim.b[i], s); if (e === 1) { const f = anim.done; anim = null; f?.(); } }
    const now2 = [pose.cx, pose.cy, pose.h, pose.z, x.toFixed(5), y.toFixed(5), glow.toFixed(3), hot, vw, vh, q].join(); if (now2 === sig) return; sig = now2; draw(room, pose, x, y, 1, 0); put(x, y);
  }
  /* הכניסה מהרחוב: רגע מול החזית, הליכה אל הדלת, ומעבר פנימה דרך האור */
  function step(now, x, y) {
    const T = walk; T.t0 ??= now; let ms = now - T.t0; if (T.skip && !T.go) { T.go = ms; } const wait = T.go ?? 1700, e = clamp((ms - wait) / 2700, 0, 1), s = e * e * (3 - 2 * e) * .55 + e * e * e * .45, a = frame(street), [dx, dy] = street.door, pre = .1 * Math.min(1, ms / 1700);
    const p = { cx: mix(a.cx, dx, Math.min(1, s * 1.5)), cy: mix(a.cy, dy, Math.min(1, s * 1.4)), h: a.h * (.13 / a.h) ** s, fx: dx, fy: dy, z: pre + s * 1.05 }, over = clamp((ms - wait - 2150) / 750, 0, 1), light = clamp((ms - wait - 1500) / 800, 0, 1);
    if (over < 1) draw(street, p, x * .6, y * .6, 1, light * .55);
    if (over > 0) { const r = clamp((ms - wait - 2150) / 2300, 0, 1), z = 1 - (1 - r) ** 3, b = home(), c = frame({ ...room, h: Math.min(1, room.h * 1.18), low: 1 }); pose = { ...b, cx: mix(c.cx, b.cx, z), cy: mix(c.cy, b.cy, z), h: mix(c.h, b.h, z), z: b.z * z }; draw(room, pose, x, y, over * (2 - over), .5 * (1 - over)); if (over === 1 && inside < 1) { inside = 1; T.near?.(); } put(x, y); if (r === 1) { walk = null; T.done?.(); } }
  }
  function fit() { const d = Math.min(devicePixelRatio || 1, 2), max = tall() ? 1.25e6 : 2.1e6, s = Math.min(d, Math.sqrt(max / (vw * vh))) * q; cv.width = Math.round(vw * s); cv.height = Math.round(vh * s); g.viewport(0, 0, cv.width, cv.height); sig = ''; }
  const go = (b, ms, done) => { if (calm || !pose) { pose = { ...b }; sig = ''; anim = null; return done?.(); } anim = { a: { ...pose }, b, t0: performance.now(), ms, done }; };
  const me = {
    async size() {
      vw = box.clientWidth; vh = box.clientHeight; if (!vw) return; const s = tall() ? ROOM.tall : ROOM.wide, n = tall() ? STREET.tall : STREET.wide; await load(s); if (s !== (tall() ? ROOM.tall : ROOM.wide)) return;
      if (room !== s) { room = s; kir.replaceChildren(...(s.say ?? []).map((e) => { const d = document.createElement('p'); d.className = e.hand ? 'yad' : ''; d.textContent = e.t.join('\n'); return d; })); kir.classList.toggle('gov', !s.say); if (!s.say) kir.innerHTML = '<p>עדיין שולחים מזל טוב בהודעה?</p><p class="yad">ככה מאחלים ב-2027</p>'; }
      street = n; fit(); anim = null; pose = goal === null || goal < 0 ? home() : near(goal);
    },
    /* k: מספר החפץ שהולכים אליו, או 1- לחזרה לאמצע החנות */
    to(k, jump) { if (!room) return; goal = k; hot = -1; const b = k < 0 ? home() : near(k); if (jump) { anim = null; pose = b; sig = ''; } else go(b, k < 0 ? 1700 : 1500); },
    async enter(near2, done) { await load(street); inside = 0; const T = walk = { near: near2, done }; return { get out() { return walk !== T; }, go() { if (T.go === undefined) T.skip = true; else { T.t0 -= 6000; } } }; },
    ready: () => load(tall() ? STREET.tall : STREET.wide), stop() { if (!walk) return; walk = null; inside = 1; pose = home(); sig = ''; },
    set off(x) { off = x; sig = ''; }, get off() { return off; }, cv, kir,
  };
  objs.forEach((b, i) => { b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hot = i; }); b.addEventListener('pointerleave', () => { hot = -1; }); b.addEventListener('focus', () => { if (b.matches(':focus-visible')) hot = i; }); b.addEventListener('blur', () => { hot = -1; }); });
  if (!calm) box.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; mx = (e.clientX / innerWidth - .5) * -2; my = (e.clientY / innerHeight - .5) * -2; }, { passive: true });
  cv.addEventListener('webglcontextlost', () => { busy = false; me.lost?.(); });
  await me.size(); busy = true; requestAnimationFrame(tick); return me;
}
