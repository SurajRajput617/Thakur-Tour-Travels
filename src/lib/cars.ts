import { db } from "./db";
import { fleetSeed } from "@/data/fleet";
import { routesSeed } from "@/data/routes";

export type CarView = {
  slug: string; name: string; category: string; seats: number; luggage: string; hasAC: boolean;
  description: string; imageUrl: string; imageAlt: string; baseFare: number | null; available: boolean;
};

const fromSeed = (): CarView[] => fleetSeed.map((c) => ({ ...c, available: true }));

/** Reads the database; falls back to static data so public pages still render before DB setup. */
export async function getCars(): Promise<CarView[]> {
  try {
    const rows = await db.car.findMany({ orderBy: { sortOrder: "asc" } });
    if (rows.length) return rows.map(({ id, sortOrder, ...c }) => c);
  } catch (e) {
    console.error("getCars: database unavailable, using static fleet data", e);
  }
  return fromSeed();
}

export async function getCar(slug: string) {
  return (await getCars()).find((c) => c.slug === slug) ?? null;
}

export type RouteView = { slug: string; fromCity: string; toCity: string; blurb: string; fares: Record<string, number> | null };

export async function getRoutes(): Promise<RouteView[]> {
  try {
    const rows = await db.route.findMany({ where: { active: true }, orderBy: { toCity: "asc" } });
    if (rows.length)
      return rows.map((r) => ({ slug: r.slug, fromCity: r.fromCity, toCity: r.toCity, blurb: r.blurb, fares: (r.fares as Record<string, number> | null) ?? null }));
  } catch (e) {
    console.error("getRoutes: database unavailable, using static routes", e);
  }
  return routesSeed.map((r) => ({ ...r, fares: null }));
}
