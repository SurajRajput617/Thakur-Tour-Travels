import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Cancellation and refund policy", description: "How cancellations and refunds work for Thakur Tour & Travels bookings.", alternates: { canonical: "/cancellation-refund-policy" } };

export default function Cancellation() {
  return (
    <>
      <PageHead title="Cancellation and refund policy" intro="Draft template. The owner must set the actual rules below. Online payment should stay off until this is filled in." />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        <h2>Cancelling</h2>
        <p>To cancel, contact us with your booking reference at <a href={`mailto:${site.email}`}>{site.email}</a> or by phone.</p>
        <h2>Refund rules</h2>
        <ul className="checks">
          <li>[Owner: refund percentage if cancelled more than __ hours before pickup]</li>
          <li>[Owner: refund percentage if cancelled between __ and __ hours before pickup]</li>
          <li>[Owner: refund percentage if cancelled less than __ hours before pickup or on no-show]</li>
        </ul>
        <h2>How refunds are paid</h2>
        <p>Approved refunds go back to the original payment method. [Owner: state the usual processing time.]</p>
      </div></section>
    </>
  );
}
