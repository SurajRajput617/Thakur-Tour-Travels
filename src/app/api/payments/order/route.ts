import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { advancePercent, createRazorpayOrder, razorpayConfigured } from "@/lib/razorpay";
import { clientIp, rateLimit } from "@/lib/ratelimit";
import { site } from "@/config/site";

export async function POST(req: Request) {
  if (!rateLimit(`payorder:${clientIp(req)}`, 10, 10 * 60_000)) return NextResponse.json({ error: "Too many attempts. Try again shortly." }, { status: 429 });
  if (!razorpayConfigured()) return NextResponse.json({ error: "Online payment is not enabled yet." }, { status: 503 });

  const { reference } = (await req.json().catch(() => ({}))) as { reference?: string };
  if (!reference) return NextResponse.json({ error: "Missing booking reference." }, { status: 400 });

  const booking = await db.booking.findUnique({
    where: { reference: reference.toUpperCase() },
    include: { customer: true, payments: true },
  });
  if (!booking) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  if (booking.status === "CANCELLED") return NextResponse.json({ error: "This booking is cancelled." }, { status: 409 });
  if (!booking.estimate) return NextResponse.json({ error: "The fare is not confirmed yet. Our team will contact you." }, { status: 409 });
  if (booking.payments.some((p) => p.status === "PAID")) return NextResponse.json({ error: "This booking is already paid." }, { status: 409 });

  // Amount always comes from the database, never from the browser.
  const amountPaise = Math.round((booking.estimate * advancePercent()) / 100) * 100;
  try {
    const order = await createRazorpayOrder({ amountPaise, receipt: booking.reference, notes: { bookingReference: booking.reference } });
    await db.payment.create({ data: { bookingId: booking.id, razorpayOrderId: order.id, amount: order.amount } });
    return NextResponse.json({
      orderId: order.id, amount: order.amount, currency: order.currency, keyId: process.env.RAZORPAY_KEY_ID,
      name: site.name, prefill: { name: booking.customer.name, email: booking.customer.email, contact: booking.customer.phone },
    });
  } catch (e) {
    console.error("payment order failed", e);
    return NextResponse.json({ error: "Could not start the payment. Please try again." }, { status: 502 });
  }
}
