"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EMBARGO, albums, anatomy, boats, compareRows, nav, ph, route, sites, videos } from "@/data/site";
import { Logo } from "./Logo";

export const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const W = ({ bare, className = "", children }: { bare?: boolean; className?: string; children: React.ReactNode }) =>
  bare ? <div>{children}</div> : <section className={"scroll-mt-28 px-5 py-16 " + className}><div className="mx-auto max-w-7xl">{children}</div></section>;
const T = ({ kicker, title, intro }: { kicker?: string; title: string; intro?: string }) => (
  <div className="mb-8 max-w-3xl">{kicker && <p className="text-sm font-bold uppercase tracking-widest text-hot">{kicker}</p>}<h2 className="mt-1 text-3xl font-semibold sm:text-4xl">{title}</h2>
    {intro && <p className="mt-3 text-lg text-stone">{intro}</p>}<div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-flame to-water" /></div>
);

/* ---------- global: nav, sub-nav, reveal, depth gauge ---------- */
export function Nav() {
  const [p, setP] = useState(0), [open, setOpen] = useState(false), path = usePathname();
  useEffect(() => { const f = () => setP(scrollY / Math.max(1, document.body.scrollHeight - innerHeight)); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => setOpen(false), [path]);
  const cur = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  const cls = (h: string) => "rounded-full px-3.5 py-1.5 font-bold transition " + (cur(h) ? "bg-hot text-white shadow-soft" : "text-stone hover:bg-cream hover:text-ink");
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/95">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <Link href="/" aria-label="ANVESAK home" className="text-ink"><Logo /></Link>
        <nav className="hidden gap-1 text-sm lg:flex">{nav.map(([l, h]) => <Link key={h} href={h} className={cls(h)} aria-current={cur(h) ? "page" : undefined}>{l}</Link>)}</nav>
        <button className="rounded-full bg-cream px-4 py-1.5 text-sm font-bold lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      {open && <nav className="grid gap-1 px-4 pb-4 text-sm lg:hidden">{nav.map(([l, h]) => <Link key={h} href={h} className={cls(h)}>{l}</Link>)}</nav>}
      <div className="h-0.5 origin-left bg-gradient-to-r from-flame to-water" style={{ transform: `scaleX(${p})` }} />
    </header>
  );
}
// Sticky "on this page" chips with scroll-spy. Keeps long pages navigable.
export function SubNav({ items }: { items: [string, string][] }) {
  const [on, setOn] = useState(items[0][0]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: "-30% 0px -60% 0px" });
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  return (
    <div className="sticky top-14 z-30 border-b border-line bg-paper/95"><div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-2.5">
      <span className="hidden shrink-0 self-center pr-2 text-xs font-bold uppercase tracking-widest text-stone sm:block">On this page</span>
      {items.map(([id, l]) => <a key={id} href={"#" + id} className={"chip shrink-0 transition " + (on === id ? "bg-ink text-white" : "bg-cream text-ink/80 hover:bg-sage")}>{l}</a>)}
    </div></div>
  );
}
export function RevealInit() {
  const path = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    els.forEach((e) => io.observe(e)); return () => io.disconnect();
  }, [path]);
  return null;
}
export function DepthGauge() {
  const [d, setD] = useState(0);
  useEffect(() => { const f = () => setD((scrollY / Math.max(1, document.body.scrollHeight - innerHeight)) * 60); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed right-3 top-1/2 z-40 hidden h-[44vh] -translate-y-1/2 xl:block">
      <div className="absolute right-4 top-0 h-full w-px bg-ink/25" />
      {[0, 20, 40, 60].map((t) => <span key={t} className="absolute right-4 flex items-center gap-1 text-[10px] text-stone" style={{ top: (t / 60) * 100 + "%" }}><span className="mr-1">{t}</span><i className="block h-px w-2 bg-ink/40" /></span>)}
      <div className="absolute right-[10px] flex -translate-y-1/2 items-center gap-1" style={{ top: (d / 60) * 100 + "%" }}>
        <span className="whitespace-nowrap rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold text-white">{d.toFixed(1)} m</span><i className="block h-2.5 w-2.5 rounded-full bg-flame" /></div>
    </div>
  );
}

/* ---------- hero ---------- */
export function Hero() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d")!; let w = 0, h = 0, raf = 0;
    const drops = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), s: 0.004 + Math.random() * 0.007 }));
    const size = () => { const d = devicePixelRatio || 1; w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); };
    const draw = () => { x.clearRect(0, 0, w, h); x.strokeStyle = "rgba(255,255,255,.35)"; x.lineCap = "round";
      drops.forEach((d) => { d.y += d.s; d.x -= d.s * 0.12; if (d.y > 1) { d.y = 0; d.x = Math.random(); } x.beginPath(); x.moveTo(d.x * w, d.y * h); x.lineTo(d.x * w - 2, d.y * h + 14); x.stroke(); });
      if (!reduced()) raf = requestAnimationFrame(draw); };
    size(); draw(); addEventListener("resize", size); return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); };
  }, []);
  return (
    <section className="relative flex min-h-[calc(100vh-3.5rem)] items-end overflow-hidden rounded-b-[2.5rem] bg-ink text-white">
      <img src={ph("hero-narayani")} alt="ANVESAK photographed from above on the Narayani River" className="absolute inset-0 h-full w-full rounded-none object-cover" style={{ objectPosition: "38% 50%" }} />
      <div className="absolute inset-0 bg-ink/55" /><canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />
      <div aria-hidden className="absolute right-[18%] top-[42%] hidden md:block"><span className="ring" /><span className="ring" style={{ animationDelay: "1s" }} /><span className="ring" style={{ animationDelay: "2s" }} /></div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-48">
        <p className="mb-5 text-sm font-bold uppercase tracking-widest text-ripple">July 2024 · Kathmandu, Nepal</p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] sm:text-7xl">It began on a rainy night.</h1>
        <p className="mt-8 max-w-xl text-lg text-white/85">A question born from an ordinary monsoon night became a boat that maps the bottom of Nepal&apos;s rivers and lakes.</p>
        <p className="mt-3 max-w-xl text-white/70"><span className="font-display font-semibold tracking-widest text-white">ANVESAK</span>: a USV for bathymetry and terrain mapping.</p>
        <div className="mt-10 flex flex-wrap gap-3"><a href="#welcome" className="btn-grad">Read our story</a><Link href="/journey" className="btn border-2 border-white/60 hover:bg-white/10">Follow the journey</Link></div>
      </div>
    </section>
  );
}

