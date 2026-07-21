import Link from "next/link";
import { buildManifest } from "@/lib/manifest";
import { SectionTitle } from "@/components/ui";

const ENDPOINTS = [
  { m: "GET", p: "/api/manifest", d: "The whole system as one document — tokens, components, rules." },
  { m: "GET", p: "/api/tokens", d: "Colour, spacing, radius and type tokens." },
  { m: "GET", p: "/api/components", d: "Component catalog with props, variants and a11y contracts." },
  { m: "POST", p: "/api/compose", d: "Turn a plain-English UI need into an in-system composition." },
  { m: "POST", p: "/api/lint", d: "Check a snippet against the system; returns violations." },
  { m: "GET", p: "/api/adoption", d: "Adoption, coverage and accessibility metrics." },
];

export default function ApiDocsPage() {
  const manifest = buildManifest();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">For AI consumers</h1>
        <p className="text-[var(--fg-muted)] text-sm mt-1 max-w-2xl">
          When an agent assembles a UI, it needs the design system as data, not a Figma file.
          Groundwork publishes the whole thing — tokens, component contracts and rules — as one
          machine-readable manifest, so both people and models build from the same source of truth.
        </p>
        <div className="mt-3">
          <Link href="/api/manifest" className="mono text-sm font-medium text-[var(--accent-ink)]">GET /api/manifest →</Link>
        </div>
      </header>

      <section className="gw-card divide-y divide-[var(--border)]">
        {ENDPOINTS.map((e) => (
          <div key={e.p} className="p-4 flex gap-4 items-start">
            <span className="mono text-[11px] font-bold uppercase px-2 py-1 rounded mt-0.5 shrink-0 w-14 text-center"
                  style={{ background: e.m === "GET" ? "var(--accent-soft)" : "color-mix(in srgb, var(--success) 16%, transparent)", color: e.m === "GET" ? "var(--accent-ink)" : "var(--success)" }}>
              {e.m}
            </span>
            <div>
              <div className="mono text-sm font-medium">{e.p}</div>
              <div className="text-sm text-[var(--fg-muted)] mt-0.5">{e.d}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="gw-card p-5">
        <SectionTitle>Rules (enforced by the linter)</SectionTitle>
        <ul className="text-sm space-y-1.5">
          {manifest.rules.map((r, i) => (
            <li key={i} className="flex gap-2"><span className="text-[var(--accent)]">▸</span>{r}</li>
          ))}
        </ul>
      </section>

      <section className="gw-card p-5">
        <SectionTitle hint="a slice of GET /api/manifest">Manifest preview</SectionTitle>
        <pre className="scroll-x mono text-[11px] p-3 rounded-[var(--radius-sm)]" style={{ background: "var(--surface-2)" }}>
{JSON.stringify(
  {
    name: manifest.name,
    version: manifest.version,
    tokens: { color: manifest.tokens.color.slice(0, 3), spacing: manifest.tokens.spacing.slice(0, 3) },
    components: manifest.components.slice(0, 2).map((c) => ({ name: c.name, variants: c.variants, props: c.props.length })),
  },
  null,
  2,
)}
        </pre>
      </section>
    </div>
  );
}
