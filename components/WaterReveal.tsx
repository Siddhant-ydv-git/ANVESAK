"use client";
import { useEffect, useRef, useState } from "react";

/* ANVESAK in the water. A real-time fluid simulation (stable fluids: advection, vorticity, pressure solve) runs on the GPU.
   Moving the cursor stirs the water and paints it with turquoise dye; the giant word is the same colour as the deep water,
   so it only appears as a dark silhouette against the swirling dye. */
const VS = `#version 300 es
precision highp float; in vec2 aPos; out vec2 vUv,vL,vR,vT,vB; uniform vec2 texelSize;
void main(){ vUv=aPos*.5+.5; vL=vUv-vec2(texelSize.x,0.); vR=vUv+vec2(texelSize.x,0.); vT=vUv+vec2(0.,texelSize.y); vB=vUv-vec2(0.,texelSize.y); gl_Position=vec4(aPos,0.,1.); }`;
const H = `#version 300 es
precision highp float; precision highp sampler2D; in vec2 vUv,vL,vR,vT,vB; out vec4 o; uniform vec2 texelSize;
`;
const FS: Record<string, string> = {
  clear: H + `uniform sampler2D uTexture; uniform float value; void main(){ o=value*texture(uTexture,vUv); }`,
  splat: H + `uniform sampler2D uTarget; uniform float aspectRatio,radius; uniform vec3 color; uniform vec2 point;
    void main(){ vec2 p=vUv-point; p.x*=aspectRatio; vec3 s=exp(-dot(p,p)/radius)*color; o=vec4(texture(uTarget,vUv).xyz+s,1.); }`,
  adv: H + `uniform sampler2D uVelocity,uSource; uniform float dt,dissipation;
    void main(){ vec2 c=vUv-dt*texture(uVelocity,vUv).xy*texelSize; o=texture(uSource,c)/(1.+dissipation*dt); }`,
  div: H + `uniform sampler2D uVelocity; void main(){ float L=texture(uVelocity,vL).x,R=texture(uVelocity,vR).x,T=texture(uVelocity,vT).y,B=texture(uVelocity,vB).y; vec2 C=texture(uVelocity,vUv).xy;
    if(vL.x<0.)L=-C.x; if(vR.x>1.)R=-C.x; if(vT.y>1.)T=-C.y; if(vB.y<0.)B=-C.y; o=vec4(.5*(R-L+T-B),0.,0.,1.); }`,
  curl: H + `uniform sampler2D uVelocity; void main(){ float L=texture(uVelocity,vL).y,R=texture(uVelocity,vR).y,T=texture(uVelocity,vT).x,B=texture(uVelocity,vB).x; o=vec4(.5*(R-L-T+B),0.,0.,1.); }`,
  vort: H + `uniform sampler2D uVelocity,uCurl; uniform float curl,dt; void main(){ float L=texture(uCurl,vL).x,R=texture(uCurl,vR).x,T=texture(uCurl,vT).x,B=texture(uCurl,vB).x,C=texture(uCurl,vUv).x;
    vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L)); f/=length(f)+.0001; f*=curl*C; f.y*=-1.; vec2 v=texture(uVelocity,vUv).xy+f*dt; o=vec4(clamp(v,-1000.,1000.),0.,1.); }`,
  pres: H + `uniform sampler2D uPressure,uDivergence; void main(){ float L=texture(uPressure,vL).x,R=texture(uPressure,vR).x,T=texture(uPressure,vT).x,B=texture(uPressure,vB).x; o=vec4((L+R+B+T-texture(uDivergence,vUv).x)*.25,0.,0.,1.); }`,
  grad: H + `uniform sampler2D uPressure,uVelocity; void main(){ float L=texture(uPressure,vL).x,R=texture(uPressure,vR).x,T=texture(uPressure,vT).x,B=texture(uPressure,vB).x; vec2 v=texture(uVelocity,vUv).xy-vec2(R-L,T-B); o=vec4(v,0.,1.); }`,
  disp: H + `uniform sampler2D uDye,uText; uniform float uTime;
    float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    void main(){
      vec3 dye=texture(uDye,vUv).rgb; float t=texture(uText,vUv).r;
      float tl=texture(uText,vUv-vec2(texelSize.x*1.5,0.)).r, tr=texture(uText,vUv+vec2(texelSize.x*1.5,0.)).r, tu=texture(uText,vUv+vec2(0.,texelSize.y*1.5)).r, td=texture(uText,vUv-vec2(0.,texelSize.y*1.5)).r;
      float edge=clamp(abs(tr-tl)+abs(tu-td),0.,1.);
      vec3 bg=vec3(.022,.078,.102);
      float w=sin(vUv.x*38.+uTime*.6+sin(vUv.y*21.+uTime*.4)*2.)*sin(vUv.y*27.-uTime*.5);
      bg+=(.010+.010*w)*vec3(.3,.8,.9);
      float sp=step(.9988,hash(floor(vUv/texelSize/5.)))*(.5+.5*sin(uTime*2.+hash(floor(vUv/texelSize/5.))*40.));
      bg+=sp*.12*vec3(.5,.9,1.);
      bg*=1.-.2*t;
      vec3 water=(1.-exp(-dye*1.7))*vec3(.30,.56,.62);
      float lum=max(water.r,max(water.g,water.b));
      vec3 col=bg+water*(1.-t)*vec3(1.,1.02,1.);
      col+=edge*lum*vec3(.35,.85,.9)*.4;
      o=vec4(col,1.);
    }`,
};
const PALETTE = [[0.02, 0.36, 0.44], [0.03, 0.5, 0.55], [0.1, 0.56, 0.7], [0.02, 0.28, 0.52], [0.18, 0.62, 0.6]];

