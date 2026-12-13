import { SubNav } from "@/components/Interactive";
import { PageHero, CoverageGrid } from "@/components/Sections";
export const metadata = { title: "Coverage" };
const items: [string, string][] = [["media", "Media"], ["conference", "Conferences"], ["poster", "Posters"], ["report", "Reports"], ["papers", "Papers"], ["code", "Code and data"]];
export default function Page() {
  return (<><PageHero kicker="In the news and on stage" title="Coverage" intro="Media coverage, conference talks, posters, reports and papers. Links appear here as they go public." img="nast-poster" /><SubNav items={items} /><CoverageGrid /></>);
}
