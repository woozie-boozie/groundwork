import { NextResponse } from "next/server";
import { COMPONENTS } from "@/lib/components";

// GET /api/components — the component catalog.
export async function GET() {
  return NextResponse.json({ components: COMPONENTS });
}
