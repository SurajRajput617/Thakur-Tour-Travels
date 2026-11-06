import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import CarCard from "@/components/CarCard";
import { getCars } from "@/lib/cars";

export const metadata: Metadata = { title: "Our fleet", description: "Maruti Ertiga, Mahindra Bolero and Maruti Alto taxis for hire in Himachal Pradesh.", alternates: { canonical: "/fleet" } };
export const revalidate = 300;

export default async function Fleet() {
  const cars = await getCars();
  return (
    <>
      <PageHead title="Our fleet" intro="Choose the vehicle that fits your group, luggage and route." />
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap"><div className="grid">{cars.map((c) => <CarCard key={c.slug} car={c} />)}</div></div></section>
    </>
  );
}
