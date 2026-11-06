import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { formatPhone, site } from "@/config/site";
import { generalWhatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Contact us", description: `Call, email or WhatsApp ${site.name}.`, alternates: { canonical: "/contact" } };

export default function Contact() {
  const wa = generalWhatsappLink();
  return (
    <>
      <PageHead title="Contact us" intro="Reach us any way that suits you." />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap" style={{ maxWidth: 760 }}><div className="panel">
        <dl className="summary">
          <div><dt>Phone</dt><dd>{site.phones.map((p) => <a key={p} href={`tel:${p}`} style={{ display: "block" }}>{formatPhone(p)}</a>)}</dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt>Location</dt><dd>{site.locality}, {site.region}</dd></div>
        </dl>
        <div className="row">
          {wa ? <a className="btn btn-wa" href={wa} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a> : <p className="hint">WhatsApp number not configured yet.</p>}
          {site.mapUrl && <a className="btn btn-outline" href={site.mapUrl} target="_blank" rel="noopener noreferrer">Open map</a>}
        </div>
      </div></div></section>
    </>
  );
}
