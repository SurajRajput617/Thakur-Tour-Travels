import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { bookingSchema } from "@/lib/validation";
import { newReference } from "@/lib/reference";
import { clientIp, rateLimit } from "@/lib/ratelimit";

const json = (body: unknown, status = 200) => NextResponse.json(body, { status });

export async function POST(req: Request) {
  if (!rateLimit(`book:${clientIp(req)}`, 8, 10 * 60_000)) {
    return json({ error: "Too many booking attempts. Please wait a few minutes and try again." }, 429);
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return json({ error: "Please fix the highlighted fields.", fields: parsed.error.flatten().fieldErrors }, 422);
  }
  const d = parsed.data;

  try {
    const existing = await db.booking.findUnique({ where: { clientKey: d.clientKey } });
    if (existing) return json({ reference: existing.reference, duplicate: true });

    const car = await db.car.findUnique({ where: { slug: d.carSlug } });
    if (!car || !car.available) return json({ error: "That vehicle is not available. Please choose another." }, 409);
    if (d.passengers > car.seats) {
      return json({ error: "Too many passengers for this vehicle.", fields: { passengers: [`${car.name} seats up to ${car.seats} passengers`] } }, 422);
    }

    // Estimate only when the owner has configured a verified one-way fare for this route + vehicle.
    let estimate: number | null = null;
    if (d.tripType === "ONE_WAY" && d.routeSlug) {
      const route = await db.route.findUnique({ where: { slug: d.routeSlug } });
      const fare = Number((route?.fares as Record<string, number> | null)?.[car.slug]);
      if (Number.isFinite(fare) && fare > 0) estimate = Math.round(fare);
    }

    let customer = await db.customer.findFirst({ where: { phone: d.phone, email: d.email } });
    if (!customer) customer = await db.customer.create({ data: { name: d.name, phone: d.phone, email: d.email } });

    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const booking = await db.booking.create({
          data: {
            reference: newReference(), clientKey: d.clientKey, tripType: d.tripType, pickup: d.pickup,
            drop: d.drop || null, pickupAt: d.pickupAt, returnAt: d.returnAt ?? null, passengers: d.passengers,
            notes: d.notes || null, routeSlug: d.routeSlug || null, estimate, carId: car.id, customerId: customer.id,
          },
        });
        return json({ reference: booking.reference, estimate }, 201);
      } catch (e) {
        if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
          const dup = await db.booking.findUnique({ where: { clientKey: d.clientKey } });
          if (dup) return json({ reference: dup.reference, duplicate: true }); // double submit
          continue; // reference collision, retry
        }
        throw e;
      }
    }
    return json({ error: "Could not create the booking. Please try again." }, 500);
  } catch (e) {
    console.error("POST /api/bookings failed", e);
    return json({ error: "Something went wrong on our side. Please try again or contact us." }, 500);
  }
}
