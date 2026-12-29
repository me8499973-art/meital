/* הוילון: תמונה של בד אמיתי, שמתעוותת כמו בד.
   היחידות: גובה הוילון הוא תמיד 553, והרוחב W לפי הפתח של החדר.
   כל שורה בבד רודפת אחרי השורה שמעליה, ולכן השוליים נגררים כשנפתחים ונסגרים. */
export const BH = 553; const ROWS = 16;
const VS = `attribute vec2 p;uniform vec2 S;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5)*S;gl_Position=vec4(p,0.,1.);}`;
const FS = `precision highp float;varying vec2 v;uniform sampler2D cloth,words;uniform vec2 S;uniform float R[16];uniform float t,wind,g0,g1,ink;
float row(float y){float f=clamp(y/S.y,0.,1.)*15.;float a=R[0],b=R[0];for(int i=0;i<15;i++){float k=float(i);if(f>=k){a=R[i];b=R[i+1];}}float q=fract(f);if(f>=15.)q=1.;q=q*q*(3.-2.*q);return mix(a,b,q);}
float sway(vec2 q,float w){float a=pow(clamp(q.y/S.y,0.,1.),1.45);
 return a*w*(4.6*sin(q.x*.0165+t*.82)+3.*sin(q.x*.036-t*1.17+q.y*.0062)+1.7*sin(q.x*.011-q.y*.0135+t*1.9));}
/* כמה הבד אסוף בכל גובה: למעלה מעט, במקום הקשירה הכי הרבה, ולמטה הוא שוב נופל חופשי */
float drape(float k){float a=clamp(k/.79,0.,1.);a=pow(a,1.9);a=mix(a,a*a*(3.-2.*a),.35);float b=smoothstep(.79,1.,k);return a-b*.2;}
void main(){
 float C=S.x*.5,w=1.+wind,o=row(v.y),e=1.5,g=clamp(o,0.,1.),dx=sway(v,w)*(1.-.45*g),d2=(sway(v+vec2(e,0.),w)-sway(v,w))/e;float x=v.x-dx,k=clamp(v.y/S.y,0.,1.);
 float G=mix(g0,g1,drape(k)*smoothstep(.15,1.,g)),inner=clamp(o,-.02,1.06)*G,c=1.-(G/C)*g*.985;
 float L=C-inner,Rr=C+inner,seam=1.6*(1.-smoothstep(0.,.04,o));
 bool left=x<C;float dist=left?L-x:x-Rr;           /* מרחק פנימה מהשוליים של הבד */
 float u=left?C-dist/c:C+dist/c;
 float lift=pow(k,7.)*w*(1.6+1.6*sin(v.x*.021+t*1.05));float y=v.y+lift;
 vec2 s=vec2(clamp(u,5.,S.x-5.),min(y,S.y-1.));
 vec3 col=texture2D(cloth,s/S).rgb;
 float A=smoothstep(-.9,.9,dist+seam);
 /* קפלים: כשהבד נאסף הם מעמיקים, וכשהוא נע האור מחליק עליהם */
 col=mix(col,pow(col,vec3(1.26,1.24,1.2))*1.03,g*.55);
 col*=1.+g*.07*sin(u*.0895+1.2);col=mix(col,dot(col,vec3(.3,.5,.2))*vec3(1.085,.998,.89),g*.42);
 float tie=g*exp(-pow((k-.79)/.07,2.));col*=1.-.13*tie*(.6+.4*sin(u*.17));
 col*=1.-clamp(d2,-.2,.2)*(.9*k+.1);
 col*=1.+.045*sin(v.x*.0105+v.y*.0052-t*.62);
 col=mix(col,vec3(.955,.93,.885),smoothstep(.84,1.12,dot(col,vec3(.3,.5,.2)))*.75);
 float edge=g*(1.-smoothstep(0.,13.,dist));col*=1.-.20*edge+.16*g*(smoothstep(0.,2.,dist)-smoothstep(2.,5.,dist));
 vec4 tx=texture2D(words,s/S);col=mix(col,col*vec3(.36,.235,.155),tx.a*ink*.94);
 float sh=(1.-A)*g*.3*exp(min(dist,0.)/9.);
 float a=A+sh*(1.-A);gl_FragColor=vec4(col*A+vec3(.23,.13,.06)*(a-A),a);}`;
