"use client";

import { useState } from "react";
import { SAMPLE_SNIPPET } from "@/lib/lint";

interface Violation {
  rule: string; severity: "error" | "warning"; line: number;
  match: string; message: string; suggestion: string;
}
interface Compose { components: string[]; snippet: string; notes: string; source: string }
interface LintResult { violations: Violation[]; errors: number; warnings: number; scanned: number }

const PROMPTS = ["A sign-up form with email and a primary action", "A destructive confirmation", "A row of status labels", "An error message"];

export default function StudioPage() {
  const [tab, setTab] = useState<"compose" | "lint">("compose");

  // compose state
  const [prompt, setPrompt] = useState(PROMPTS[0]);
  const [composing, setComposing] = useState(false);
  const [composed, setComposed] = useState<Compose | null>(null);

  // lint state
  const [code, setCode] = useState(SAMPLE_SNIPPET);
  const [linting, setLinting] = useState(false);
  const [lintRes, setLintRes] = useState<LintResult | null>(null);

  async function compose() {
    setComposing(true);
    setComposed(null);
    try {
      const r = await fetch("/api/compose", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      setComposed(await r.json());
    } finally {
      setComposing(false);
    }
  }

  async function runLint() {
    setLinting(true);
    setLintRes(null);
    try {
      const r = await fetch("/api/lint", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code }),
      });
      setLintRes(await r.json());
    } finally {
      setLinting(false);
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Studio</h1>
        <p className="text-[var(--fg-muted)] text-sm mt-1 max-w-2xl">
          The AI layer over the system. <strong>Compose</strong> builds a UI from the
          components; <strong>Lint</strong> checks a snippet against the rules. The rules are
          deterministic — the model explains and suggests, it never overrules them.
        </p>
      </header>

      <div className="flex gap-1 border-b border-[var(--border)]">
        {(["compose", "lint"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-4 py-2 text-sm font-medium capitalize -mb-px border-b-2"
            style={
              tab === t
                ? { borderColor: "var(--accent)", color: "var(--accent-ink)" }
                : { borderColor: "transparent", color: "var(--fg-muted)" }
            }
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "compose" ? (
        <div className="space-y-4">
          <div className="gw-card p-5">
            <label className="text-sm block mb-1.5">Describe what you need</label>
            <textarea
              className="gw-input mono"
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {PROMPTS.map((p) => (
                <button key={p} onClick={() => setPrompt(p)} className="gw-badge gw-badge-neutral" style={{ cursor: "pointer" }}>{p}</button>
              ))}
            </div>
            <div className="mt-3">
              <button onClick={compose} disabled={composing} className="gw-btn gw-btn-primary">
                {composing ? "Composing…" : "Compose from the system"}
              </button>
            </div>
          </div>

          {composed && (
            <div className="grid lg:grid-cols-2 gap-4">
              <div className="gw-card p-5 space-y-3">
                <div>
                  <div className="text-xs text-[var(--fg-muted)] uppercase tracking-wide mb-1.5">Recommended components</div>
                  <div className="flex flex-wrap gap-1.5">
                    {composed.components.map((c) => (
                      <span key={c} className="gw-badge gw-badge-accent">{c}</span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[var(--fg-muted)]">{composed.notes}</p>
                <div>
                  <div className="text-xs text-[var(--fg-muted)] uppercase tracking-wide mb-1.5">
                    Snippet {composed.source === "fallback" ? "(deterministic)" : "(Claude)"}
                  </div>
                  <pre className="scroll-x mono text-[11px] p-3 rounded-[var(--radius-sm)]" style={{ background: "var(--surface-2)" }}>{composed.snippet}</pre>
                </div>
              </div>
              <div className="gw-card p-5">
                <div className="text-xs text-[var(--fg-muted)] uppercase tracking-wide mb-2">Live preview</div>
                <div className="p-4 rounded-[var(--radius-md)]" style={{ background: "var(--surface-2)" }}
                     dangerouslySetInnerHTML={{ __html: composed.snippet.replace(/\{[^}]*\}/g, "#") }} />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="gw-card p-5">
            <label className="text-sm block mb-1.5">Paste UI markup / styles to check against the system</label>
            <textarea
              className="gw-input mono"
              rows={8}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
            />
            <div className="mt-3">
              <button onClick={runLint} disabled={linting} className="gw-btn gw-btn-primary">
                {linting ? "Linting…" : "Lint against the system"}
              </button>
            </div>
          </div>

          {lintRes && (
            <div className="gw-card p-5">
              <div className="flex items-center gap-3 mb-4">
                {lintRes.errors > 0 && <span className="gw-badge gw-badge-danger">{lintRes.errors} error{lintRes.errors > 1 ? "s" : ""}</span>}
                {lintRes.warnings > 0 && <span className="gw-badge gw-badge-warning">{lintRes.warnings} warning{lintRes.warnings > 1 ? "s" : ""}</span>}
                {lintRes.violations.length === 0 && <span className="gw-badge gw-badge-success">All clear — fully in-system</span>}
                <span className="ml-auto text-xs text-[var(--fg-muted)]">{lintRes.scanned} lines scanned</span>
              </div>
              <div className="space-y-2">
                {lintRes.violations.map((v, i) => (
                  <div key={i} className="border border-[var(--border)] rounded-[var(--radius-md)] p-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`gw-badge ${v.severity === "error" ? "gw-badge-danger" : "gw-badge-warning"}`}>{v.severity}</span>
                      <span className="mono text-xs text-[var(--fg-muted)]">line {v.line}</span>
                      <span className="mono text-xs px-1.5 py-0.5 rounded" style={{ background: "var(--surface-2)" }}>{v.match}</span>
                      <span className="mono text-[11px] text-[var(--fg-muted)] ml-auto">{v.rule}</span>
                    </div>
                    <div className="text-sm mt-1.5">{v.message}</div>
                    <div className="text-sm mt-1" style={{ color: "var(--accent-ink)" }}>→ {v.suggestion}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
