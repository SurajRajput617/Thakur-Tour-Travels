import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Taxi services", description: "Local, outstation, one-way, round-trip and airport taxi services in Himachal Pradesh.", alternates: { canonical: "/services" } };

export default function Services() {
  return (
    <>
      <PageHead title="Taxi services" intro="Pick the kind of trip you need." />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap"><div className="grid">
        {services.map((s) => (
          <article className="card" key={s.slug}><div className="card-body"><h2 style={{ fontSize: "1.25rem" }}>{s.title}</h2><p className="muted">{s.short}</p>
            <div className="actions"><Link className="btn btn-outline" href={`/${s.slug}`}>Learn more</Link></div></div></article>
        ))}
      </div></div></section>
    </>
  );
}
