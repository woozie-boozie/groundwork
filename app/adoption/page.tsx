import { computeAdoption } from "@/lib/adoption";
import { Stat, SectionTitle } from "@/components/ui";

export default function AdoptionPage() {
  const m = computeAdoption();
  const maxTrend = Math.max(...m.offSystemTrend);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Adoption &amp; quality</h1>
        <p className="text-[var(--fg-muted)] mt-1 text-sm max-w-2xl">
          The metrics that tell you a design system is working: how widely it&apos;s adopted,
          how much of the UI is on-token, whether it&apos;s accessible, and whether off-system
          usage is trending down.
        </p>
      </header>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Component adoption" value={`${Math.round(m.componentAdoption * 100)}%`} sub="avg across surfaces" />
        <Stat label="Token coverage" value={`${Math.round(m.tokenCoverage * 100)}%`} sub="styles using tokens vs hardcoded" />
        <Stat label="WCAG AA" value={`${Math.round(m.a11yPassRate * 100)}%`} sub="component variants passing" />
        <Stat label="System size" value={`${m.componentCount} · ${m.tokenCount}`} sub="components · tokens" />
      </section>

      <section className="grid lg:grid-cols-2 gap-6">
        <div className="gw-card p-5">
          <SectionTitle hint="adoption and accessibility, per component">Components</SectionTitle>
          <div className="space-y-3">
            {m.perComponent.map((c) => (
              <div key={c.name} className="flex items-center gap-3">
                <div className="w-24 text-sm">{c.name}</div>
                <div className="flex-1 meter">
                  <span style={{ width: `${Math.round(c.adoption * 100)}%` }} />
                </div>
                <div className="w-10 text-right text-sm tabular-nums">{Math.round(c.adoption * 100)}%</div>
                <span className="gw-badge gw-badge-neutral w-20 justify-center">{c.a11y}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="gw-card p-5">
          <SectionTitle hint="share of UI using off-system values, by week — lower is better">Off-system usage, trending down</SectionTitle>
          <div className="flex items-end gap-2 h-40 mt-2">
            {m.offSystemTrend.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t" style={{ height: `${(v / maxTrend) * 100}%`, background: i === m.offSystemTrend.length - 1 ? "var(--accent)" : "var(--accent-soft)" }} />
                <span className="text-[10px] text-[var(--fg-muted)] tabular-nums">{v}%</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[var(--fg-muted)] mt-3">
            The linter turns this into a leading indicator: every off-system value is a caught,
            explained, fixable violation before it ships.
          </p>
        </div>
      </section>
    </div>
  );
}
