import { COLOR_TOKENS, SPACING, RADIUS, TYPE_SCALE } from "./tokens";
import { COMPONENTS } from "./components";

// A single machine-readable manifest of the whole design system. This is
// what an "AI consumer" (a coding agent, a doc generator, a linter) reads to
// use the system correctly — the same source of truth the humans see.
export function buildManifest() {
  return {
    name: "Groundwork",
    version: "0.1.0",
    description:
      "A design system legible to both people and machines: tokens, semantic components, and accessibility rules as data.",
    tokens: {
      color: COLOR_TOKENS.map((t) => ({ name: t.name, light: t.light, dark: t.dark, role: t.description })),
      spacing: SPACING,
      radius: RADIUS,
      type: TYPE_SCALE,
    },
    components: COMPONENTS.map((c) => ({
      name: c.name,
      slug: c.slug,
      summary: c.summary,
      props: c.props,
      variants: c.variants.map((v) => v.name),
      accessibility: c.a11y,
      usage: c.usage,
    })),
    rules: [
      "Use semantic color tokens (var(--…)) — never hardcoded hex.",
      "Spacing must come from the spacing scale.",
      "Use the Button component for actions; never an interactive <div>.",
      "Every image needs alt text; colour is never the only signal.",
    ],
  };
}
