import Link from "next/link";
import type { Metadata } from "next";
import QuickBook from "@/components/QuickBook";
import CarCard from "@/components/CarCard";
import Faq from "@/components/Faq";
import { getCars, getRoutes } from "@/lib/cars";
import { services } from "@/data/services";
import { faqs, reviews } from "@/data/faqs";
import { formatPhone, site } from "@/config/site";
import { generalWhatsappLink } from "@/lib/whatsapp";
import { inr } from "@/lib/format";

export const metadata: Metadata = {
  title: `${site.name} | Cab service in Himachal Pradesh`,
  description: "Book local, outstation, one-way, round-trip and airport taxis in Himachal Pradesh. Online booking with WhatsApp confirmation.",
  alternates: { canonical: "/" },
};
export const revalidate = 300;

const why = [
  ["Book your way", "Use the online form, WhatsApp or a phone call."],
  ["Reference for every trip", "Each booking gets a unique reference you can quote to us."],
  ["Fare before you pay", "Verified fares are shown up front. Otherwise we confirm the fare before the trip."],
  ["Vehicles for the road", "Hatchback, MPV or SUV, chosen to suit the route and group size."],
  ["Hill-route destinations", "Shimla, Manali, Leh, Rohtang Pass, Kaza and Chandigarh Airport."],
  ["Reach us directly", "Two phone numbers and email listed on every page."],
];

export default async function Home() {
  const [cars, routes] = await Promise.all([getCars(), getRoutes()]);
  const wa = generalWhatsappLink();
  return (
    <>
  <section className="hero">
  <div className="wrap hero-grid">
    <div>
      <p
        style={{
          display: "inline-block",
          marginBottom: "0.6rem",
          padding: "0.25rem 0.7rem",
          borderRadius: "999px",
          backgroundColor: "rgba(255, 255, 255, 0.14)",
          color: "#fff",
          fontSize: "0.85rem",
          fontWeight: 500,
        }}
      >
        Admin: Rishu • Contact for bookings
      </p>
      <h1>Cab service in Himachal Pradesh</h1>
      <p className="lead">Local, outstation, one-way, round-trip and airport rides from {site.locality}. Book online in a few minutes.</p>
      <div className="row">
        <Link className="btn btn-primary" href="/booking">Book a cab</Link>
        <a className="btn btn-outline" style={{ color: "#fff", borderColor: "#fff" }} href={`tel:${site.phones[0]}`}>Call {formatPhone(site.phones[0])}</a>
        <a className="btn btn-outline" style={{ color: "#fff", borderColor: "#fff" }} href="tel:+918628825980">Call +91 86288 25980</a>
      </div>
    </div>
    <QuickBook />
  </div>
</section>

      <section className="section">
        <div className="wrap">
          <h2>Taxi services</h2>
          <div className="grid">
            {services.map((s) => (
              <article className="card" key={s.slug}><div className="card-body">
                <h3>{s.title}</h3><p className="muted">{s.short}</p>
                <div className="actions"><Link className="btn btn-outline" href={`/${s.slug}`}>Learn more</Link></div>
              </div></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2>Why choose us</h2>
          <div className="grid">
            {why.map(([t, d]) => <div key={t}><h3>{t}</h3><p className="muted">{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Our fleet</h2>
          <div className="grid">{cars.map((c) => <CarCard key={c.slug} car={c} />)}</div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2>Popular routes</h2>
          <div className="grid">
            {routes.map((r) => {
              const fares = Object.values(r.fares ?? {});
              return (
                <article className="card" key={r.slug}><div className="card-body">
                  <h3>{r.fromCity} to {r.toCity}</h3>
                  <p className="muted">{r.blurb}</p>
                  <p className="price">{fares.length ? `From ${inr(Math.min(...fares))}` : "Fare on request"}</p>
                  <div className="actions"><Link className="btn btn-outline" href={`/routes/${r.slug}`}>View route</Link></div>
                </div></article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>How booking works</h2>
          <ol className="steps">
            <li><h3>Enter trip details</h3><p className="muted">Pickup, drop, date, vehicle and passengers.</p></li>
            <li><h3>Review the summary</h3><p className="muted">Check everything before you confirm.</p></li>
            <li><h3>Get your reference</h3><p className="muted">Share it on WhatsApp or pay online when a fare is confirmed.</p></li>
            <li><h3>Travel</h3><p className="muted">We confirm pickup details with you.</p></li>
          </ol>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="section alt">
          <div className="wrap">
            <h2>Customer reviews</h2>
            <div className="grid">{reviews.map((r) => <figure key={r.name} className="panel" style={{ margin: 0 }}><blockquote style={{ margin: 0 }}>{r.text}</blockquote><figcaption><strong>{r.name}</strong></figcaption></figure>)}</div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <h2>Frequently asked questions</h2>
          <Faq items={faqs.slice(0, 4)} />
          <p><Link href="/faqs">See all FAQs</Link></p>
        </div>
      </section>

      <section className="section cta">
        <div className="wrap">
          <h2>Ready to travel?</h2>
          <p>Book online, call us or message us on WhatsApp.</p>
          <div className="row">
            <Link className="btn btn-primary" href="/booking">Book a cab</Link>
            {wa && <a className="btn btn-wa" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp us</a>}
            <a className="btn btn-outline" style={{ color: "#fff", borderColor: "#fff" }} href={`tel:${site.phones[0]}`}>Call now</a>
          </div>
        </div>
      </section>
    </>
  );
}
