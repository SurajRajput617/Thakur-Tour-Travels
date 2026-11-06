import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

const schema = z.object({ status: z.enum(["PENDING", "CONFIRMED", "ASSIGNED", "COMPLETED", "CANCELLED"]) });

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  await db.booking.update({ where: { id: params.id }, data: { status: parsed.data.status } });
  return NextResponse.json({ ok: true });
}
