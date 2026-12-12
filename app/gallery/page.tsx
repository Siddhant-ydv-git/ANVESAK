import { Gallery } from "@/components/Interactive";
import { PageHero } from "@/components/Sections";
export const metadata = { title: "Gallery" };
export default function Page() {
  return (<><PageHero kicker="Photos and videos" title="Gallery" intro="Prototypes, calibration, reservoirs, rivers and a lot of people holding cables." /><Gallery /></>);
}
