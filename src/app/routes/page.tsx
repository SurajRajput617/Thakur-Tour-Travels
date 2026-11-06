import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { getRoutes } from "@/lib/cars";
import { inr } from "@/lib/format";

export const metadata: Metadata = { title: "Popular routes", description: "Popular taxi routes from Shahtalai to Shimla, Manali, Leh, Rohtang Pass, Kaza and Chandigarh Airport.", alternates: { canonical: "/routes" } };
export const revalidate = 300;

export default async function Routes() {
  const routes = await getRoutes();
  return (
    <>
      <PageHead title="Popular routes and destinations" intro="Fares appear only when verified. Otherwise we confirm the fare with you." />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap"><div className="grid">
        {routes.map((r) => {
          const f = Object.values(r.fares ?? {});
          return (
            <article className="card" key={r.slug}><div className="card-body">
              <h2 style={{ fontSize: "1.25rem" }}>{r.fromCity} to {r.toCity}</h2><p className="muted">{r.blurb}</p>
              <p className="price">{f.length ? `From ${inr(Math.min(...f))}` : "Fare on request"}</p>
              <div className="row actions"><Link className="btn btn-outline" href={`/routes/${r.slug}`}>Details</Link><Link className="btn btn-primary" href={`/booking?route=${r.slug}&type=ONE_WAY`}>Book</Link></div>
            </div></article>
          );
        })}
      </div></div></section>
    </>
  );
}
