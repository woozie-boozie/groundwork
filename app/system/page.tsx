import { COLOR_TOKENS, SPACING, RADIUS, TYPE_SCALE } from "@/lib/tokens";
import { COMPONENTS, type ComponentDef, type Variant } from "@/lib/components";
import { contrastRatio, wcagRating } from "@/lib/a11y";
import { SectionTitle } from "@/components/ui";

function WcagBadge({ ratio, large }: { ratio: number; large?: boolean }) {
  const rating = wcagRating(ratio);
  const tone =
    rating === "AAA" ? "gw-badge-success" : rating === "AA" ? "gw-badge-accent" : rating === "AA Large" ? "gw-badge-warning" : "gw-badge-danger";
  return (
    <span className={`gw-badge ${tone}`} title={`Contrast ${ratio}:1`}>
      {ratio}:1 · {rating}
      {large ? " (lg)" : ""}
    </span>
  );
}

function Preview({ c }: { c: ComponentDef }) {
  const wrap = "flex flex-wrap items-center gap-3";
  switch (c.slug) {
    case "button":
      return (
        <div className={wrap}>
          {c.variants.map((v) => (
            <button key={v.name} className={v.className}>
              {v.name[0].toUpperCase() + v.name.slice(1)}
            </button>
          ))}
          <button className="gw-btn gw-btn-primary" disabled>Disabled</button>
        </div>
      );
    case "badge":
      return (
        <div className={wrap}>
          {c.variants.map((v) => (
            <span key={v.name} className={v.className}><span className="dot" />{v.name}</span>
          ))}
        </div>
      );
    case "input":
      return (
        <div className="max-w-sm">
          <label className="text-sm block mb-1">Email</label>
          <input className="gw-input" placeholder="you@example.com" />
        </div>
      );
    case "alert":
      return (
        <div className="space-y-2 w-full max-w-xl">
          {c.variants.map((v) => (
            <div key={v.name} className={v.className} role={v.name === "danger" ? "alert" : "status"}>
              <span aria-hidden>●</span>
              <span>{v.name === "info" ? "Your changes are saved." : v.name === "warning" ? "Your session expires soon." : "Something went wrong."}</span>
            </div>
          ))}
        </div>
      );
    case "card":
      return (
        <div className="gw-card p-4 max-w-xs">
          <div className="font-medium">Card title</div>
          <div className="text-sm text-[var(--fg-muted)] mt-1">A surface that groups related content.</div>
        </div>
      );
    default:
      return null;
  }
}

export default function SystemPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">The system</h1>
        <p className="text-[var(--fg-muted)] mt-1 text-sm max-w-2xl">
          Tokens are the source of truth; components are built from them; accessibility is
          checked automatically. Flip the theme (top-right) — nothing here hardcodes a colour,
          so it all re-skins from the same tokens.
        </p>
      </header>

      {/* TOKENS */}
      <section>
        <SectionTitle hint="semantic colour tokens — values shown for light / dark themes">Colour tokens</SectionTitle>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {COLOR_TOKENS.map((t) => (
            <div key={t.name} className="gw-card p-3 flex gap-3 items-center">
              <div className="swatch" style={{ width: 46, height: 46, background: `var(${t.name})`, flexShrink: 0 }} />
              <div className="min-w-0">
                <div className="mono text-[12px] font-medium truncate">{t.name}</div>
                <div className="text-xs text-[var(--fg-muted)]">{t.label}</div>
                <div className="mono text-[10px] text-[var(--fg-muted)] mt-0.5">{t.light} · {t.dark}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-3 gap-6">
        <div className="gw-card p-5">
          <SectionTitle>Spacing</SectionTitle>
          <div className="space-y-2">
            {SPACING.map((s, i) => (
              <div key={s.name} className="flex items-center gap-3">
                <span className="mono text-[11px] w-20 text-[var(--fg-muted)]">--space-{i + 1}</span>
                <span style={{ height: 12, width: s.value, background: "var(--accent)", borderRadius: 3 }} />
                <span className="mono text-[11px] text-[var(--fg-muted)]">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="gw-card p-5">
          <SectionTitle>Radius</SectionTitle>
          <div className="flex flex-wrap gap-3">
            {RADIUS.map((r) => (
              <div key={r.name} className="text-center">
                <div style={{ width: 52, height: 52, background: "var(--accent-soft)", border: "1px solid var(--accent)", borderRadius: r.value }} />
                <div className="mono text-[10px] text-[var(--fg-muted)] mt-1">{r.value}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="gw-card p-5">
          <SectionTitle>Type</SectionTitle>
          <div className="space-y-2">
            {TYPE_SCALE.map((t) => (
              <div key={t.name} className="flex items-baseline justify-between gap-2">
                <span style={{ fontSize: t.size, fontWeight: Number(t.weight) }}>{t.name}</span>
                <span className="mono text-[10px] text-[var(--fg-muted)]">{t.size}/{t.weight}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPONENTS */}
      <section>
        <SectionTitle hint="each variant's contrast is checked against WCAG automatically">Components</SectionTitle>
        <div className="space-y-4">
          {COMPONENTS.map((c) => (
            <div key={c.slug} className="gw-card p-5">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h3 className="font-semibold">{c.name}</h3>
                  <p className="text-sm text-[var(--fg-muted)] mt-0.5 max-w-xl">{c.summary}</p>
                </div>
                <span className="gw-badge gw-badge-neutral">{Math.round(c.adoption * 100)}% adoption</span>
              </div>

              <div className="mt-4 p-4 rounded-[var(--radius-md)]" style={{ background: "var(--surface-2)" }}>
                <Preview c={c} />
              </div>

              <div className="grid md:grid-cols-3 gap-4 mt-4 text-sm">
                <div>
                  <div className="text-xs text-[var(--fg-muted)] uppercase tracking-wide mb-1.5">Accessibility</div>
                  <div className="flex flex-wrap gap-1.5">
                    {c.variants.map((v: Variant) => (
                      <WcagBadge key={v.name} ratio={contrastRatio(v.fg, v.bg)} large={v.large} />
                    ))}
                  </div>
                  <ul className="mt-2 text-xs text-[var(--fg-muted)] list-disc pl-4 space-y-0.5">
                    {c.a11y.map((a, i) => <li key={i}>{a}</li>)}
                  </ul>
                </div>
                <div>
                  <div className="text-xs text-[var(--fg-muted)] uppercase tracking-wide mb-1.5">Props</div>
                  {c.props.length === 0 ? (
                    <div className="text-xs text-[var(--fg-muted)]">—</div>
                  ) : (
                    <ul className="text-xs space-y-1">
                      {c.props.map((p) => (
                        <li key={p.name}>
                          <span className="mono">{p.name}</span>{" "}
                          <span className="text-[var(--fg-muted)]">{p.type}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div>
                  <div className="text-xs text-[var(--fg-muted)] uppercase tracking-wide mb-1.5">Usage</div>
                  <pre className="scroll-x mono text-[11px] p-2 rounded-[var(--radius-sm)]" style={{ background: "var(--surface-2)" }}>{c.usage}</pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
