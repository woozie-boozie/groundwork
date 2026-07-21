import { SYSTEM_HEXES, SPACING_PX, RADIUS } from "./tokens";

// A deterministic "design linter": it reads a snippet of UI markup/styles and
// flags anything off-system. The rules decide what's a violation; an AI layer
// only explains and suggests fixes on top of this — it never overrules it.

export type Severity = "error" | "warning";

export interface Violation {
  rule: string;
  severity: Severity;
  line: number;
  match: string;
  message: string;
  suggestion: string;
}

const RADIUS_PX = RADIUS.map((r) => parseInt(r.value, 10)).filter((n) => !isNaN(n));
const ALLOWED_PX = new Set<number>([0, 1, 2, ...SPACING_PX, ...RADIUS_PX]);

function nearestSpace(px: number): string {
  let best = SPACING_PX[0];
  for (const s of SPACING_PX) if (Math.abs(s - px) < Math.abs(best - px)) best = s;
  return `--space-${SPACING_PX.indexOf(best) + 1} (${best}px)`;
}

export function lint(code: string): { violations: Violation[]; scanned: number } {
  const lines = code.split("\n");
  const out: Violation[] = [];

  lines.forEach((line, i) => {
    const ln = i + 1;

    // 1. hardcoded colours (normalise 3-digit to 6-digit before checking)
    const hexes = line.match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g) ?? [];
    for (const hex of hexes) {
      const norm =
        hex.length === 4
          ? "#" + hex.slice(1).split("").map((c) => c + c).join("")
          : hex;
      if (!SYSTEM_HEXES.has(norm.toLowerCase())) {
        out.push({
          rule: "no-hardcoded-color",
          severity: "warning",
          line: ln,
          match: hex,
          message: `Hardcoded colour ${hex} bypasses the token system — it won't re-theme and can drift from brand.`,
          suggestion: "Use a semantic token, e.g. color: var(--fg) or background: var(--accent).",
        });
      }
    }

    // 2. off-scale spacing
    const pxs = line.match(/\b(\d{1,3})px\b/g) ?? [];
    for (const p of pxs) {
      const n = parseInt(p, 10);
      if (!ALLOWED_PX.has(n)) {
        out.push({
          rule: "off-scale-spacing",
          severity: "warning",
          line: ln,
          match: p,
          message: `${p} is off the spacing scale, so rhythm drifts across screens.`,
          suggestion: `Snap to the nearest token: ${nearestSpace(n)}.`,
        });
      }
    }

    // 3. raw <button> not using the Button component
    const buttons = line.match(/<button\b[^>]*>/gi) ?? [];
    for (const b of buttons) {
      if (!/class="[^"]*\bgw-btn\b/.test(b)) {
        out.push({
          rule: "use-button-component",
          severity: "warning",
          line: ln,
          match: b.slice(0, 40) + (b.length > 40 ? "…" : ""),
          message: "Raw <button> skips the Button component, so it misses shared states (hover, focus, disabled).",
          suggestion: 'Use the Button component: class="gw-btn gw-btn-primary".',
        });
      }
    }

    // 4. interactive <div> (accessibility)
    if (/<div\b[^>]*\bonClick\b/i.test(line) || /<div\b[^>]*\bonclick\b/.test(line)) {
      out.push({
        rule: "no-interactive-div",
        severity: "error",
        line: ln,
        match: "<div onClick …>",
        message: "An interactive <div> is not keyboard-focusable or announced to screen readers.",
        suggestion: "Use a <button> (the Button component) for actions.",
      });
    }

    // 5. image without alt
    const imgs = line.match(/<img\b[^>]*>/gi) ?? [];
    for (const img of imgs) {
      if (!/\balt=/.test(img)) {
        out.push({
          rule: "img-requires-alt",
          severity: "error",
          line: ln,
          match: img.slice(0, 40) + (img.length > 40 ? "…" : ""),
          message: "Image has no alt text, so it is invisible to screen-reader users.",
          suggestion: 'Add alt="…" (empty alt="" only if purely decorative).',
        });
      }
    }
  });

  return { violations: out, scanned: lines.length };
}

// A representative snippet with several planted violations, for the demo.
export const SAMPLE_SNIPPET = `<div class="panel" style="padding: 15px; background: #ffffff">
  <img src="/logo.png" />
  <h3 style="color: #1f2937">Upgrade your plan</h3>
  <div onClick={checkout} style="margin-top: 18px">
    <button style="background:#0d9488;color:#fff">Continue</button>
  </div>
</div>`;
