import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

const schema = z.object({
  seats: z.number().int().min(1).max(20).optional(),
  luggage: z.string().trim().min(1).max(60).optional(),
  baseFare: z.number().int().min(1).max(1_000_000).nullable().optional(),
  available: z.boolean().optional(),
  imageUrl: z.string().trim().max(300).optional(),
});

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid values" }, { status: 400 });
  await db.car.update({ where: { id: params.id }, data: parsed.data });
  return NextResponse.json({ ok: true });
}
