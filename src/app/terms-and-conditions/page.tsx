import type { Metadata } from "next";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Terms and conditions", description: "Terms for booking and travelling with Thakur Tour & Travels.", alternates: { canonical: "/terms-and-conditions" } };

export default function Terms() {
  return (
    <>
      <PageHead title="Terms and conditions" intro="Draft template. The owner must fill the bracketed items and have it reviewed before launch." />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        <h2>Bookings</h2>
        <p>A booking request is confirmed when our team confirms it with you. Vehicle availability is subject to confirmation for your dates.</p>
        <h2>Fares</h2>
        <p>The fare is the amount confirmed by our team. [Owner: state whether toll, parking, state-entry, night charges and waiting charges are included or extra.]</p>
        <h2>Passengers and luggage</h2>
        <p>The number of passengers must not exceed the seating capacity of the booked vehicle. Luggage is subject to space available.</p>
        <h2>Conduct</h2>
        <p>No smoking and no eating in the vehicle. Damage caused by passengers may be charged.</p>
        <h2>Route and weather</h2>
        <p>Mountain routes can close or change because of weather or road conditions. We may adjust timing or route for safety.</p>
        <h2>Liability</h2>
        <p>[Owner: add liability terms reviewed by a legal adviser.]</p>
      </div></section>
    </>
  );
}
