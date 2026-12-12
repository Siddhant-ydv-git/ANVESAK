import { SubNav } from "@/components/Interactive";
import { PageHero, TeamPage } from "@/components/Sections";
export const metadata = { title: "Team" };
const items: [string, string][] = [["lead", "Team lead"], ["members", "Team members"], ["supervisors", "Supervisors"], ["advisors", "Advisors"], ["orgs", "Supporters"]];
export default function Page() {
  return (<><PageHero kicker="Four minds. One mission." title="Team and supporters" intro="Four mechanical engineering students, their supervisors and advisors, and the organizations that helped us get on the water." img="team-ku" /><SubNav items={items} /><TeamPage /></>);
}
