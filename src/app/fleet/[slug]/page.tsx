import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CarImage from "@/components/CarImage";
import JsonLd from "@/components/JsonLd";
import { getCar } from "@/lib/cars";
import { fleetSeed } from "@/data/fleet";
import { inr } from "@/lib/format";
import { site } from "@/config/site";

export const revalidate = 300;
export const dynamicParams = true;
export function generateStaticParams() { return fleetSeed.map((c) => ({ slug: c.slug })); }

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const car = await getCar(params.slug);
  if (!car) return {};
  return { title: `${car.name} taxi`, description: `${car.name} (${car.category}) for hire in Himachal Pradesh. Seats ${car.seats}, ${car.hasAC ? "AC" : "non-AC"}.`, alternates: { canonical: `/fleet/${car.slug}` } };
}

export default async function CarDetails({ params }: { params: { slug: string } }) {
  const car = await getCar(params.slug);
  if (!car) notFound();
  return (
    <section className="section">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: `${car.name} taxi`, provider: { "@type": "TaxiService", name: site.name }, areaServed: site.region }} />
      <div className="wrap" style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))" }}>
        <div className="card"><CarImage src={car.imageUrl} alt={car.imageAlt} priority /></div>
        <div>
          <span className="tag">{car.category}</span>
          <h1>{car.name}</h1>
          <p>{car.description}</p>
          <ul className="checks">
            <li>{car.seats} passengers</li>
            <li>Luggage: {car.luggage}</li>
            <li>{car.hasAC ? "Air conditioned" : "Non-AC"}</li>
          </ul>
          <p className="price">{car.baseFare ? `Starting fare ${inr(car.baseFare)}` : "Fare confirmed on request"}</p>
          <div className="row">
            {car.available ? <Link className="btn btn-primary" href={`/booking?car=${car.slug}`}>Book now</Link> : <p className="err">Currently unavailable</p>}
            <Link className="btn btn-outline" href="/fleet">All vehicles</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
