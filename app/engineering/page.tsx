import { Anatomy, WaveCompare, Froude, SubNav } from "@/components/Interactive";
import { PageHero, Subsystems, Architecture, Pipeline, SpecTable } from "@/components/Sections";
export const metadata = { title: "Engineering" };
const items: [string, string][] = [["vehicle", "The vehicle"], ["compare", "Compare boats"], ["design", "Design"], ["systems", "Systems"], ["pipeline", "Data pipeline"], ["specs", "Specs"]];
export default function Page() {
  return (<>
    <PageHero kicker="Vehicle and engineering" title="Engineering" intro="The boat, how it compares to the ones that inspired it, and how everything inside it works." img="narayani-raft" />
    <SubNav items={items} />
    <div id="vehicle" className="scroll-mt-28"><Anatomy /></div>
    <div id="compare" className="scroll-mt-28"><WaveCompare /><Froude /></div>
    <Subsystems /><Architecture /><Pipeline /><SpecTable />
  </>);
}
