import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";
import { BookingStatus, CarRow, LogoutButton, RouteFares } from "@/components/AdminPanels";
import { dateTime, inr } from "@/lib/format";
import { tripLabels } from "@/lib/validation";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Admin() {
  if (!isAdmin()) redirect("/admin/login");
  const [bookings, cars, routes] = await Promise.all([
    db.booking.findMany({ orderBy: { createdAt: "desc" }, take: 100, include: { car: true, customer: true, payments: { orderBy: { createdAt: "desc" }, take: 1 } } }),
    db.car.findMany({ orderBy: { sortOrder: "asc" } }),
    db.route.findMany({ orderBy: { toCity: "asc" } }),
  ]);
  return (
    <section className="section"><div className="wrap" style={{ display: "grid", gap: "2.5rem" }}>
      <div className="row" style={{ justifyContent: "space-between" }}><h1>Admin dashboard</h1><LogoutButton /></div>

      <div><h2>Bookings (latest 100)</h2>
        <div className="table-wrap"><table>
          <thead><tr><th>Ref</th><th>Customer</th><th>Trip</th><th>Pickup</th><th>Vehicle</th><th>Fare</th><th>Payment</th><th>Status</th></tr></thead>
          <tbody>
            {bookings.length === 0 && <tr><td colSpan={8}>No bookings yet.</td></tr>}
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.reference}<br /><span className="muted">{dateTime(b.createdAt)}</span></td>
                <td>{b.customer.name}<br /><a href={`tel:${b.customer.phone}`}>{b.customer.phone}</a><br />{b.customer.email}</td>
                <td>{tripLabels[b.tripType]}<br />{b.pickup}{b.drop ? ` → ${b.drop}` : ""}<br />{b.notes && <span className="muted">{b.notes}</span>}</td>
                <td>{dateTime(b.pickupAt)}{b.returnAt && <><br />Return {dateTime(b.returnAt)}</>}</td>
                <td>{b.car.name}<br />{b.passengers} pax</td>
                <td>{b.estimate ? inr(b.estimate) : "TBC"}</td>
                <td>{b.payments[0] ? <span className={`status ${b.payments[0].status}`}>{b.payments[0].status}</span> : "-"}</td>
                <td><BookingStatus id={b.id} status={b.status} /></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </div>

      <div><h2>Vehicles</h2>
        <div className="table-wrap"><table>
          <thead><tr><th>Vehicle</th><th>Seats</th><th>Luggage</th><th>Starting fare (₹)</th><th>Image path</th><th>Availability</th><th /></tr></thead>
          <tbody>{cars.map((c) => <CarRow key={c.id} car={{ id: c.id, name: c.name, seats: c.seats, luggage: c.luggage, baseFare: c.baseFare, available: c.available, imageUrl: c.imageUrl }} />)}</tbody>
        </table></div>
      </div>

      <div><h2>Verified one-way route fares (₹)</h2>
        <p className="hint">Only enter fares the owner has confirmed. Empty = shown as “confirmed on request” and online payment stays off for that combination.</p>
        <div className="table-wrap"><table>
          <thead><tr><th>Route</th>{cars.map((c) => <th key={c.id}>{c.name}</th>)}<th /></tr></thead>
          <tbody>{routes.map((r) => <RouteFares key={r.id} route={{ id: r.id, label: `${r.fromCity} to ${r.toCity}`, fares: r.fares as Record<string, number> | null }} cars={cars.map((c) => ({ slug: c.slug, name: c.name }))} />)}</tbody>
        </table></div>
      </div>
    </div></section>
  );
}
