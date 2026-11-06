import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { verifyWebhookSignature } from "@/lib/razorpay";

export const dynamic = "force-dynamic";

type Entity = { id: string; order_id?: string; amount?: number };

export async function POST(req: Request) {
  const raw = await req.text(); // raw body is required for signature verification
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  if (!signature || !verifyWebhookSignature(raw, signature)) return NextResponse.json({ error: "Invalid signature" }, { status: 400 });

  const eventId = req.headers.get("x-razorpay-event-id");
  let event: { event: string; payload?: { payment?: { entity?: Entity }; refund?: { entity?: Entity & { payment_id?: string } } } };
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Bad payload" }, { status: 400 });
  }

  // Idempotency: each Razorpay event id is processed once.
  if (eventId) {
    try {
      await db.webhookEvent.create({ data: { id: eventId, type: event.event } });
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") return NextResponse.json({ ok: true, duplicate: true });
      throw e;
    }
  }

  try {
    const p = event.payload?.payment?.entity;
    if (event.event === "payment.captured" && p?.order_id) {
      const pay = await db.payment.findUnique({ where: { razorpayOrderId: p.order_id } });
      if (pay && pay.amount === p.amount && pay.status !== "PAID") {
        await db.$transaction([
          db.payment.update({ where: { id: pay.id }, data: { status: "PAID", razorpayPaymentId: p.id } }),
          db.booking.updateMany({ where: { id: pay.bookingId, status: "PENDING" }, data: { status: "CONFIRMED" } }),
        ]);
      }
    } else if (event.event === "payment.failed" && p?.order_id) {
      await db.payment.updateMany({ where: { razorpayOrderId: p.order_id, status: "CREATED" }, data: { status: "FAILED", razorpayPaymentId: p.id } });
    } else if (event.event === "refund.processed") {
      const paymentId = event.payload?.refund?.entity?.payment_id;
      if (paymentId) await db.payment.updateMany({ where: { razorpayPaymentId: paymentId }, data: { status: "REFUNDED" } });
    }
  } catch (e) {
    console.error("webhook processing failed", e);
    if (eventId) await db.webhookEvent.delete({ where: { id: eventId } }).catch(() => {}); // let Razorpay retry
    return NextResponse.json({ error: "Processing failed" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