/* ---------- engineering ---------- */
export function Anatomy() {
  const [i, setI] = useState(0), a = anatomy[i];
  return (
    <W className="bg-cream">
      <T kicker="The vehicle" title="Anatomy of ANVESAK" intro="A fiberglass pontoon catamaran that carries a SONAR, a LiDAR and a lot of lessons." />
      <div className="card grid gap-6 p-5 lg:grid-cols-[210px_1fr] lg:p-8">
        <div role="tablist" className="flex gap-2 overflow-x-auto lg:flex-col">
          {anatomy.map((t, k) => <button key={t.id} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={"chip whitespace-nowrap py-3 text-left font-display text-lg " + (k === i ? "bg-ink text-white" : "bg-cream hover:bg-sage")}>{t.t}</button>)}
        </div>
        <div className="grid gap-6 md:grid-cols-2" role="tabpanel">
          {a.img ? <img src={ph(a.img)} alt={a.t} className={"max-h-[420px] w-full bg-cream " + (a.id === "brain" ? "object-contain p-3" : "object-cover")} /> : <div className="ph flex min-h-[260px] items-center justify-center p-6 text-center text-stone">LiDAR photo to be added</div>}
          <div><p className="text-lg text-ink/85">{a.d}</p><ul className="mt-5 space-y-2">{a.f.map((f) => <li key={f} className="rounded-full bg-cream px-4 py-2 text-sm font-semibold">{f}</li>)}</ul></div>
        </div>
      </div>
    </W>
  );
}

