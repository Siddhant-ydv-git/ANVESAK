import { River } from "@/components/River";
import { PageHero } from "@/components/Sections";
export const metadata = { title: "The journey" };
export default function Page() {
  return (<><PageHero kicker="From a glacier to the sea" title="The journey" intro="Every project starts as a trickle on a mountain. Scroll to float downstream, and tap a pin to open that milestone." />
    <div className="bg-paper px-3 py-10"><River /></div></>);
}
