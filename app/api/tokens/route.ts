import { NextResponse } from "next/server";
import { COLOR_TOKENS, SPACING, RADIUS, TYPE_SCALE } from "@/lib/tokens";

// GET /api/tokens — the design tokens as data.
export async function GET() {
  return NextResponse.json({ color: COLOR_TOKENS, spacing: SPACING, radius: RADIUS, type: TYPE_SCALE });
}
