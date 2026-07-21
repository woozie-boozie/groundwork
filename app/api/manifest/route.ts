import { NextResponse } from "next/server";
import { buildManifest } from "@/lib/manifest";

// GET /api/manifest — the whole design system as one machine-readable
// document, for AI consumers (agents, doc generators, linters).
export async function GET() {
  return NextResponse.json(buildManifest());
}
