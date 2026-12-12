/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Logo } from "./Logo";
import { CursorToggle } from "./KayakCursor";
import { EMBARGO, applications, apfDays, coverage, coverageGroups, em, future, layers, lead, lessons, objectives, orgs, people, ph, pipeline, problems, site, specs, statusLabel, subsystems, vault } from "@/data/site";

/* ---------- embargo helpers ---------- */
export function Locked({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={"relative flex min-h-[200px] flex-col items-center justify-center overflow-hidden rounded-3xl bg-ink p-6 text-center text-white " + className}>
      <span aria-hidden className="ring" /><span aria-hidden className="ring" style={{ animationDelay: "1.4s" }} />
      <svg className="relative" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F5614F" strokeWidth="2" strokeLinecap="round" aria-hidden><rect x="5" y="11" width="14" height="9" rx="3" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
      <p className="relative mt-3 font-display text-lg">{label}</p><p className="relative text-sm text-white/70">Embargoed until publication</p>
    </div>
  );
}
export function Gate({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return EMBARGO ? <Locked label={label} className={className} /> : <>{children}</>;
}
export function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl bg-cream p-4">
      <p className="font-display text-2xl">{EMBARGO ? <span className="select-none text-stone/40" aria-label="withheld">▒▒▒▒</span> : v}</p>
      <p className="text-sm text-stone">{k}</p>
    </div>
  );
}

/* ---------- layout bits ---------- */
export function PageHero({ kicker, title, intro, img }: { kicker: string; title: string; intro: string; img?: string }) {
  return (
    <section className={"relative overflow-hidden rounded-b-[2.5rem] " + (img ? "text-white" : "bg-sage")}>
      {img && (<><img src={ph(img)} alt="" className="absolute inset-0 h-full w-full rounded-none object-cover" /><div className="absolute inset-0 bg-ink/65" /></>)}
      <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-16 sm:pb-20 sm:pt-24">
        <p className={"text-sm font-bold uppercase tracking-widest " + (img ? "text-ripple" : "text-hot")}>{kicker}</p>
        <h1 className="mt-3 max-w-4xl text-5xl font-semibold leading-[1.05] sm:text-6xl">{title}</h1>
        <p className={"mt-4 max-w-2xl text-lg " + (img ? "text-white/85" : "text-ink/75")}>{intro}</p>
      </div>
    </section>
  );
}
export const Sec = ({ id, className = "", children }: { id?: string; className?: string; children: React.ReactNode }) => (
  <section id={id} className={"scroll-mt-28 px-5 py-16 " + className}><div className="mx-auto max-w-7xl">{children}</div></section>
);
export const Head = ({ kicker, title, intro }: { kicker?: string; title: string; intro?: string }) => (
  <div className="reveal mb-10 max-w-3xl">{kicker && <p className="text-sm font-bold uppercase tracking-widest text-hot">{kicker}</p>}
    <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">{title}</h2>{intro && <p className="mt-3 text-lg text-stone">{intro}</p>}
    <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-flame to-water" /></div>
);

