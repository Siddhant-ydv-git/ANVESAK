"use client";
import { useEffect, useRef, useState } from "react";

const KEY = "anvesak-cursor";
const PX = 108, PY = 48, HX = 24, L1 = 17, L2 = 17, WATER = 84; // paddle pivot, hand spread, arm bones, waterline

// The kayaker photo replaces the mouse pointer on desktop. The photo is split into layers: the paddler and boat,
// a redrawn paddle on its own pivot, and his fists on top. Moving the mouse makes the PADDLE stroke (blades lift and
// dip, splashing the water) while the boat only rocks gently. He faces his direction of travel.
// Hotspot = the middle of the paddle. Frame is 1570x1015 photo units.
const W = 50, H = Math.round((50 * 1015) / 1570), K = W / 1570; // display size in px (smaller = lower W)
const PIV = [770.7, 500.9], BASE = 40.24, GRIP = [-220, 220], FRAME = [1570, 1015];
const FISTS = [{ src: "fist-l", box: [544, 298, 116, 120] }, { src: "fist-r", box: [870, 585, 136, 116] }];
export function KayakCursor() {
  const root = useRef<HTMLDivElement>(null), inner = useRef<HTMLDivElement>(null), flip = useRef<HTMLDivElement>(null), boat = useRef<HTMLDivElement>(null);
  const pad = useRef<SVGGElement>(null), rip = useRef<SVGGElement>(null), wake = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const el = root.current!, html = document.documentElement, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = () => { const on = localStorage.getItem(KEY) !== "off"; html.classList.toggle("kayak-cursor", on); el.style.display = on ? "block" : "none"; };
    apply(); addEventListener("kayak-toggle", apply);
    const rp = Array.from(rip.current!.children) as SVGElement[];
    let tx = -200, ty = -200, x = -200, y = -200, px = x, py = y, phase = 0, amp = 0, dir = 1, tilt = 0, scale = 1, want = 1, seen = false, raf = 0;
    const move = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; if (!seen) { seen = true; x = px = tx; y = py = ty; } el.style.opacity = "1"; want = (e.target as Element)?.closest?.("a,button,[role=button],[role=tab],input,label,summary") ? 1.1 : 1; };
    const leave = () => { el.style.opacity = "0"; }, down = () => { want = 0.9; }, up = () => { want = 1; };
    addEventListener("mousemove", move); document.addEventListener("mouseleave", leave); addEventListener("mousedown", down); addEventListener("mouseup", up);
    const frame = (t: number) => {
      x += (tx - x) * 0.3; y += (ty - y) * 0.3;
      const vx = x - px, vy = y - py, sp = Math.hypot(vx, vy); px = x; py = y;
      if (Math.abs(vx) > 0.8) dir = vx > 0 ? -1 : 1; // mirrored: moving right turns the bow left, and vice versa
      amp += ((sp > 0.6 ? 1 : 0) - amp) * 0.12; phase += sp * 0.06 + (amp > 0.05 ? 0.08 : 0);
      tilt += (Math.max(-6, Math.min(6, vy * 0.5)) - tilt) * 0.15; scale += (want - scale) * 0.25;
      const swing = still ? 0 : Math.sin(phase) * 15 * amp, bob = still ? 0 : Math.sin(t * 0.004) * 1.1, ang = BASE + swing, r = (ang * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
      el.style.transform = `translate3d(${x}px,${y + bob}px,0)`; inner.current!.style.transform = `translate(-47%,-46.5%) scale(${scale})`;
      flip.current!.style.transform = `scaleX(${dir})`;
      boat.current!.style.transform = `rotate(${tilt + (still ? 0 : Math.sin(phase) * -0.9 * amp)}deg)`; // boat barely moves; paddle does the work
      pad.current!.setAttribute("transform", `translate(${PIV[0]} ${PIV[1]}) rotate(${ang})`);
      [-1, 1].forEach((sg, i) => { // blade tips: ripple where a blade is in the water
        const lx = sg > 0 ? 812 : -677, tipX = PIV[0] + lx * c, tipY = PIV[1] + lx * s, depth = tipY - 930;
        const e = rp[i]; e.setAttribute("cx", String(tipX)); e.setAttribute("cy", String(Math.max(tipY, 930) + 18)); e.setAttribute("opacity", String(depth > 0 ? Math.min(0.95, depth / 70 + 0.3) : 0));
        e.setAttribute("rx", String(70 + Math.max(0, depth) * 0.5)); e.setAttribute("ry", String(18 + Math.max(0, depth) * 0.12));
      });
      wake.current!.setAttribute("opacity", String(Math.min(1, amp) * 0.9));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); removeEventListener("kayak-toggle", apply); removeEventListener("mousemove", move); document.removeEventListener("mouseleave", leave); removeEventListener("mousedown", down); removeEventListener("mouseup", up); html.classList.remove("kayak-cursor"); };
  }, []);
  const abs = { position: "absolute", inset: 0, width: W, height: H } as const;
  return (
    <div ref={root} aria-hidden style={{ position: "fixed", left: 0, top: 0, pointerEvents: "none", zIndex: 9999, opacity: 0, display: "none", transition: "opacity .2s", willChange: "transform" }}>
      <div ref={inner} style={{ width: W, height: H, transform: "translate(-47%,-46.5%)" }}>
        <div ref={flip} style={{ position: "relative", width: W, height: H, transformOrigin: "47% 46.5%" }}>
          <svg viewBox={`0 0 ${FRAME[0]} ${FRAME[1]}`} style={{ ...abs, overflow: "visible" }}>
            <ellipse cx="770" cy="990" rx="720" ry="40" fill="#0F2A33" opacity=".22" />
            <g ref={rip} fill="none" stroke="#fff" strokeWidth="9"><ellipse cx="0" cy="0" rx="70" ry="18" opacity="0" /><ellipse cx="0" cy="0" rx="70" ry="18" opacity="0" /></g>
            <g ref={wake} opacity="0" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round"><path d="M1440,850 q80,30 120,0" /><path d="M1420,905 q80,35 140,15" /><path d="M120,930 q-60,30 -110,10" /></g>
          </svg>
          <div ref={boat} style={{ ...abs, transformOrigin: "50% 80%" }}>
            <img src="/assets/cursor/body.webp" alt="" draggable={false} style={{ ...abs, borderRadius: 0, filter: "drop-shadow(0 2px 2px rgba(15,42,51,.3))" }} />
            <svg viewBox={`0 0 ${FRAME[0]} ${FRAME[1]}`} style={{ ...abs, overflow: "visible" }}>
              <defs><linearGradient id="kb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F26B2B" /><stop offset="1" stopColor="#C5400F" /></linearGradient></defs>
              <g ref={pad}>
                <line x1="-407" y1="0" x2="556" y2="0" stroke="#D3D9DC" strokeWidth="26" />
                <line x1="-405" y1="0" x2="-330" y2="0" stroke="#1A1D20" strokeWidth="27" /><line x1="-300" y1="0" x2="-130" y2="0" stroke="#1A1D20" strokeWidth="27" /><line x1="130" y1="0" x2="300" y2="0" stroke="#1A1D20" strokeWidth="27" /><line x1="520" y1="0" x2="556" y2="0" stroke="#1A1D20" strokeWidth="30" />
                <path d="M-407,-13 Q-425,-66 -560,-70 Q-668,-66 -677,0 Q-668,66 -560,70 Q-425,66 -407,13 Z" fill="url(#kb)" stroke="#8E2D0B" strokeWidth="5" strokeLinejoin="round" />
                <path d="M556,-13 Q574,-64 700,-68 Q804,-64 812,0 Q804,64 700,68 Q574,64 556,13 Z" fill="url(#kb)" stroke="#8E2D0B" strokeWidth="5" strokeLinejoin="round" />
                <line x1="-640" y1="0" x2="-430" y2="0" stroke="#fff" strokeOpacity=".28" strokeWidth="10" /><line x1="580" y1="0" x2="780" y2="0" stroke="#fff" strokeOpacity=".28" strokeWidth="10" />
              </g>
            </svg>
            {FISTS.map((f) => <img key={f.src} src={`/assets/cursor/${f.src}.webp`} alt="" draggable={false} style={{ position: "absolute", left: f.box[0] * K, top: f.box[1] * K, width: f.box[2] * K, height: f.box[3] * K, borderRadius: 0 }} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CursorToggle() {
  const [on, setOn] = useState(true);
  useEffect(() => setOn(localStorage.getItem(KEY) !== "off"), []);
  return (
    <button className="hidden rounded-full border border-white/30 px-4 py-1.5 text-sm font-bold hover:bg-white/10 [@media(pointer:fine)]:inline-flex"
      onClick={() => { const n = !on; localStorage.setItem(KEY, n ? "on" : "off"); setOn(n); dispatchEvent(new Event("kayak-toggle")); }}>
      Kayak cursor: {on ? "on" : "off"}
    </button>
  );
}
