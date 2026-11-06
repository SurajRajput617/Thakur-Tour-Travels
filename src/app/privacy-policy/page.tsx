import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Privacy policy", description: `How ${site.name} handles your personal information.`, alternates: { canonical: "/privacy-policy" } };

export default function Privacy() {
  return (
    <>
      <PageHead title="Privacy policy" intro="Draft template. Have it reviewed and edited by the owner or a legal adviser before launch." />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        <h2>What we collect</h2>
        <p>When you book we collect your name, mobile number, email address, trip details and any instructions you add.</p>
        <h2>How we use it</h2>
        <p>We use these details to confirm and operate your trip, contact you about it, and handle payments and support.</p>
        <h2>Payments</h2>
        <p>Online payments are processed by Razorpay. We do not see or store your card, UPI or bank details. We store the payment status and reference.</p>
        <h2>Sharing</h2>
        <p>We share details only with the driver assigned to your trip and with service providers needed to run the booking, such as the payment gateway. We do not sell personal information.</p>
        <h2>Retention and your choices</h2>
        <p>[Owner: state how long booking records are kept.] To ask for correction or deletion, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div></section>
    </>
  );
}
