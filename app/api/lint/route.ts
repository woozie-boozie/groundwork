import { NextResponse } from "next/server";
import { lint } from "@/lib/lint";

// POST /api/lint  { code } — deterministic design-system linter.
export async function POST(req: Request) {
  let body: { code?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const code = body.code ?? "";
  const { violations, scanned } = lint(code);
  const errors = violations.filter((v) => v.severity === "error").length;
  const warnings = violations.filter((v) => v.severity === "warning").length;
  return NextResponse.json({ violations, scanned, errors, warnings });
}
