import { NextResponse } from "next/server";
import { getCars } from "@/lib/cars";

export const dynamic = "force-dynamic";
export async function GET() {
  return NextResponse.json({ cars: await getCars() });
}
