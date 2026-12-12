import { Hero, SubNav } from "@/components/Interactive";
import { LeadMessage, StoryCards, Problems, KeepExploring, OrgMarquee } from "@/components/Sections";
const items: [string, string][] = [["welcome", "Welcome"], ["story", "The story"], ["mission", "The mission"], ["supporters", "Supporters"]];
export default function Page() {
  return (<><Hero /><SubNav items={items} /><LeadMessage /><StoryCards /><Problems /><KeepExploring /><OrgMarquee /></>);
}