// Three-boat wave tank: illustrative motion, driven by the wave-height slider.
export function WaveCompare() {
  const [A, setA] = useState(14), AR = useRef(A); AR.current = A;
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const g = svg.current!, q = (s: string) => g.querySelector(s) as SVGElement, xs = [150, 450, 750]; let raf = 0;
    const wave = (x: number, t: number) => 205 + AR.current * Math.sin(x * 0.02 - t * 0.0022) + AR.current * 0.35 * Math.sin(x * 0.047 - t * 0.0031);
    const slope = (x: number, t: number) => AR.current * (0.02 * Math.cos(x * 0.02 - t * 0.0022) + 0.35 * 0.047 * Math.cos(x * 0.047 - t * 0.0031));
    const frame = (t: number) => {
      let d = "M0,300 L0," + wave(0, t); for (let x = 10; x <= 900; x += 10) d += " L" + x + "," + wave(x, t); q("#wv").setAttribute("d", d + " L900,300 Z");
      xs.forEach((x, i) => {
        const f = [1, 1, 0.55][i], hv = [1, 1, 0.7][i], a = (Math.atan(slope(x, t) * 0.6) * 180 / Math.PI) * f, y = 205 + (wave(x, t) - 205) * hv - 8;
        q("#b" + i).setAttribute("transform", `translate(${x},${y}) rotate(${a})`);
        let tilt = Math.abs(a);
        if (i === 1) { const da = -a * 0.75, r = (da * Math.PI) / 180; q("#deck1").setAttribute("transform", `translate(0,-26) rotate(${da})`);
          [-28, 28].forEach((sx, k) => { const l = q("#st" + k); l.setAttribute("x2", String(sx * Math.cos(r))); l.setAttribute("y2", String(-26 + sx * Math.sin(r))); }); tilt = Math.abs(a + da); }
        q("#r" + i).textContent = tilt.toFixed(1) + "°";
      });
      if (!reduced()) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame); return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <W className="bg-mist">
      <T kicker="Compare" title="Three boats, one wave tank" intro="ANVESAK took ideas from two very different boats: the deep-V BlueBoat and the wave-adaptive WAM-V. Make the waves bigger and watch the payload." />
      <div className="card p-4 sm:p-6">
        <svg ref={svg} viewBox="0 120 900 180" className="w-full" role="img" aria-label="Animated comparison of three boats riding waves">
          <path id="wv" fill="#CFE9E3" />
          <g id="b0"><rect x="-46" y="-8" width="92" height="16" rx="8" fill="#F5614F" /><rect x="-34" y="-22" width="68" height="8" rx="4" fill="#1E293B" /><rect x="-9" y="-36" width="18" height="14" rx="4" fill="#8FDCD1" /></g>
          <g id="b1"><rect x="-46" y="-8" width="92" height="16" rx="8" fill="#0E9F8E" /><line id="st0" x1="-28" y1="-8" x2="-28" y2="-26" stroke="#64748B" strokeWidth="3" /><line id="st1" x1="28" y1="-8" x2="28" y2="-26" stroke="#64748B" strokeWidth="3" />
            <g id="deck1"><rect x="-38" y="-5" width="76" height="8" rx="4" fill="#1E293B" /><rect x="-9" y="-19" width="18" height="14" rx="4" fill="#8FDCD1" /></g></g>
          <g id="b2"><path d="M-46,-8 L46,-8 L34,10 L-34,10 Z" fill="#2B6CB0" strokeLinejoin="round" stroke="#2B6CB0" strokeWidth="6" /><rect x="-34" y="-22" width="68" height="8" rx="4" fill="#1E293B" /><rect x="-9" y="-36" width="18" height="14" rx="4" fill="#8FDCD1" /></g>
          {[0, 1, 2].map((i) => <text key={i} x={[150, 450, 750][i]} y="285" textAnchor="middle" fontSize="15" fill="#1E293B" fontWeight="700">{boats[i].n}: payload tilt <tspan id={"r" + i}>0°</tspan></text>)}
        </svg>
        <label className="mx-auto mt-2 block max-w-md"><span className="flex justify-between text-sm font-bold"><span>Wave height</span><span>{A < 8 ? "Calm" : A < 18 ? "Choppy" : "Rough"}</span></span>
          <input type="range" min={2} max={26} value={A} onChange={(e) => setA(+e.target.value)} className="mt-1 w-full accent-[#F5614F]" /></label>
        <p className="mt-2 text-center text-xs text-stone">Illustrative motion, not a measurement. Wave-adaptive suspension keeps the WAM-V deck steadier; a deep-V hull cuts pitch.</p>
      </div>
      <div className="card mt-6 overflow-x-auto p-2 sm:p-4">
        <table className="w-full min-w-[640px] text-left text-sm"><thead><tr><th className="p-3" />{boats.map((b) => <th key={b.id} className="p-3 font-display text-lg"><span className="mr-2 inline-block h-3 w-3 rounded-full" style={{ background: b.c }} />{b.n}<span className="block text-xs font-normal text-stone">{b.tag}</span></th>)}</tr></thead>
          <tbody>{compareRows.map(([k, a, b, c]) => <tr key={k} className="border-t border-line align-top"><th className="p-3 text-stone">{k}</th><td className="p-3">{a}</td><td className="p-3">{b}</td><td className="p-3">{c}</td></tr>)}</tbody></table>
        <p className="p-3 text-xs text-stone">Qualitative comparison based on each design&apos;s published concept and our own design reasoning.</p>
      </div>
    </W>
  );
}
export function HullCompare({ bare }: { bare?: boolean }) {
  const [v, setV] = useState(50);
  return (
    <W bare={bare} className="bg-cream">
      {!bare && <T kicker="Evolution" title="From deep-V to pontoons" />}
      <div className="relative aspect-[16/10] select-none overflow-hidden rounded-3xl bg-paper">
        <img src={ph("cad-final")} alt="Final pontoon catamaran CAD" className="absolute inset-0 h-full w-full rounded-none object-contain" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}><img src={ph("cad-initial")} alt="Initial deep-V catamaran CAD" className="h-full w-full rounded-none bg-paper object-contain" /></div>
        <div className="absolute inset-y-0 w-1 rounded-full bg-flame" style={{ left: v + "%" }} />
        <span className="chip absolute left-3 top-3 bg-ink text-xs text-white">Version 1: deep-V</span><span className="chip absolute right-3 top-3 bg-flame text-xs text-ink">Final: pontoons</span>
        <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Compare hull designs" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
    </W>
  );
}
export function Froude() {
  const [v, setV] = useState(1.2), fr = v / Math.sqrt(9.81 * 1.5);
  const mode = fr < 0.4 ? "Displacement regime: efficient and stable, where ANVESAK lives" : fr < 0.5 ? "Transition: wave-making resistance climbing" : "Semi-planing: pontoons are the wrong tool";
  return (
    <W className="bg-sage">
      <T kicker="Design math" title="Why pontoons? Do the Froude math." intro="Fr = V / √(g·L). With a 1.5 m waterline, how fast can the hull go before it fights its own waves?" />
      <div className="card max-w-xl p-6"><label className="block"><span className="flex justify-between font-bold"><span>Speed</span><span>{v.toFixed(1)} m/s</span></span><input type="range" min={0.2} max={2.5} step={0.1} value={v} onChange={(e) => setV(+e.target.value)} className="w-full accent-[#F5614F]" /></label>
        <div className="mt-5 h-3 rounded-full bg-cream"><div className="h-3 rounded-full bg-gradient-to-r from-water to-flame" style={{ width: Math.min(100, (fr / 0.7) * 100) + "%" }} /></div>
        <p className="mt-3 font-display text-4xl">Fr = {fr.toFixed(2)}</p><p className="text-stone">{mode}</p></div>
    </W>
  );
}

