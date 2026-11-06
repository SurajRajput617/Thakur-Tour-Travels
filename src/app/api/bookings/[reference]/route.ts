import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/ratelimit";

export const dynamic = "force-dynamic";

/** Returns status only (no personal details). */
export async function GET(req: Request, { params }: { params: { reference: string } }) {
  if (!rateLimit(`status:${clientIp(req)}`, 60, 10 * 60_000)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  const b = await db.booking.findUnique({
    where: { reference: params.reference.toUpperCase() },
    select: { reference: true, status: true, tripType: true, pickupAt: true, estimate: true, payments: { select: { status: true }, orderBy: { createdAt: "desc" }, take: 1 } },
  });
  if (!b) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  return NextResponse.json({ ...b, paymentStatus: b.payments[0]?.status ?? null, payments: undefined });
}
