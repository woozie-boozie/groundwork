// The component catalog — metadata consumed by the gallery, the machine
// manifest, and the AI composer. Each variant declares the token pair it
// renders with, so accessibility can be checked automatically.

export interface Variant {
  name: string;
  className: string;
  // token pair used for the automated contrast check (light-theme values)
  fg: string;
  bg: string;
  large?: boolean;
}

export interface ComponentDef {
  name: string;
  slug: string;
  summary: string;
  props: { name: string; type: string; description: string }[];
  a11y: string[];
  variants: Variant[];
  adoption: number; // 0..1, share of product surfaces using it
  usage: string;
}

export const COMPONENTS: ComponentDef[] = [
  {
    name: "Button",
    slug: "button",
    summary: "A single, unambiguous action. Primary for the main action, secondary and ghost for the rest.",
    props: [
      { name: "variant", type: '"primary" | "secondary" | "ghost"', description: "Visual weight." },
      { name: "disabled", type: "boolean", description: "Non-interactive state." },
    ],
    a11y: ["Uses a native <button>", "Focus ring via --accent", "Label must be descriptive, not 'click here'"],
    variants: [
      { name: "primary", className: "gw-btn gw-btn-primary", fg: "#ffffff", bg: "#0f766e" },
      { name: "secondary", className: "gw-btn gw-btn-secondary", fg: "#0f172a", bg: "#ffffff" },
      { name: "ghost", className: "gw-btn gw-btn-ghost", fg: "#115e59", bg: "#f6f7f9" },
    ],
    adoption: 0.98,
    usage: `<button class="gw-btn gw-btn-primary">Save changes</button>`,
  },
  {
    name: "Badge",
    slug: "badge",
    summary: "A compact status or category label. Never interactive.",
    props: [
      { name: "tone", type: '"neutral" | "accent" | "success" | "warning" | "danger"', description: "Semantic meaning." },
    ],
    a11y: ["Colour is never the only signal — pair with text", "Meets 4.5:1 against its own background"],
    variants: [
      { name: "neutral", className: "gw-badge gw-badge-neutral", fg: "#475569", bg: "#eef1f5" },
      { name: "accent", className: "gw-badge gw-badge-accent", fg: "#115e59", bg: "#ccfbf1" },
      { name: "success", className: "gw-badge gw-badge-success", fg: "#166534", bg: "#dcf6e3" },
      { name: "warning", className: "gw-badge gw-badge-warning", fg: "#854d0e", bg: "#fbeed2" },
      { name: "danger", className: "gw-badge gw-badge-danger", fg: "#991b1b", bg: "#fbe1e1" },
    ],
    adoption: 0.86,
    usage: `<span class="gw-badge gw-badge-success"><span class="dot"></span>Live</span>`,
  },
  {
    name: "Input",
    slug: "input",
    summary: "A single-line text field with a visible focus ring.",
    props: [
      { name: "placeholder", type: "string", description: "Hint text — never a replacement for a label." },
      { name: "invalid", type: "boolean", description: "Error state, paired with a message." },
    ],
    a11y: ["Always has an associated <label>", "Focus ring meets 3:1 against adjacent colours", "Placeholder is not the label"],
    variants: [{ name: "default", className: "gw-input", fg: "#0f172a", bg: "#ffffff" }],
    adoption: 0.74,
    usage: `<label class="gw-field">Email<input class="gw-input" placeholder="you@example.com" /></label>`,
  },
  {
    name: "Alert",
    slug: "alert",
    summary: "An inline, contextual message. Use tone to match severity.",
    props: [{ name: "tone", type: '"info" | "warning" | "danger"', description: "Severity." }],
    a11y: ["role='status' for info, role='alert' for danger", "Icon is decorative (aria-hidden)"],
    variants: [
      { name: "info", className: "gw-alert gw-alert-info", fg: "#115e59", bg: "#ccfbf1" },
      { name: "warning", className: "gw-alert gw-alert-warning", fg: "#854d0e", bg: "#fbeed2" },
      { name: "danger", className: "gw-alert gw-alert-danger", fg: "#991b1b", bg: "#fbe1e1" },
    ],
    adoption: 0.61,
    usage: `<div class="gw-alert gw-alert-info" role="status">Saved.</div>`,
  },
  {
    name: "Card",
    slug: "card",
    summary: "A surface that groups related content. The base container of most layouts.",
    props: [],
    a11y: ["No inherent semantics — add a heading and landmark where relevant"],
    variants: [{ name: "default", className: "gw-card", fg: "#0f172a", bg: "#ffffff" }],
    adoption: 0.92,
    usage: `<div class="gw-card" style="padding:16px">…</div>`,
  },
];

export function componentBySlug(slug: string) {
  return COMPONENTS.find((c) => c.slug === slug);
}
