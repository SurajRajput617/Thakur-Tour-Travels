import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = { title: "FAQs", description: "Answers about booking, fares, payment and cancellations.", alternates: { canonical: "/faqs" } };

export default function Faqs() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHead title="Frequently asked questions" />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap" style={{ maxWidth: 800 }}><Faq items={faqs} /></div></section>
    </>
  );
}
