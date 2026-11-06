import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import { getRoutes, getCars } from "@/lib/cars";
import { routesSeed } from "@/data/routes";
import { inr } from "@/lib/format";

export const revalidate = 300;
export function generateStaticParams() { return routesSeed.map((r) => ({ slug: r.slug })); }

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const r = (await getRoutes()).find((x) => x.slug === params.slug);
  return r ? { title: `${r.fromCity} to ${r.toCity} taxi`, description: `Book a taxi from ${r.fromCity} to ${r.toCity}. ${r.blurb}`, alternates: { canonical: `/routes/${r.slug}` } } : {};
}

export default async function RoutePage({ params }: { params: { slug: string } }) {
  const [routes, cars] = await Promise.all([getRoutes(), getCars()]);
  const r = routes.find((x) => x.slug === params.slug);
  if (!r) notFound();
  return (
    <>
      <PageHead title={`${r.fromCity} to ${r.toCity} taxi`} intro={r.blurb} />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        <h2>Vehicles and fares</h2>
        <div className="table-wrap"><table>
          <thead><tr><th>Vehicle</th><th>Seats</th><th>One-way fare</th></tr></thead>
          <tbody>{cars.map((c) => <tr key={c.slug}><td>{c.name}</td><td>{c.seats}</td><td>{r.fares?.[c.slug] ? inr(r.fares[c.slug]) : "Confirmed on request"}</td></tr>)}</tbody>
        </table></div>
        <p className="hint">Toll, parking and other charges: confirm with our team when your fare is quoted.</p>
        <p><Link className="btn btn-primary" href={`/booking?route=${r.slug}&type=ONE_WAY`}>Book this route</Link></p>
      </div></section>
    </>
  );
}
