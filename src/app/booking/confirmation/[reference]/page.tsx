import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import PayButton from "@/components/PayButton";
import { db } from "@/lib/db";
import { dateTime, inr } from "@/lib/format";
import { tripLabels } from "@/lib/validation";
import { whatsappLink } from "@/lib/whatsapp";
import { advancePercent, razorpayConfigured } from "@/lib/razorpay";
import { formatPhone, site } from "@/config/site";

export const metadata: Metadata = { title: "Booking confirmation", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Confirmation({ params }: { params: { reference: string } }) {
  const b = await db.booking.findUnique({
    where: { reference: params.reference.toUpperCase() },
    include: { car: true, customer: true, payments: { orderBy: { createdAt: "desc" } } },
  });
  if (!b) notFound();

  const paid = b.payments.find((p) => p.status === "PAID");
  const last = b.payments[0];
  const percent = advancePercent();
  const payNow = b.estimate ? Math.round((b.estimate * percent) / 100) : 0;
  const maskedPhone = `XXXXXX${b.customer.phone.slice(-4)}`;
  const wa = whatsappLink({
    reference: b.reference, tripType: b.tripType, pickup: b.pickup, drop: b.drop, pickupAt: dateTime(b.pickupAt),
    returnAt: b.returnAt ? dateTime(b.returnAt) : null, car: b.car.name, passengers: b.passengers, name: b.customer.name,
    estimate: b.estimate ? inr(b.estimate) : null, notes: b.notes,
  });

  const rows: [string, string][] = [
    ["Booking reference", b.reference], ["Trip", tripLabels[b.tripType]], ["Pickup", b.pickup], ...(b.drop ? ([["Drop", b.drop]] as [string, string][]) : []),
    ["Pickup time", dateTime(b.pickupAt)], ...(b.returnAt ? ([["Return", dateTime(b.returnAt)]] as [string, string][]) : []),
    ["Vehicle", b.car.name], ["Passengers", String(b.passengers)], ["Name", b.customer.name], ["Mobile", maskedPhone],
    ["Estimated fare", b.estimate ? inr(b.estimate) : "To be confirmed by our team"],
  ];

  return (
    <>
      <PageHead title="Booking received" intro="Keep your booking reference. We will confirm the details with you." />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap" style={{ maxWidth: 860, display: "grid", gap: "1.5rem" }}>
        <div className="panel">
          <p>Status: <span className={`status ${b.status}`}>{b.status}</span></p>
          <dl className="summary">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="row">
            {wa ? <a className="btn btn-wa" href={wa} target="_blank" rel="noopener noreferrer">Send these details on WhatsApp</a>
                : <p className="hint">WhatsApp is not set up yet. Call {formatPhone(site.phones[0])} with your reference.</p>}
            <Link className="btn btn-outline" href="/">Back to home</Link>
          </div>
        </div>

        <div className="panel">
          <h2>Payment</h2>
          {paid ? (
            <div className="alert ok">Payment of {inr(paid.amount / 100)} received and verified.</div>
          ) : b.status === "CANCELLED" ? (
            <p>This booking is cancelled.</p>
          ) : b.estimate && razorpayConfigured() ? (
            <>
              {last?.status === "FAILED" && <div className="alert error" role="alert">Your last payment attempt failed. Nothing was marked paid. You can retry.</div>}
              <dl className="summary">
                <div><dt>Confirmed fare</dt><dd>{inr(b.estimate)}</dd></div>
                <div><dt>Payable now ({percent}%)</dt><dd>{inr(payNow)}</dd></div>
              </dl>
              <p className="hint">Taxes, fees and other charges, if any, are as quoted by our team. Read the <Link href="/cancellation-refund-policy">cancellation and refund policy</Link> before paying. Payments are processed by Razorpay; we never see or store your card details.</p>
              <PayButton reference={b.reference} label={`Pay ${inr(payNow)}`} retry={last?.status === "FAILED"} />
            </>
          ) : b.estimate ? (
            <p>Online payment is not available yet. Our team will share payment details.</p>
          ) : (
            <p>Your fare is not confirmed yet. Our team will contact you with the fare, and payment can follow.</p>
          )}
        </div>
      </div></section>
    </>
  );
}
