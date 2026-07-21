// The design tokens, as structured data — the machine-readable source of
// truth that both the UI and any consumer (human or AI) reads from.

export interface ColorToken {
  name: string; // css var name, e.g. --accent
  label: string;
  light: string;
  dark: string;
  description: string;
}

export const COLOR_TOKENS: ColorToken[] = [
  { name: "--bg", label: "Background", light: "#f6f7f9", dark: "#0b1220", description: "App canvas." },
  { name: "--surface", label: "Surface", light: "#ffffff", dark: "#111a2b", description: "Cards, panels, inputs." },
  { name: "--surface-2", label: "Surface / raised", light: "#f1f4f7", dark: "#1a2438", description: "Subtle fills, hover states." },
  { name: "--fg", label: "Foreground", light: "#0f172a", dark: "#e8edf5", description: "Primary text." },
  { name: "--fg-muted", label: "Foreground / muted", light: "#64748b", dark: "#93a0b5", description: "Secondary text, captions." },
  { name: "--border", label: "Border", light: "#e2e8f0", dark: "#24304a", description: "Hairlines, dividers." },
  { name: "--accent", label: "Accent", light: "#0f766e", dark: "#2dd4bf", description: "Primary actions, focus." },
  { name: "--accent-fg", label: "Accent / on-accent", light: "#ffffff", dark: "#04211d", description: "Text on accent surfaces." },
  { name: "--accent-soft", label: "Accent / soft", light: "#ccfbf1", dark: "#123a36", description: "Tinted accent backgrounds." },
  { name: "--accent-ink", label: "Accent / ink", light: "#115e59", dark: "#99f6e4", description: "Accent text on soft/neutral." },
  { name: "--success", label: "Success", light: "#16a34a", dark: "#22c55e", description: "Positive status." },
  { name: "--warning", label: "Warning", light: "#d97706", dark: "#f59e0b", description: "Caution status." },
  { name: "--danger", label: "Danger", light: "#dc2626", dark: "#f87171", description: "Errors, destructive." },
];

export interface ScaleToken {
  name: string;
  value: string;
}

export const SPACING: ScaleToken[] = [
  { name: "--space-1", value: "4px" },
  { name: "--space-2", value: "8px" },
  { name: "--space-3", value: "12px" },
  { name: "--space-4", value: "16px" },
  { name: "--space-5", value: "24px" },
  { name: "--space-6", value: "32px" },
  { name: "--space-8", value: "48px" },
];

export const RADIUS: ScaleToken[] = [
  { name: "--radius-sm", value: "6px" },
  { name: "--radius-md", value: "10px" },
  { name: "--radius-lg", value: "14px" },
  { name: "--radius-full", value: "999px" },
];

export const TYPE_SCALE: { name: string; size: string; weight: string; use: string }[] = [
  { name: "display", size: "30px", weight: "800", use: "Page titles" },
  { name: "heading", size: "18px", weight: "700", use: "Section headings" },
  { name: "body", size: "14px", weight: "400", use: "Body copy" },
  { name: "caption", size: "12px", weight: "500", use: "Captions, labels" },
];

// The allowed spacing values, used by the linter to flag off-scale px.
export const SPACING_PX = SPACING.map((s) => parseInt(s.value, 10));

// Hex values that are "in-system" (a linter that sees a raw hex checks here).
export const SYSTEM_HEXES = new Set(
  COLOR_TOKENS.flatMap((t) => [t.light.toLowerCase(), t.dark.toLowerCase()]),
);
