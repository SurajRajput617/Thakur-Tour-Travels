import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { verifyCheckoutSignature } from "@/lib/razorpay";

const schema = z.object({ razorpay_order_id: z.string(), razorpay_payment_id: z.string(), razorpay_signature: z.string() });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid payment response." }, { status: 400 });
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: sig } = parsed.data;

  if (!verifyCheckoutSignature(orderId, paymentId, sig)) {
    return NextResponse.json({ error: "Payment could not be verified." }, { status: 400 });
  }
  const payment = await db.payment.findUnique({ where: { razorpayOrderId: orderId } });
  if (!payment) return NextResponse.json({ error: "Unknown payment order." }, { status: 404 });

  if (payment.status !== "PAID") {
    await db.$transaction([
      db.payment.update({ where: { id: payment.id }, data: { status: "PAID", razorpayPaymentId: paymentId } }),
      db.booking.updateMany({ where: { id: payment.bookingId, status: "PENDING" }, data: { status: "CONFIRMED" } }),
    ]);
  }
  return NextResponse.json({ ok: true });
}
