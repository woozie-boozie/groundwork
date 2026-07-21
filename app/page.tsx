import Link from "next/link";

const PILLARS = [
  { title: "Tokens", body: "Colour, spacing, radius and type as named, semantic tokens — one source of truth the whole system reads from.", href: "/system", cta: "Browse tokens" },
  { title: "Components", body: "Semantic components built from tokens, each documented with its props and accessibility contract.", href: "/system", cta: "Open the gallery" },
  { title: "Accessibility", body: "WCAG contrast checked automatically on every component variant — accessibility is a build-time property, not an afterthought.", href: "/adoption", cta: "See the a11y score" },
  { title: "AI layer", body: "An assistant that composes UIs from the system and a linter that catches off-system usage — the rules decide, the model explains.", href: "/studio", cta: "Open the studio" },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="pt-4">
        <div className="inline-flex items-center gap-2 text-xs text-[var(--fg-muted)] border border-[var(--border)] rounded-full px-3 py-1 mb-5">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }} />
          Design system · legible to people and machines
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight max-w-3xl leading-tight">
          A design system that both your team and your AI tools can use correctly.
        </h1>
        <p className="text-[var(--fg-muted)] mt-4 max-w-2xl text-[15px] leading-relaxed">
          Groundwork models the infrastructure that keeps a product consistent as it scales:
          design tokens, semantic components, and accessibility rules — all expressed as data.
          The same source of truth drives the UI, a machine-readable manifest, an AI composer,
          and a linter that flags anything off-system. Flip the theme in the top-right: every
          component re-skins from the same tokens.
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          <Link href="/system" className="gw-btn gw-btn-primary">Explore the system →</Link>
          <Link href="/studio" className="gw-btn gw-btn-secondary">Try the AI studio</Link>
        </div>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PILLARS.map((p) => (
          <div key={p.title} className="gw-card p-5 flex flex-col">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm text-[var(--fg-muted)] mt-2 flex-1 leading-relaxed">{p.body}</p>
            <Link href={p.href} className="text-sm font-medium text-[var(--accent-ink)] mt-4">{p.cta} →</Link>
          </div>
        ))}
      </section>

      <section className="gw-card p-6">
        <h2 className="font-semibold">Built for AI consumers, not just human ones</h2>
        <p className="text-sm text-[var(--fg-muted)] mt-2 max-w-3xl leading-relaxed">
          Increasingly, the thing assembling a UI is an agent, not a person. So the whole
          system is published as a machine-readable manifest — tokens, component contracts,
          and rules as JSON — and the AI composer only ever builds from it. The linter is
          deterministic: it decides what&apos;s off-system; the model explains and suggests
          the fix, but never overrules the rules.
        </p>
        <div className="flex flex-wrap gap-3 mt-4">
          <Link href="/api-docs" className="text-sm font-medium text-[var(--accent-ink)]">Read the manifest →</Link>
          <Link href="/studio" className="text-sm font-medium text-[var(--accent-ink)]">Lint a snippet →</Link>
        </div>
      </section>
    </div>
  );
}