function setup(canvas: HTMLCanvasElement, section: HTMLElement, o: { reduced: boolean; coarse: boolean; touched: () => void }) {
  const dpr = Math.min(devicePixelRatio || 1, 1.5), w = Math.max(2, Math.round(section.clientWidth * dpr)), h = Math.max(2, Math.round(section.clientHeight * dpr));
  canvas.width = w; canvas.height = h;
  const textCanvas = document.createElement("canvas"); textCanvas.width = w; textCanvas.height = h;
  const drawText = (fill: string, bg: string | null) => {
    const c = textCanvas.getContext("2d")!; c.clearRect(0, 0, w, h); if (bg) { c.fillStyle = bg; c.fillRect(0, 0, w, h); }
    c.fillStyle = fill; c.font = "600 100px Fredoka, Nunito, sans-serif"; c.textBaseline = "alphabetic"; c.textAlign = "center";
    const m = c.measureText("ANVESAK"), size = Math.min((w * 0.94 * 100) / m.width, h * 0.72);
    c.font = `600 ${size}px Fredoka, Nunito, sans-serif`; c.fillText("ANVESAK", w / 2, h * 0.5 + size * 0.36);
  };
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false }) as WebGL2RenderingContext | null;
  if (!gl || !gl.getExtension("EXT_color_buffer_float")) { // fallback: still water, word faintly visible
    const c = canvas.getContext("2d"); if (c) { drawText("rgba(143,220,209,.22)", null); c.fillStyle = "#06141A"; c.fillRect(0, 0, w, h); c.drawImage(textCanvas, 0, 0); }
    return () => {};
  }
  const compile = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const vs = compile(gl.VERTEX_SHADER, VS), P: Record<string, { p: WebGLProgram; u: Record<string, WebGLUniformLocation> }> = {};
  for (const k in FS) {
    const p = gl.createProgram()!; gl.attachShader(p, vs); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, FS[k])); gl.bindAttribLocation(p, 0, "aPos"); gl.linkProgram(p);
    const u: Record<string, WebGLUniformLocation> = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i)!.name; u[nm] = gl.getUniformLocation(p, nm)!; }
    P[k] = { p, u };
  }
  const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  type Tex = { tex: WebGLTexture; fbo: WebGLFramebuffer; w: number; h: number; tx: number; ty: number };
  const mk = (tw: number, th: number): Tex => {
    const tex = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, tw, th, 0, gl.RGBA, gl.HALF_FLOAT, null);
    const fbo = gl.createFramebuffer()!; gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.viewport(0, 0, tw, th); gl.clear(gl.COLOR_BUFFER_BIT); return { tex, fbo, w: tw, h: th, tx: 1 / tw, ty: 1 / th };
  };
  const dbl = (tw: number, th: number) => { let a = mk(tw, th), b = mk(tw, th); return { get read() { return a; }, get write() { return b; }, swap() { [a, b] = [b, a]; }, tx: 1 / tw, ty: 1 / th }; };
  const asp = w / h, res = (r: number) => (asp >= 1 ? [Math.round(r * asp), Math.round(r)] : [Math.round(r), Math.round(r / asp)]);
  const [sw, sh] = res(128), [dw, dh] = res(Math.min(768, h));
  const vel = dbl(sw, sh), dye = dbl(dw, dh), prs = dbl(sw, sh), curlT = mk(sw, sh), divT = mk(sw, sh);
  const text = { tex: gl.createTexture()! }; drawText("#fff", "#000");
  gl.bindTexture(gl.TEXTURE_2D, text.tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas);
  type V = number | number[] | { tex: WebGLTexture };
  const run = (name: string, vals: Record<string, V>, target: Tex | null) => {
    const pr = P[name]; gl.useProgram(pr.p); let unit = 0;
    for (const k in vals) { const v = vals[k], loc = pr.u[k]; if (loc == null) continue;
      if (typeof v === "number") gl.uniform1f(loc, v); else if (Array.isArray(v)) (v.length === 2 ? gl.uniform2f(loc, v[0], v[1]) : gl.uniform3f(loc, v[0], v[1], v[2]));
      else { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v.tex); gl.uniform1i(loc, unit++); } }
    if (target) { gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo); gl.viewport(0, 0, target.w, target.h); } else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const FORCE = 5200, RAD = (0.32 / 100) * (asp > 1 ? asp : 1), CURL = 30, DYE_DISS = 0.11, VEL_DISS = 0.55;
  const splat = (x: number, y: number, dx: number, dy: number, col: number[]) => {
    const vt = [vel.tx, vel.ty];
    run("splat", { uTarget: vel.read, aspectRatio: asp, point: [x, y], color: [dx, dy, 0], radius: RAD, texelSize: vt }, vel.write); vel.swap();
    run("splat", { uTarget: dye.read, aspectRatio: asp, point: [x, y], color: col, radius: RAD * 2.4, texelSize: [dye.tx, dye.ty] }, dye.write); dye.swap();
  };
  const step = (dt: number) => {
    const t = [vel.tx, vel.ty];
    run("curl", { uVelocity: vel.read, texelSize: t }, curlT);
    run("vort", { uVelocity: vel.read, uCurl: curlT, curl: CURL, dt, texelSize: t }, vel.write); vel.swap();
    run("div", { uVelocity: vel.read, texelSize: t }, divT);
    run("clear", { uTexture: prs.read, value: 0.8, texelSize: t }, prs.write); prs.swap();
    for (let i = 0; i < 20; i++) { run("pres", { uPressure: prs.read, uDivergence: divT, texelSize: t }, prs.write); prs.swap(); }
    run("grad", { uPressure: prs.read, uVelocity: vel.read, texelSize: t }, vel.write); vel.swap();
    run("adv", { uVelocity: vel.read, uSource: vel.read, texelSize: t, dt, dissipation: VEL_DISS }, vel.write); vel.swap();
    run("adv", { uVelocity: vel.read, uSource: dye.read, texelSize: t, dt, dissipation: DYE_DISS }, dye.write); dye.swap();
  };
  const render = (time: number) => run("disp", { uDye: dye.read, uText: text, uTime: time, texelSize: [1 / w, 1 / h] }, null);
  const color = (time: number, x: number, amt: number) => { const f = (time * 0.25 + x * 2.2) % PALETTE.length, i = Math.floor(f), a = f - i, A = PALETTE[i], B = PALETTE[(i + 1) % PALETTE.length]; return [0, 1, 2].map((k) => (A[k] * (1 - a) + B[k] * a) * amt); };
  const stir = (x: number, y: number, dx: number, dy: number, time: number, amt = 0.1) => splat(x, y, (asp < 1 ? dx * asp : dx) * FORCE, (asp > 1 ? dy / asp : dy) * FORCE, color(time, x, amt));
  // one-off swirl that hints at what the water does
  const sweep = (p: number, time: number) => { const x = 0.14 + 0.72 * p, y = 0.55 + 0.12 * Math.sin(p * 9), dx = 0.72 / 90, dy = (0.12 * 9 * Math.cos(p * 9)) / 90; stir(x, y, dx, dy, time, 0.1); };

  if (o.reduced) { for (let i = 0; i < 140; i++) { if (i < 90) sweep(i / 90, i * 0.02); step(0.016); } render(0); return () => gl.getExtension("WEBGL_lose_context")?.loseContext(); }

  let raf = 0, last = performance.now(), visible = true, px = -1, py = -1, introT = 0, interacted = false, idle = 0, time = 0;
  const loop = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.0167); last = now; time += dt;
    if (introT < 1) { introT += dt / 1.8; sweep(Math.min(1, introT), time); }
    if (o.coarse || (interacted && now - idle > 6000)) { const k = time * 0.45; stir(0.5 + 0.38 * Math.sin(k), 0.5 + 0.2 * Math.sin(k * 1.37 + 1), 0.38 * Math.cos(k) * 0.0045, 0.2 * 1.37 * Math.cos(k * 1.37 + 1) * 0.0045, time, 0.07); }
    step(dt || 0.0167); render(time); raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const move = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height;
    if (px >= 0) stir(x, y, x - px, y - py, time); px = x; py = y; idle = performance.now(); if (!interacted) { interacted = true; o.touched(); } kick();
  };
  const leave = () => { px = -1; };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }); io.observe(section);
  const vis = () => kick(); document.addEventListener("visibilitychange", vis);
  section.addEventListener("pointermove", move); section.addEventListener("pointerleave", leave);
  kick();
  return () => { cancelAnimationFrame(raf); raf = 0; io.disconnect(); document.removeEventListener("visibilitychange", vis); section.removeEventListener("pointermove", move); section.removeEventListener("pointerleave", leave); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
}

