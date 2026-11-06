import type { Metadata, Viewport } from "next";
import { Bitter, Hind } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { site } from "@/config/site";

const bitter = Bitter({ subsets: ["latin"], variable: "--font-bitter", display: "swap" });
const hind = Hind({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-hind", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_IN" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#1f3d36" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${bitter.variable} ${hind.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <JsonLd
          data={{
            "@context": "https://schema.org", "@type": "TaxiService", name: site.name, url: site.url,
            telephone: site.phones[0], email: site.email, description: site.description,
            address: { "@type": "PostalAddress", addressLocality: site.locality, addressRegion: site.region, addressCountry: site.country },
            areaServed: site.region,
          }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