/* ---------- sonar simulator (lives in the Calibration milestone) ---------- */
export function SonarLab({ bare }: { bare?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [T_, setT] = useState(20), [S, setS] = useState(0.5), [A, setA] = useState(1500);
  const cTrue = 1449 + 4.6 * T_ - 0.055 * T_ * T_ + 1.39 * (S - 35) + 0.017 * 5, err = (A / cTrue - 1) * 100;
  const P = useRef({ cTrue, A }); P.current = { cTrue, A };
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!, Wd = 900, H = 440; c.width = Wd; c.height = H;
    const bed = (u: number) => 6 + 2.4 * Math.sin(u * 7) + 1.2 * Math.sin(u * 19 + 1) - (u > 0.55 && u < 0.72 ? 3 * Math.sin(((u - 0.55) / 0.17) * Math.PI) : 0);
    const sy = (d: number) => 70 + d * 17, cy = (d: number) => 330 + d * 8;
    let pings: { x: number; t: number }[] = [], tr: number[][] = [], last = 0, prev = 0, raf = 0;
    const frame = (now: number, still: boolean) => {
      const u = still ? 0.5 : (now % 14000) / 14000, bx = u * Wd;
      if (u < prev) { tr = []; pings = []; } prev = u;
      if (!still && now - last > 140) { last = now; pings.push({ x: bx, t: now }); const k = P.current.A / P.current.cTrue; tr.push([bx, bed(u), bed(u) * k]); }
      g.clearRect(0, 0, Wd, H); g.fillStyle = "#CFE9E3"; g.fillRect(0, 70, Wd, 235);
      g.beginPath(); g.moveTo(0, 305); for (let px = 0; px <= Wd; px += 6) g.lineTo(px, sy(bed(px / Wd))); g.lineTo(Wd, 305); g.fillStyle = "#58706A"; g.fill();
      g.fillStyle = "#FCF8F5"; g.fillRect(0, 305, Wd, 135); g.strokeStyle = "#D3DDD6"; g.beginPath(); g.moveTo(0, 305); g.lineTo(Wd, 305); g.stroke();
      g.strokeStyle = "rgba(14,159,142,.55)"; g.beginPath(); g.moveTo(bx, 70); g.lineTo(bx, sy(bed(u))); g.stroke();
      pings.forEach((p) => { const age = now - p.t; if (age < 900) { g.strokeStyle = `rgba(14,159,142,${1 - age / 900})`; g.beginPath(); g.arc(p.x, 72, age * 0.12, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); } });
      g.fillStyle = "#F5614F"; g.beginPath(); g.roundRect(bx - 26, 56, 52, 10, 5); g.fill(); g.fillStyle = "#1E293B"; g.fillRect(bx - 26, 66, 52, 4);
      const line = (i: number, col: string, w: number) => { g.strokeStyle = col; g.lineWidth = w; g.lineJoin = "round"; g.beginPath(); tr.forEach((t, k) => (k ? g.lineTo(t[0], cy(t[i])) : g.moveTo(t[0], cy(t[i])))); g.stroke(); g.lineWidth = 1; };
      line(1, "#64748B", 2); line(2, "#F5614F", 2.5);
      g.font = "700 13px Nunito, sans-serif"; g.fillStyle = "#64748B"; g.fillText("true bed", 12, 326); g.fillStyle = "#F5614F"; g.fillText("what the sonar reports", 12, 344);
      if (!still) raf = requestAnimationFrame((t) => frame(t, false));
    };
    if (reduced()) { for (let i = 0; i < 100; i++) { const u = i / 200, k = P.current.A / P.current.cTrue; tr.push([u * Wd, bed(u), bed(u) * k]); } frame(0, true); }
    else raf = requestAnimationFrame((t) => frame(t, false));
    return () => cancelAnimationFrame(raf);
  }, [A, T_, S]);
  const R = ({ l, v, set, min, max, step, u }: { l: string; v: number; set: (n: number) => void; min: number; max: number; step: number; u: string }) => (
    <label className="block"><span className="flex justify-between text-sm font-bold"><span>{l}</span><span>{v}{u}</span></span><input type="range" className="mt-1 w-full accent-[#F5614F]" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} /></label>
  );
  return (
    <W bare={bare} className="bg-paper">
      <canvas ref={ref} className="w-full rounded-3xl border border-line bg-paper" aria-label="Animated side view of a boat pinging the riverbed" />
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="space-y-4"><R l="Water temperature" v={T_} set={setT} min={0} max={30} step={1} u=" °C" /><R l="Salinity" v={S} set={setS} min={0} max={35} step={0.5} u=" ppt" /></div>
        <div className="space-y-4"><R l="Speed of sound the sonar assumes" v={A} set={setA} min={1400} max={1560} step={1} u=" m/s" /><button className="btn bg-ink text-sm text-white" onClick={() => setA(Math.round(cTrue))}>Calibrate: use the real speed</button></div>
        <div className="rounded-3xl bg-cream p-5"><p className="text-sm text-stone">Real speed of sound here</p><p className="font-display text-3xl">{cTrue.toFixed(0)} m/s</p>
          <p className="mt-3 text-sm text-stone">Depth error</p><p className={"font-display text-3xl " + (Math.abs(err) < 1 ? "text-water" : "text-ember")}>{err > 0 ? "+" : ""}{err.toFixed(1)}%</p></div>
      </div>
      <p className="mt-5 text-stone">A sonar times a ping down and back, then multiplies by an assumed speed of sound. Slide the assumed speed away from the real one and the whole bed warps. The real speed follows an empirical formula of temperature, salinity and depth.</p>
    </W>
  );
}

