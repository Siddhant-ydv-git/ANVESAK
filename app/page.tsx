import { Hero, SubNav } from "@/components/Interactive";
import { WaterReveal } from "@/components/WaterReveal";
import { LeadMessage, Problems, KeepExploring, OrgMarquee } from "@/components/Sections";
const items: [string, string][] = [["welcome", "Welcome"], ["mission", "The mission"], ["supporters", "Supporters"]];
export default function Page() {
  return (<><Hero /><SubNav items={items} /><LeadMessage /><Problems /><KeepExploring /><OrgMarquee /><WaterReveal /></>);
}
