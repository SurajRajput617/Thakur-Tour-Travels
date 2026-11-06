import Link from "next/link";
import { formatPhone, site } from "@/config/site";
import { generalWhatsappLink } from "@/lib/whatsapp";
import { services } from "@/data/services";

export default function Footer() {
  const wa = generalWhatsappLink();
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <h3>{site.name}</h3>
            <p>{site.tagline}. {site.locality}, {site.region}.</p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>{services.map((s) => <li key={s.slug}><Link href={`/${s.slug}`}>{s.title}</Link></li>)}</ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/fleet">Our fleet</Link></li>
              <li><Link href="/routes">Popular routes</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3>Policies</h3>
            <ul>
              <li><Link href="/privacy-policy">Privacy policy</Link></li>
              <li><Link href="/terms-and-conditions">Terms and conditions</Link></li>
              <li><Link href="/cancellation-refund-policy">Cancellation and refunds</Link></li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              {site.phones.map((p) => <li key={p}><a href={`tel:${p}`}>{formatPhone(p)}</a></li>)}
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              {wa && <li><a href={wa} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>}
            </ul>
          </div>
        </div>
        <div className="wrap"><small>© {new Date().getFullYear()} {site.name}. All rights reserved.</small></div>
      </footer>
      <div className="sticky-cta">
        <a className="btn btn-dark" href={`tel:${site.phones[0]}`}>Call</a>
        {wa && <a className="btn btn-wa" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
        <Link className="btn btn-primary" href="/booking">Book</Link>
      </div>
    </>
  );
}
