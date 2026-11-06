import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { fleetSeed } from "@/data/fleet";
import { routesSeed } from "@/data/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/fleet", "/services", "/routes", "/booking", "/contact", "/faqs",
    "/privacy-policy", "/terms-and-conditions", "/cancellation-refund-policy",
    ...services.map((s) => `/${s.slug}`),
    ...fleetSeed.map((c) => `/fleet/${c.slug}`),
    ...routesSeed.map((r) => `/routes/${r.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
