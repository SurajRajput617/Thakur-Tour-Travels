import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import JsonLd from "@/components/JsonLd";
import { services } from "@/data/services";
import { site } from "@/config/site";

export const dynamicParams = false;
export function generateStaticParams() { return services.map((s) => ({ service: s.slug })); }

export function generateMetadata({ params }: { params: { service: string } }): Metadata {
  const s = services.find((x) => x.slug === params.service);
  return s ? { title: s.title, description: s.meta, alternates: { canonical: `/${s.slug}` } } : {};
}

export default function ServicePage({ params }: { params: { service: string } }) {
  const s = services.find((x) => x.slug === params.service);
  if (!s) notFound();
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.meta, areaServed: site.region, provider: { "@type": "TaxiService", name: site.name } }} />
      <PageHead title={s.title} intro={s.short} />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <ul className="checks">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <div className="row"><Link className="btn btn-primary" href={`/booking?type=${s.tripType}`}>Book {s.title.toLowerCase()}</Link><Link className="btn btn-outline" href="/fleet">See vehicles</Link></div>
      </div></section>
    </>
  );
}