/* ---------- field map ---------- */
const X = (lon: number) => 20 + (lon - 80) * 92, Y = (lat: number) => 20 + (30.5 - lat) * 92;
const outline = [[80.06, 28.83], [80.5, 29.7], [81.1, 30.2], [81.4, 30.4], [82.2, 30.05], [83.4, 29.3], [84.1, 28.9], [84.9, 28.3], [85.7, 28.3], [86.0, 27.9], [86.7, 28.1], [87.5, 27.8], [88.1, 27.9], [88.2, 26.4], [87.3, 26.4], [86.0, 26.65], [85.0, 26.6], [84.0, 27.0], [83.3, 27.35], [82.7, 27.5], [82.0, 28.1], [81.4, 28.4], [80.6, 28.6]].map(([a, b]) => X(a) + "," + Y(b)).join(" ");
export function FieldMap() {
  const [i, setI] = useState(4), s = sites[i];
  return (
    <W className="bg-mist">
      <T kicker="Map" title="Seven sites across Nepal" />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="card p-4">
          <svg viewBox="0 0 800 420" className="w-full" role="group" aria-label="Schematic map of Nepal with test sites">
            <polygon points={outline} fill="#E9EEE7" stroke="#64748B" strokeLinejoin="round" strokeWidth="2" />
            <polyline points={route.map(([a, b]) => X(a) + "," + Y(b)).join(" ")} fill="none" stroke="#F5614F" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 8" className="route" />
            {sites.map((p, k) => (
              <g key={p.id} tabIndex={0} role="button" aria-label={p.name} className="cursor-pointer" onClick={() => setI(k)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setI(k)}>
                {i === k && <circle cx={X(p.lon)} cy={Y(p.lat)} r="8" fill="none" stroke="#F5614F" className="pulse" strokeWidth="2" />}
                <circle cx={X(p.lon)} cy={Y(p.lat)} r={i === k ? 7 : 5} fill={p.kind === "apf" ? "#F5614F" : "#0E9F8E"} /><circle cx={X(p.lon)} cy={Y(p.lat)} r="14" fill="transparent" />
              </g>
            ))}
          </svg>
          <p className="mt-2 text-xs text-stone"><span className="text-water">●</span> Kathmandu valley and Kulekhani · <span className="text-flame">●</span> APF expedition, May 2026 · dashed: expedition route. Schematic map; valley positions approximate.</p>
          <div className="mt-4 flex flex-wrap gap-2">{sites.map((p, k) => <button key={p.id} onClick={() => setI(k)} aria-pressed={i === k} className={"chip " + (i === k ? "bg-ink text-white" : "bg-cream hover:bg-sage")}>{p.name}</button>)}</div>
        </div>
        <article className="card overflow-hidden">
          <img src={ph(s.photo)} alt={s.name} loading="lazy" className="h-56 w-full rounded-none object-cover" />
          <div className="p-6"><p className="text-sm font-bold text-hot">{s.when}</p><h3 className="text-2xl">{s.name}</h3><p className="mt-1 text-sm text-stone">Goal: {s.goal}</p><p className="mt-3">{s.story}</p>
            <div className="mt-5 grid grid-cols-2 gap-3">{s.stats.map(([k, v]) => <div key={k} className="rounded-2xl bg-cream p-3"><p className="font-display text-xl">{EMBARGO ? <span className="select-none text-stone/40" aria-label="withheld">▒▒▒▒</span> : v}</p><p className="text-xs text-stone">{k}</p></div>)}</div>
            {EMBARGO && <p className="mt-3 text-xs text-stone">Numbers are embargoed until publication.</p>}</div>
        </article>
      </div>
    </W>
  );
}

