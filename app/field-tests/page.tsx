import { FieldMap, SubNav } from "@/components/Interactive";
import { PageHero, ApfDays, Vault } from "@/components/Sections";
export const metadata = { title: "Field tests" };
const items: [string, string][] = [["map", "Map"], ["expedition", "APF expedition"], ["results", "Results"]];
export default function Page() {
  return (<>
    <PageHero kicker="Built in the lab. Tested in the water." title="Field tests" intro="Seven sites, three reservoirs and lakes, three big rivers, and one very busy May." img="kulekhani-usv" />
    <SubNav items={items} />
    <div id="map" className="scroll-mt-28"><FieldMap /></div><ApfDays /><Vault />
  </>);
}
