import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { COMPONENTS } from "@/lib/components";
import { buildManifest } from "@/lib/manifest";

// POST /api/compose  { prompt } — an assistant that turns a plain-English UI
// need into a recommendation built ONLY from the system's components and
// tokens. With a key it uses Claude; otherwise a deterministic fallback.
export async function POST(req: Request) {
  let body: { prompt?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const prompt = (body.prompt ?? "").trim();
  if (!prompt) return NextResponse.json({ error: "missing_field", field: "prompt" }, { status: 400 });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return NextResponse.json({ ...fallback(prompt), source: "fallback" });
  }

  try {
    const client = new Anthropic({ apiKey: key });
    const manifest = buildManifest();
    const msg = await client.messages.create({
      model: "claude-sonnet-5",
      max_tokens: 700,
      system:
        "You are an assistant for the 'Groundwork' design system. Given a UI need, recommend which components to use and produce ONE small HTML snippet that uses ONLY the system's component classes (gw-*) and semantic tokens (var(--…)). " +
        "Never invent components, never hardcode hex colours, never use off-scale pixel spacing. " +
        "Reply as compact JSON: {\"components\":[\"Button\",...],\"snippet\":\"<...>\",\"notes\":\"one or two sentences\"}. Output JSON only.\n\n" +
        "SYSTEM MANIFEST:\n" +
        JSON.stringify({ components: manifest.components, tokens: manifest.tokens.color.map((c) => c.name), rules: manifest.rules }),
      messages: [{ role: "user", content: prompt }],
    });
    const text = msg.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    const parsed = safeJson(text);
    if (parsed) return NextResponse.json({ ...parsed, source: "claude" });
    return NextResponse.json({ ...fallback(prompt), notes: text.slice(0, 400), source: "claude" });
  } catch {
    return NextResponse.json({ ...fallback(prompt), source: "fallback" });
  }
}

function safeJson(text: string): { components: string[]; snippet: string; notes: string } | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1) return null;
  try {
    const o = JSON.parse(text.slice(start, end + 1));
    if (Array.isArray(o.components) && typeof o.snippet === "string") return o;
    return null;
  } catch {
    return null;
  }
}

// Deterministic composer: pick components by keyword, assemble their usage.
function fallback(prompt: string) {
  const p = prompt.toLowerCase();
  const picks = COMPONENTS.filter((c) => {
    const hay = `${c.name} ${c.summary} ${c.slug}`.toLowerCase();
    if (hay.split(/\W+/).some((w) => w && p.includes(w))) return true;
    if ((c.slug === "button" && /(submit|save|action|cta|continue|sign|button)/.test(p))) return true;
    if ((c.slug === "input" && /(email|field|form|input|search|password|name)/.test(p))) return true;
    if ((c.slug === "alert" && /(error|warning|message|notice|success|alert)/.test(p))) return true;
    if ((c.slug === "badge" && /(status|label|tag|badge|new|live)/.test(p))) return true;
    return false;
  });
  const chosen = picks.length ? picks : COMPONENTS.filter((c) => ["card", "button"].includes(c.slug));
  const inner = chosen.map((c) => "  " + c.usage).join("\n");
  return {
    components: chosen.map((c) => c.name),
    snippet: `<div class="gw-card" style="padding: var(--space-4)">\n${inner}\n</div>`,
    notes: `Composed from ${chosen.length} in-system component${chosen.length > 1 ? "s" : ""} using tokens only. (Set ANTHROPIC_API_KEY for a tailored composition.)`,
  };
}