/* ---------- gallery: albums + videos ---------- */
export function Gallery() {
  const [tab, setTab] = useState<"photos" | "videos">("photos"), [al, setAl] = useState<string | null>(null), [box, setBox] = useState<number | null>(null);
  const album = albums.find((a) => a.id === al), ph_ = album?.photos ?? [];
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setBox(null); if (e.key === "ArrowRight") setBox((b) => (b === null ? b : (b + 1) % ph_.length)); if (e.key === "ArrowLeft") setBox((b) => (b === null ? b : (b + ph_.length - 1) % ph_.length)); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [ph_.length]);
  const Tab = ({ id, l }: { id: "photos" | "videos"; l: string }) => <button onClick={() => { setTab(id); setAl(null); }} aria-pressed={tab === id} className={"chip !px-6 !py-2.5 text-base shadow-soft " + (tab === id ? "bg-gradient-to-r from-hot to-water text-white" : "bg-paper hover:bg-cream")}>{l}</button>;
  return (
    <W className="bg-cream">
      <div className="mb-8 flex gap-3"><Tab id="photos" l="Photos" /><Tab id="videos" l="Videos" /></div>
      {tab === "photos" && !album && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((a) => (
            <button key={a.id} onClick={() => setAl(a.id)} className="card group overflow-hidden text-left transition hover:-translate-y-1">
              <div className="relative h-56 overflow-hidden"><img src={ph(a.photos[0][0])} alt="" loading="lazy" className="h-full w-full rounded-none object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" /><div className="absolute bottom-4 left-5 text-white"><p className="text-sm text-white/80">{a.when}</p><p className="font-bold">{a.photos.length} photos</p></div></div>
              <div className="p-5"><h3 className="text-xl text-hot">{a.t}</h3><p className="mt-1 text-stone">{a.d}</p></div>
            </button>
          ))}
        </div>
      )}
      {tab === "photos" && album && (
        <div><button className="btn-ghost mb-5 !py-2 text-sm" onClick={() => setAl(null)}>← All albums</button>
          <h2 className="text-3xl font-semibold">{album.t}</h2><p className="text-stone">{album.d} · {album.when}</p>
          <div className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {album.photos.map(([src, title], k) => <button key={src + k} onClick={() => setBox(k)} aria-label={"Open " + title} className="mb-4 block w-full overflow-hidden rounded-3xl bg-cream shadow-soft"><img src={ph(src)} alt={title} loading="lazy" className="w-full rounded-none transition duration-500 hover:scale-105" /></button>)}
          </div>
        </div>
      )}
      {tab === "videos" && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v) => (
            <article key={v.t} className="card overflow-hidden">
              {v.src ? (v.src.includes("youtube") ? <iframe src={v.src} title={v.t} className="aspect-video w-full" allowFullScreen loading="lazy" /> : <video src={v.src} controls className="aspect-video w-full" />)
                : <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-sage to-mist"><span className="grid h-16 w-16 place-items-center rounded-full bg-paper text-2xl text-hot shadow-soft">▶</span><span className="absolute bottom-3 right-4 text-xs text-stone">Coming soon</span></div>}
              <div className="p-5"><h3 className="text-xl text-hot">{v.t}</h3><p className="mt-1 text-stone">{v.d}</p></div>
            </article>
          ))}
        </div>
      )}
      {box !== null && ph_[box] && (
        <div role="dialog" aria-modal="true" aria-label={ph_[box][1]} onClick={() => setBox(null)} className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-3 bg-ink/95 p-5 text-white">
          <img src={ph(ph_[box][0])} alt={ph_[box][1]} className="max-h-[78vh] max-w-full object-contain" /><p>{ph_[box][1]}</p>
          <button className="btn border-2 border-white/60 !py-1.5" onClick={() => setBox(null)} autoFocus>Close</button>
        </div>
      )}
    </W>
  );
}