export class Curtain {
  constructor(cv, o = {}) {
    Object.assign(this, { cv, still: !!o.still, R: new Float32Array(ROWS), V: new Float32Array(ROWS), from: 0, to: 0, T0: -9, D: 1.9, open: 0, ink: 1, wind: 0, t: 4, W: 806 });
    const g = o.no ? null : cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); this.g = g; if (!g) return;
    const sh = (k, s) => { const x = g.createShader(k); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); return x; }, p = g.createProgram();
    g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.bindAttribLocation(p, 0, 'p'); g.linkProgram(p); g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    this.U = Object.fromEntries(['cloth', 'words', 'S', 'R', 't', 'wind', 'g0', 'g1', 'ink'].map((k) => [k, g.getUniformLocation(p, k)]));
    [0, 1].forEach((i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, g.createTexture()); for (const [a, b] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, a, b); });
    g.uniform1i(this.U.cloth, 0); g.uniform1i(this.U.words, 1); this.pad = document.createElement('canvas');
    this.last = performance.now(); this.tick = this.tick.bind(this); requestAnimationFrame(this.tick);
  }
  /* הבד של החדר הנוכחי (מחשב או טלפון), הרוחב שלו, וכמה הוא נפתח למעלה ובמקום הקשירה */
  dress(cloth, W, top, tie) {
    const g = this.g; this.W = W; if (!g) return; this.pad.width = Math.round(W * 2); this.pad.height = BH * 2;
    g.activeTexture(g.TEXTURE0); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, cloth); g.uniform2f(this.U.S, W, BH); g.uniform1f(this.U.g0, top); g.uniform1f(this.U.g1, tie);
  }
  size(k) { const s = Math.min(2, k); this.cv.width = Math.round(this.W * s); this.cv.height = Math.round(BH * s); this.g?.viewport(0, 0, this.cv.width, this.cv.height); if (this.g && this.still) this.draw(); }
  /* המילים רקומות על הבד, ולכן זזות יחד איתו */
  words(f) { const g = this.g; if (!g) return; const x = this.pad.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0); x.clearRect(0, 0, this.W, BH); f(x); g.activeTexture(g.TEXTURE1); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, this.pad); if (this.still) this.draw(); }
  go(v, d = 2.2) { this.from = this.open; this.to = v; this.T0 = this.t; this.D = d; if (this.still) { this.open = v; this.R.fill(v); this.ink = v ? 0 : 1; this.draw(); } }
  tick(n) {
    requestAnimationFrame(this.tick); const dt = Math.min(.05, (n - this.last) / 1000); this.last = n; if (this.still || this.off || document.hidden) return;
    this.t += dt; const q = Math.min(1, Math.max(0, (this.t - this.T0) / this.D)), e = q < .5 ? 4 * q * q * q : 1 - (2 - 2 * q) ** 3 / 2; this.open = this.from + (this.to - this.from) * e;
    const h = dt / 4, R = this.R, V = this.V; for (let s = 0; s < 4; s++) { R[0] = this.open; for (let i = 1; i < ROWS; i++) { const a = 900 * (R[i - 1] - R[i]) - 46 * V[i]; V[i] += a * h; R[i] += V[i] * h; } }
    let sp = 0; for (let i = 1; i < ROWS; i++) sp = Math.max(sp, Math.abs(V[i])); const gust = .28 + .28 * Math.sin(this.t * .37) * Math.sin(this.t * .23 + 1);
    this.wind += ((gust + sp * 1.1) - this.wind) * Math.min(1, dt * (sp > .2 ? 5 : 1.4)); const k = this.to ? 0 : 1, z = this.to ? 5 : 1.6; if (this.to || this.open < .12) this.ink += (k - this.ink) * Math.min(1, dt * z);
    this.draw();
  }
  draw() { const g = this.g, U = this.U; if (!g) return; g.uniform1fv(U.R, this.R); g.uniform1f(U.t, this.t); g.uniform1f(U.wind, this.wind); g.uniform1f(U.ink, this.ink); g.drawArrays(g.TRIANGLES, 0, 3); }
}
