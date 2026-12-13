import type { Metadata } from "next";
import "@fontsource/fredoka/400.css";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "./globals.css";
import { site } from "@/data/site";
import { Nav, RevealInit, DepthGauge } from "@/components/Interactive";
import { Footer } from "@/components/Sections";
import { KayakCursor } from "@/components/KayakCursor";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "ANVESAK: A USV System for Bathymetry and Terrain Mapping", template: "%s · ANVESAK" },
  description: site.description,
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "180x180" },
      { url: "/assets/anvesak-usv.png", type: "image/png", sizes: "700x500" },
    ],
  },
  openGraph: { title: "ANVESAK", description: site.description, type: "website", siteName: "ANVESAK" },
  twitter: { card: "summary_large_image", title: "ANVESAK", description: site.description },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><KayakCursor /><Nav /><DepthGauge /><RevealInit /><main className="pt-14">{children}</main><Footer /></body>
    </html>
  );
}
