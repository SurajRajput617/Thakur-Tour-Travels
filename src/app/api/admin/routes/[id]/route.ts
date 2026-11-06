import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

const schema = z.object({ fares: z.record(z.number().int().min(1).max(1_000_000)) });

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid fares" }, { status: 400 });
  await db.route.update({ where: { id: params.id }, data: { fares: parsed.data.fares } });
  return NextResponse.json({ ok: true });
}
