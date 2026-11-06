import Link from "next/link";
import CarImage from "./CarImage";
import type { CarView } from "@/lib/cars";
import { inr } from "@/lib/format";

export default function CarCard({ car }: { car: CarView }) {
  return (
    <article className="card">
      <CarImage src={car.imageUrl} alt={car.imageAlt} />
      <div className="card-body">
        <span className="tag">{car.category}</span>
        <h3>{car.name}</h3>
        <ul className="specs">
          <li>{car.seats} passengers</li>
          <li>Luggage: {car.luggage}</li>
          <li>{car.hasAC ? "AC" : "Non-AC"}</li>
        </ul>
        <p className="price">{car.baseFare ? `From ${inr(car.baseFare)}` : "Fare confirmed on request"}</p>
        {!car.available && <p className="err">Currently unavailable</p>}
        <div className="row actions">
          <Link className="btn btn-outline" href={`/fleet/${car.slug}`}>View details</Link>
          {car.available && <Link className="btn btn-primary" href={`/booking?car=${car.slug}`}>Book now</Link>}
        </div>
      </div>
    </article>
  );
}
