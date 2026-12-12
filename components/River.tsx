"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { milestones, ph } from "@/data/site";
import { HullCompare, SonarLab, reduced } from "./Interactive";

const H = 4400, VW = 1000, TOP = 200, OCEAN = H * 0.9, END = H * 0.93;
const riverY = (p: number) => TOP + p * (END - TOP);
const cx = (y: number) => 500 + 175 * Math.sin((y - TOP) / 380) * Math.min(1, (y - TOP) / 450) * (1 - Math.max(0, (y - H * 0.78) / (H * 0.12)) * 0.6);
const width = (y: number) => 10 + 140 * Math.pow(Math.min(1, Math.max(0, (y - TOP) / (OCEAN - TOP))), 1.4);
const zones: [string, number][] = [["Glacier", 0.02], ["Alpine", 0.2], ["Forest", 0.4], ["Plains", 0.6], ["Delta", 0.82], ["Ocean", 0.94]];

function rng(seed: number) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

function Landscape() {
  const d = useMemo(() => {
    const r = rng(7), yy: number[] = []; for (let y = TOP; y <= OCEAN; y += 14) yy.push(y);
    const L = yy.map((y) => `${cx(y) - width(y) / 2},${y}`), Rr = yy.map((y) => `${cx(y) + width(y) / 2},${y}`).reverse();
    const poly = "M" + L.join(" L") + " L" + Rr.join(" L") + " Z", center = "M" + yy.map((y) => `${cx(y)},${y}`).join(" L");
    const away = (x: number, y: number, pad: number) => Math.abs(x - cx(y)) > width(y) / 2 + pad;
    const trees: [number, number][] = [], rocks: [number, number, number][] = [], fields: [number, number, number, number, string][] = [], houses: [number, number][] = [];
    for (let n = 0; n < 260; n++) { const x = r() * VW, y = H * 0.33 + r() * (H * 0.2); if (away(x, y, 24)) trees.push([x, y]); }
    for (let n = 0; n < 70; n++) { const x = r() * VW, y = H * 0.14 + r() * (H * 0.17); if (away(x, y, 20)) rocks.push([x, y, 6 + r() * 14]); }
    const cols = ["#D9E5B0", "#EAD9A8", "#CFE3C2", "#E7D2B0"];
    for (let n = 0; n < 70; n++) { const x = r() * (VW - 90), y = H * 0.56 + r() * (H * 0.22); if (away(x + 40, y, 30) && away(x, y, 30)) fields.push([x, y, 50 + r() * 70, 24 + r() * 34, cols[Math.floor(r() * 4)]]); }
    for (let n = 0; n < 16; n++) { const x = r() * VW, y = H * 0.58 + r() * (H * 0.2); if (away(x, y, 40)) houses.push([x, y]); }
    return { poly, center, trees, rocks, fields, houses };
  }, []);
  const waves = Array.from({ length: 14 }, (_, i) => OCEAN + 40 + i * 28);
  return (
    <svg viewBox={`0 0 ${VW} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3EFF8" /><stop offset=".14" stopColor="#D5DEE8" /><stop offset=".2" stopColor="#CFC8BA" /><stop offset=".3" stopColor="#C9CDB8" />
          <stop offset=".38" stopColor="#BAD3AE" /><stop offset=".52" stopColor="#C8DDB5" /><stop offset=".62" stopColor="#E3E8C9" /><stop offset=".8" stopColor="#EFE8CB" /><stop offset=".9" stopColor="#F2E7C6" /><stop offset=".901" stopColor="#4FB8D6" /><stop offset="1" stopColor="#0B6FA0" />
        </linearGradient>
        <linearGradient id="rv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CDEBFA" /><stop offset=".35" stopColor="#5CC7D6" /><stop offset=".8" stopColor="#1FA9B8" /><stop offset="1" stopColor="#2EA6D2" /></linearGradient>
      </defs>
      <rect width={VW} height={H} fill="url(#land)" />
      {/* Himalayan peak and glacier */}
      <polygon points="40,760 230,360 330,470 470,90 520,60 600,230 700,360 820,300 990,760" fill="#9FB1C6" />
      <polygon points="470,90 520,60 600,230 540,215 505,290 460,200 420,250" fill="#F7FBFE" />
      <polygon points="230,360 275,300 330,470 285,430" fill="#EAF3FA" /><polygon points="700,360 760,310 820,300 790,380" fill="#EAF3FA" />
      <polygon points="500,150 540,215 505,290 470,215 475,150" fill="#D8ECF8" /><polygon points={`480,215 520,215 530,330 505,${TOP + 20} 490,330`} fill="#CDEBFA" />
      {d.rocks.map(([x, y, s], i) => <ellipse key={i} cx={x} cy={y} rx={s} ry={s * 0.6} fill="#B7AFA0" />)}
      {d.trees.map(([x, y], i) => <polygon key={i} points={`${x},${y - 18} ${x - 9},${y} ${x + 9},${y}`} fill={i % 3 ? "#5B8F68" : "#6FA57A"} />)}
      {d.fields.map(([x, y, w, h, c], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={8} fill={c} />)}
      {d.houses.map(([x, y], i) => <g key={i}><rect x={x} y={y} width="14" height="10" rx="2" fill="#E8D5B5" /><polygon points={`${x - 2},${y} ${x + 7},${y - 8} ${x + 16},${y}`} fill="#DD4B39" /></g>)}
      {waves.map((y, i) => <path key={y} d={`M0 ${y} Q 60 ${y - 10} 120 ${y} T 240 ${y} T 360 ${y} T 480 ${y} T 600 ${y} T 720 ${y} T 840 ${y} T 960 ${y} T 1080 ${y}`} fill="none" stroke="#fff" strokeOpacity={0.18 + (i % 3) * 0.06} strokeWidth="3" />)}
      <path d={d.poly} fill="url(#rv)" />
      <path d={d.center} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeDasharray="3 18" strokeLinecap="round" className="route" />
      <ellipse cx={cx(OCEAN)} cy={OCEAN + 20} rx="180" ry="60" fill="#2EA6D2" opacity=".55" />
    </svg>
  );
}

export function River() {
  const [open, setOpen] = useState<number | null>(null), box = useRef<HTMLDivElement>(null), [by, setBy] = useState(TOP);
  useEffect(() => {
    const f = () => { const r = box.current!.getBoundingClientRect(); const p = (innerHeight * 0.55 - r.top) / r.height; setBy(Math.min(END, Math.max(TOP, p * H))); };
    f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => { const id = location.hash.slice(1), i = milestones.findIndex((m) => m.id === id); if (i >= 0) setOpen(i); }, []);
  useEffect(() => {
    if (open === null) { history.replaceState(null, "", location.pathname); return; }
    history.replaceState(null, "", "#" + milestones[open].id); document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null); addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", k); };
  }, [open]);
  const m = open === null ? null : milestones[open];
  return (
    <>
      <div ref={box} className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-[2.5rem] shadow-soft" style={{ height: H }}>
        <Landscape />
        {zones.map(([z, p]) => <span key={z} className="chip absolute left-3 bg-paper/90 text-xs uppercase tracking-widest text-stone shadow-soft" style={{ top: H * p }}>{z}</span>)}
        {/* the boat floats down as you scroll */}
        <div aria-hidden className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-[top] duration-200" style={{ left: cx(by) / 10 + "%", top: by }}>
          <svg width="46" height="40" viewBox="0 0 46 40"><rect x="2" y="24" width="42" height="10" rx="5" fill="#F5614F" /><rect x="8" y="16" width="30" height="7" rx="3.5" fill="#1E293B" /><rect x="20" y="5" width="6" height="11" rx="2" fill="#8FDCD1" /></svg>
        </div>
        {milestones.map((ms, i) => {
          const y = riverY(ms.p), x = cx(y), right = i % 2 === 0;
          return (
            <div key={ms.id} className={"absolute z-20 flex items-center gap-3 " + (right ? "flex-row" : "flex-row-reverse")} style={{ left: x / 10 + "%", top: y, transform: right ? "translate(-24px,-50%)" : "translate(calc(-100% + 24px),-50%)" }}>
              <button onClick={() => setOpen(i)} aria-label={"Open milestone: " + ms.t} className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full border-4 border-flame bg-paper font-display text-lg font-semibold shadow-soft transition hover:scale-110 hover:bg-flame">
                <span className="absolute inset-0 rounded-full border-2 border-flame/60 ring-pulse" aria-hidden />{i + 1}</button>
              <button onClick={() => setOpen(i)} className={"card max-w-[9.5rem] p-3 text-left transition hover:-translate-y-0.5 sm:max-w-[16rem] sm:p-4 " + (right ? "" : "text-right")}>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-hot sm:text-xs">{ms.date}</span><span className="block font-display text-sm leading-tight sm:text-lg">{ms.t}</span></button>
            </div>
          );
        })}
      </div>
      {m && open !== null && (
        <div role="dialog" aria-modal="true" aria-label={m.t} onClick={() => setOpen(null)} className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-6">
          <div onClick={(e) => e.stopPropagation()} className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] bg-paper p-6 shadow-soft sm:rounded-[2rem] sm:p-8">
            <div className="flex items-start justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-widest text-hot">Milestone {open + 1} of {milestones.length} · {m.date}</p><h2 className="mt-1 text-3xl font-semibold">{m.t}</h2></div>
              <button onClick={() => setOpen(null)} className="btn bg-cream !px-4 !py-2 text-sm" autoFocus>Close</button></div>
            {m.quote && <p className="my-6 rounded-3xl bg-flame p-6 font-display text-3xl leading-tight text-ink">{m.quote}</p>}
            {m.photos.length > 0 && <div className={"mt-5 grid gap-3 " + (m.photos.length > 1 ? "sm:grid-cols-2" : "")}>{m.photos.map((p) => <img key={p} src={ph(p)} alt={m.t} loading="lazy" className="max-h-72 w-full object-cover" />)}</div>}
            <div className="mt-5 space-y-3 text-lg text-ink/85">{m.body.map((b) => <p key={b}>{b}</p>)}</div>
            {m.extra === "hulls" && <div className="mt-6"><HullCompare bare /></div>}
            {m.extra === "sonar" && <div className="mt-6"><SonarLab bare /></div>}
            {m.link && <Link href={m.link[1]} className="btn-grad mt-6">{m.link[0]} →</Link>}
            <div className="mt-8 flex justify-between gap-3 border-t border-line pt-5">
              <button disabled={open === 0} onClick={() => setOpen(open - 1)} className="btn-ghost !py-2 text-sm disabled:opacity-30">← Upstream</button>
              <button disabled={open === milestones.length - 1} onClick={() => setOpen(open + 1)} className="btn-grad !py-2 text-sm disabled:opacity-30">Downstream →</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
