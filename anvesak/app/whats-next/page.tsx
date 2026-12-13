import { SubNav } from "@/components/Interactive";
import { PageHero, Future, Lessons, Contact } from "@/components/Sections";
export const metadata = { title: "What's next" };
const items: [string, string][] = [["road", "Road ahead"], ["lessons", "Lessons"], ["contact", "Contact us"]];
export default function Page() {
  return (<><PageHero kicker="After the first voyage" title="What's next?" intro="Where ANVESAK goes from here, what the water taught us, and how to reach us." img="pond-test-1" /><SubNav items={items} /><Future /><Lessons /><Contact /></>);
}
