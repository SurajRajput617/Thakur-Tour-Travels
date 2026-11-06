import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import BookingForm from "@/components/BookingForm";
import { getCars, getRoutes } from "@/lib/cars";

export const metadata: Metadata = { title: "Book a cab", description: "Book a taxi in Himachal Pradesh online. Choose your vehicle, dates and get a booking reference.", alternates: { canonical: "/booking" } };
export const dynamic = "force-dynamic";

export default async function Booking({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const [cars, routes] = await Promise.all([getCars(), getRoutes()]);
  return (
    <>
      <PageHead title="Book a cab" intro="Fill in your trip details. You can review everything before confirming." />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap" style={{ maxWidth: 860 }}>
        <BookingForm
          cars={cars.map((c) => ({ slug: c.slug, name: c.name, seats: c.seats, available: c.available }))}
          routes={routes}
          initial={{ car: searchParams.car, type: searchParams.type, pickup: searchParams.pickup, drop: searchParams.drop, route: searchParams.route }}
        />
      </div></section>
    </>
  );
}
