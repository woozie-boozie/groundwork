import { NextResponse } from "next/server";
import { computeAdoption } from "@/lib/adoption";

// GET /api/adoption — platform adoption, accessibility and quality metrics.
export async function GET() {
  return NextResponse.json(computeAdoption());
}