export function WaterReveal() {
  const sec = useRef<HTMLElement>(null), cv = useRef<HTMLCanvasElement>(null), [gen, setGen] = useState(0), [hint, setHint] = useState(true);
  useEffect(() => {
    let off = () => {}, dead = false;
    const go = () => { if (dead) return; off = setup(cv.current!, sec.current!, { reduced: matchMedia("(prefers-reduced-motion: reduce)").matches, coarse: matchMedia("(pointer: coarse)").matches, touched: () => setHint(false) }); };
    (document.fonts?.load("600 100px Fredoka") ?? Promise.resolve()).catch(() => {}).then(go);
    return () => { dead = true; off(); };
  }, [gen]);
  useEffect(() => {
    let t = 0, first = true; const ro = new ResizeObserver(() => { if (first) { first = false; return; } clearTimeout(t); t = window.setTimeout(() => setGen((g) => g + 1), 300); });
    ro.observe(sec.current!); return () => { ro.disconnect(); clearTimeout(t); };
  }, []);
  return (
    <section ref={sec} className="relative z-0 -mb-10 h-[82vh] min-h-[520px] touch-pan-y overflow-hidden rounded-t-[2.5rem] bg-[#06141A]" aria-label="ANVESAK">
      <canvas key={gen} ref={cv} className="absolute inset-0 h-full w-full" role="img" aria-label="ANVESAK, written in water" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 px-6 pt-10 text-center text-white sm:pt-14">
        <p className="text-sm font-bold uppercase tracking-widest text-[#8FDCD1]">Every river holds a story beneath its surface</p>
        <p className={"mt-2 text-white/70 transition-opacity duration-700 " + (hint ? "opacity-100" : "opacity-0")}>Move your cursor through the water.</p>
      </div>
    </section>
  );
}