/* ---------- home ---------- */
export function LeadMessage() {
  return (
    <Sec id="welcome" className="bg-cream">
      <div className="reveal card grid gap-8 p-6 sm:p-10 lg:grid-cols-[260px_1fr]">
        <div className="text-center lg:text-left">
          <img src={lead.photo} alt={lead.name} className="mx-auto h-40 w-40 rounded-full border-4 border-paper object-cover shadow-soft lg:mx-0" />
          <p className="mt-4 font-display text-2xl">{lead.name}</p><p className="text-stone">{lead.role}</p>
          <p className="mt-2 text-sm font-bold uppercase tracking-widest text-hot">A message from the team</p>
        </div>
        <div className="space-y-4 text-lg leading-relaxed text-ink/85">
          {lead.paras.map((p) => <p key={p}>{p}</p>)}
          <Link href="/journey" className="btn-grad mt-4">Flow with the journey →</Link>
        </div>
      </div>
    </Sec>
  );
}
export function Problems() {
  return (
    <Sec id="mission" className="bg-cream">
      <Head kicker="The mission" title="Why Nepal needs to see underwater" />
      <div className="grid gap-5 md:grid-cols-3">
        {problems.map((p) => <div key={p.t} className="reveal card p-6"><h3 className="text-xl">{p.t}</h3><p className="mt-2 text-stone">{p.d}</p></div>)}
      </div>
      <div className="reveal mt-8 grid gap-6 rounded-3xl bg-ink p-8 text-white md:grid-cols-2">
        <div><h3 className="text-2xl text-ripple">The goal</h3><p className="mt-3 font-display text-2xl leading-snug">An integrated USV that generates a complete 3D map of a water body: the bed below and the terrain around it.</p></div>
        <ol className="space-y-3">{objectives.map((o, i) => <li key={o} className="flex gap-4 border-b border-white/15 pb-3"><span className="font-display text-flame">0{i + 1}</span>{o}</li>)}</ol>
      </div>
      <h3 className="reveal mt-12 text-2xl">What it does today, and what it doesn&apos;t</h3>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {applications.map((a) => {
          const col = a.s === "demo" ? "bg-water text-white" : a.s === "next" ? "bg-flame text-ink" : "bg-sage text-ink";
          return <div key={a.t} className="reveal card p-6"><span className={"chip inline-block !py-0.5 text-xs " + col}>{statusLabel[a.s]}</span><h4 className="mt-3 font-display text-xl">{a.t}</h4><p className="mt-1 text-stone">{a.d}</p></div>;
        })}
      </div>
    </Sec>
  );
}
const tiles = [["Follow the journey", "/journey", "From a glacier to the sea: every milestone."], ["Engineering", "/engineering", "The vehicle, how it compares and how it works."], ["Field tests", "/field-tests", "Seven sites and one expedition."], ["Gallery", "/gallery", "Photos and videos, in albums."]];
export function KeepExploring() {
  return (
    <Sec className="bg-mist">
      <Head title="Keep exploring" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map(([t, h, d]) => (
          <Link key={h} href={h} className="reveal group card p-6 transition hover:-translate-y-1 hover:bg-ink hover:text-white"><h3 className="text-xl">{t}</h3><p className="mt-2 text-stone group-hover:text-white/80">{d}</p><p className="mt-5 font-bold text-hot group-hover:text-flame">Open →</p></Link>
        ))}
      </div>
    </Sec>
  );
}
export function OrgMarquee() {
  const row = orgs.map((o) => (
    <div key={o.n} className="flex shrink-0 items-center gap-4 rounded-full bg-paper py-3 pl-3 pr-7 shadow-soft">
      <img src={`/assets/logos/${o.logo}.png`} alt="" className="h-14 w-14 rounded-full object-contain" /><div><p className="font-display text-lg leading-tight">{o.n}</p><p className="text-sm text-stone">{o.d}</p></div>
    </div>
  ));
  return (
    <section id="supporters" className="scroll-mt-28 overflow-hidden bg-cream py-16">
      <div className="px-5"><Head kicker="Helping organizations" title="Built with a lot of help" intro="ANVESAK exists because these organizations gave us sensors, space, funding, boats and trust." /></div>
      <div className="marquee flex w-max gap-5 px-5">{row}{row}</div>
    </section>
  );
}

