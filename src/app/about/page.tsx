import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "About us", description: `About ${site.name}, a cab service in ${site.region}.`, alternates: { canonical: "/about" } };

export default function About() {
  return (
    <>
      <PageHead title={`About ${site.name}`} intro={`A cab service based in ${site.locality}, ${site.region}.`} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p>We provide local and outstation travel, tour transfers and airport pickups across Himachal Pradesh, including trips to nearby cities such as Delhi and Chandigarh.</p>
          <p>Our fleet includes the Maruti Ertiga, Mahindra Bolero and Maruti Alto, so you can match the vehicle to your group and the road.</p>
          {/* TODO(owner): add your story, years in business, licences and driver details once verified. */}
          <p><Link className="btn btn-primary" href="/booking">Book a cab</Link></p>
        </div>
      </section>
    </>
  );
}