/* ---------- engineering ---------- */
export function SpecTable() {
  return (
    <Sec id="specs" className="bg-cream">
      <Head kicker="At a glance" title="Spec sheet" />
      <dl className="reveal card grid gap-x-12 p-6 md:grid-cols-2 md:p-8">
        {specs.map(([k, v]) => <div key={k} className="flex justify-between gap-6 border-b border-line py-3"><dt className="text-stone">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}
      </dl>
      <p className="mt-5 max-w-2xl text-sm text-stone">Built on a student budget: the SONAR was donated by Blue Robotics and the LiDAR loaned by a faculty member. Without them this would be a very different (and far more expensive) project.</p>
    </Sec>
  );
}
export function Subsystems() {
  return (
    <Sec id="design" className="bg-cream">
      <Head kicker="Design" title="Six subsystems" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {subsystems.map((s) => <article key={s.k} className="reveal card p-6"><p className="font-display text-5xl text-flame">{s.k}</p><h3 className="mt-1 text-xl">{s.t}</h3><p className="mt-2 text-stone">{s.d}</p></article>)}
      </div>
    </Sec>
  );
}
export function Architecture() {
  return (
    <Sec id="systems" className="bg-mist">
      <Head kicker="Systems" title="How the pieces talk" />
      <div className="mx-auto max-w-3xl">
        {layers.map((l, i) => (
          <div key={l.t}>
            <div className="reveal card p-5"><h3 className="text-lg">{l.t}</h3><ul className="mt-2 flex flex-wrap gap-2 text-sm">{l.items.map((x) => <li key={x} className="rounded-full bg-cream px-3 py-1">{x}</li>)}</ul></div>
            {i < layers.length - 1 && <div className="flow" aria-hidden />}
          </div>
        ))}
      </div>
      <figure className="reveal card mt-12 p-5"><img src={ph("wiring")} alt="Wiring diagram: battery, power module, Pixhawk, ESCs, thrusters, RC receiver, Ping sonar, telemetry and GPS" loading="lazy" className="mx-auto max-h-[520px] rounded-none" /><figcaption className="mt-2 text-center text-sm text-stone">The actual wiring diagram.</figcaption></figure>
    </Sec>
  );
}
export function Pipeline() {
  return (
    <Sec id="pipeline" className="bg-ink text-white">
      <Head kicker="Data" title="From a beep to a map" />
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
        {pipeline.map((p, i) => <li key={p} className="reveal rounded-3xl bg-white/10 p-4" style={{ transitionDelay: i * 80 + "ms" }}><span className="font-display text-flame">{i + 1}</span><p className="mt-1">{p}</p></li>)}
      </ol>
      <p className="mt-6 max-w-2xl text-white/70">Tools: Python, MATLAB and QGIS, with Mission Planner for configuration and waypoint planning.</p>
      <figure className="reveal mt-10"><img src={ph("simulink")} alt="MATLAB Simulink model" loading="lazy" className="max-h-[420px] bg-white p-3" /><figcaption className="mt-2 text-sm text-white/60">A MATLAB Simulink model we used to simulate the vessel dynamics.</figcaption></figure>
    </Sec>
  );
}

/* ---------- field tests ---------- */
export function ApfDays() {
  return (
    <Sec id="expedition" className="bg-cream">
      <Head kicker="May 2026" title="The APF expedition, day by day" />
      <div className="grid gap-4 md:grid-cols-5">
        {apfDays.map(([d, date, t]) => <div key={d} className="reveal card p-5"><p className="font-display text-xl">{d}</p><p className="text-sm font-bold text-hot">{date}</p><p className="mt-2 text-stone">{t}</p></div>)}
      </div>
    </Sec>
  );
}
export function Vault() {
  return (
    <Sec id="results" className="bg-sage">
      <Head kicker="Results" title="The data vault" intro="Calibration, bathymetric maps, 3D models and cross-sections from every site." />
      {EMBARGO && <p className="reveal mb-8 max-w-2xl rounded-2xl bg-cream p-4">Our results are going into two research papers. Maps and numbers will appear here once they are published. Until then, the vault stays locked.</p>}
      <div className="space-y-6">
        {vault.map((v) => (
          <article key={v.t} className="reveal card grid gap-6 p-6 lg:grid-cols-[1fr_1.6fr]">
            <div><h3 className="text-2xl">{v.t}</h3><p className="mt-2 text-stone">{v.note}</p><div className="mt-5 grid grid-cols-2 gap-3">{v.stats.map(([k, s]) => <Stat key={k} k={k} v={s} />)}</div></div>
            {v.imgs.length > 0 && <Gate label={v.t + ": maps and plots"} className="min-h-[260px]"><div className={"grid gap-3 " + (v.imgs.length > 1 ? "sm:grid-cols-2" : "")}>{v.imgs.map((n) => <img key={n} src={em(n)} alt={v.t + " result"} loading="lazy" className="w-full bg-cream object-contain" />)}</div></Gate>}
          </article>
        ))}
      </div>
    </Sec>
  );
}

/* ---------- team ---------- */
const Person = ({ n, r, img, big = false }: { n: string; r?: string; img: string; big?: boolean }) => (
  <div className={"reveal card flex items-center gap-4 p-4 " + (big ? "sm:p-6" : "")}>
    <img src={img} alt={n} className={"shrink-0 rounded-full border-4 border-paper object-cover shadow-soft " + (big ? "h-28 w-28" : "h-20 w-20")} />
    <div><p className={"font-display " + (big ? "text-2xl" : "text-lg leading-tight")}>{n}</p>{r && <p className="mt-1 text-sm text-stone">{r}</p>}</div>
  </div>
);
export function TeamPage() {
  const G = ({ id, title, children, cols = "sm:grid-cols-2" }: { id: string; title: string; children: React.ReactNode; cols?: string }) => (
    <Sec id={id} className="py-10"><h2 className="reveal mb-5 text-2xl font-semibold">{title}</h2><div className={"grid gap-5 " + cols}>{children}</div></Sec>
  );
  return (
    <div className="bg-cream">
      <G id="lead" title="Team lead" cols="grid-cols-1 lg:max-w-xl"><Person {...people.lead} big /></G>
      <G id="members" title="Team members" cols="sm:grid-cols-2 lg:grid-cols-3">{people.members.map((m) => <Person key={m.n} n={m.n} img={m.img} />)}</G>
      <G id="supervisors" title="Supervisors">{people.supervisors.map((m) => <Person key={m.n} {...m} />)}</G>
      <G id="advisors" title="Advisors and supporters">{people.advisors.map((m) => <Person key={m.n} {...m} />)}</G>
      <G id="orgs" title="With thanks to" cols="sm:grid-cols-2 lg:grid-cols-3">
        {orgs.map((o) => <div key={o.n} className="reveal card flex items-center gap-4 p-4"><img src={`/assets/logos/${o.logo}.png`} alt="" className="h-16 w-16 shrink-0 rounded-2xl object-contain" /><div><p className="font-display text-lg leading-tight">{o.n}</p><p className="text-sm text-stone">{o.d}</p></div></div>)}
      </G>
      <p className="px-5 pb-16 text-center text-stone">Department of Mechanical and Aerospace Engineering, Pulchowk Campus, Institute of Engineering, Tribhuvan University, Nepal.</p>
    </div>
  );
}

/* ---------- coverage ---------- */
export function CoverageGrid() {
  return (
    <div className="bg-cream">
      {coverageGroups.map(([k, title]) => {
        const items = coverage.filter((c) => c.c === k);
        return (
          <Sec key={k} id={k.toLowerCase()} className="py-10">
            <h2 className="reveal mb-5 text-2xl font-semibold">{title}</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((r) => (
                <article key={r.t} className="reveal card overflow-hidden">
                  {r.img ? <img src={ph(r.img)} alt="" loading="lazy" className="h-44 w-full rounded-none object-cover" /> : <div className="flex h-24 items-center justify-center bg-sage text-3xl">◆</div>}
                  <div className="p-5"><h3 className="text-xl">{r.t}</h3><p className="mt-1 text-stone">{r.d}</p>
                    {r.href ? <a href={r.href} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-4 !py-1.5 text-sm">Open →</a> : <p className="mt-4 text-sm italic text-stone/70">Link coming soon</p>}</div>
                </article>
              ))}
            </div>
          </Sec>
        );
      })}
    </div>
  );
}

/* ---------- what's next ---------- */
export function Future() {
  return (
    <Sec id="road" className="bg-ink text-white">
      <Head kicker="Road ahead" title="The exploration doesn't end here." />
      <ul className="grid gap-4 sm:grid-cols-2">{future.map((f, i) => <li key={f} className="reveal flex gap-4 rounded-3xl bg-white/10 p-5"><span className="font-display text-2xl text-flame">0{i + 1}</span>{f}</li>)}</ul>
      <p className="mt-16 max-w-4xl font-display text-3xl leading-tight sm:text-4xl">Every river holds a story beneath its surface. We are building the tools to explore it.</p>
    </Sec>
  );
}
export function Lessons() {
  return (
    <Sec id="lessons" className="bg-cream">
      <Head kicker="Learning" title="Lessons from the water" intro="A project is only credible if it admits what didn't work. Here is what the field taught us, and what we'd do about it." />
      <div className="grid gap-5 md:grid-cols-2">
        {lessons.map(([t, a, b]) => <div key={t} className="reveal card p-6"><h3 className="text-xl">{t}</h3><p className="mt-2 text-stone"><b className="text-hot">Found:</b> {a}</p><p className="mt-1 text-stone"><b className="text-water">Next:</b> {b}</p></div>)}
      </div>
    </Sec>
  );
}
export function Contact() {
  return (
    <Sec id="contact" className="bg-sage">
      <Head kicker="Contact us" title="Got a river, a lake or an idea?" intro="We'd love to hear from researchers, rescue teams, hydropower engineers and anyone curious about mapping underwater Nepal." />
      <div className="grid gap-5 md:grid-cols-3">
        <a href={"mailto:" + site.email} className="reveal card p-6 transition hover:-translate-y-1"><p className="text-sm font-bold uppercase tracking-widest text-hot">Email</p><p className="mt-2 font-display text-xl">{site.email}</p></a>
        <a href={site.portfolio} target="_blank" rel="noopener noreferrer" className="reveal card p-6 transition hover:-translate-y-1"><p className="text-sm font-bold uppercase tracking-widest text-hot">Team lead</p><p className="mt-2 font-display text-xl">Siddhant Yadav&apos;s portfolio</p></a>
        <div className="reveal card p-6"><p className="text-sm font-bold uppercase tracking-widest text-hot">Find us</p><p className="mt-2">Department of Mechanical and Aerospace Engineering, Pulchowk Campus, Lalitpur, Nepal</p></div>
      </div>
    </Sec>
  );
}

export function Footer() {
  const l = [["Home", "/"], ["Journey", "/journey"], ["Engineering", "/engineering"], ["Field tests", "/field-tests"], ["Gallery", "/gallery"], ["Team", "/team"], ["Coverage", "/coverage"], ["What's next", "/whats-next"]];
  return (
    <footer className="mt-10 rounded-t-[2.5rem] bg-ink px-5 py-14 text-sm text-white">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div><Logo /><p className="mt-3 text-white/70">A USV System for Bathymetry and Terrain Mapping.</p><p className="mt-1 text-white/70">Built at Pulchowk Campus, Institute of Engineering, Tribhuvan University, Nepal.</p></div>
        <div className="grid grid-cols-2 gap-1">{l.map(([t, h]) => <Link key={h} href={h} className="hover:underline">{t}</Link>)}</div>
        <div className="grid content-start gap-1"><a href={site.blueRobotics} target="_blank" rel="noopener noreferrer" className="hover:underline">Blue Robotics</a>
          <a href={site.portfolio} target="_blank" rel="noopener noreferrer" className="hover:underline">Siddhant Yadav&apos;s portfolio</a><a href={"mailto:" + site.email} className="hover:underline">{site.email}</a></div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-3 text-white/60"><p>© {new Date().getFullYear()} ANVESAK Project Team</p><CursorToggle /></div>
    </footer>
  );
}

import { story } from "@/data/site";
export function StoryCards() {
  return (
    <Sec id="story" className="bg-sage">
      <Head kicker="The story" title="The night it began" intro="In my own words, a little longer." />
      <div className="grid gap-5 md:grid-cols-2">
        {story.map((c, i) => (
          <article key={c.t} className={"reveal rounded-3xl p-7 shadow-soft " + (c.hot ? "bg-flame text-ink" : "bg-paper")}>
            <p className={"font-display text-5xl " + (c.hot ? "text-ink/40" : "text-flame")}>0{i + 1}</p><h3 className="mt-1 text-2xl">{c.t}</h3>
            <p className={"mt-3 text-lg leading-relaxed " + (c.hot ? "text-ink" : "text-ink/80")}>{c.d}</p>
          </article>
        ))}
      </div>
    </Sec>
  );
}
