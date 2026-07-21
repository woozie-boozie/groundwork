# Groundwork

A small, deployable **design system with an AI layer** — tokens, semantic
components, and accessibility rules expressed as data, so the same source of
truth drives the UI, a machine-readable manifest, an AI composer, and a linter.

The idea: a design system should be legible to **both people and machines**.
When the thing assembling a UI is increasingly an agent, the system needs to be
consumable as data, and every output needs to be checkable against it.

## What's in it

- **Tokens** — colour, spacing, radius and type as named semantic tokens. Flip
  the theme and every component re-skins from the same tokens; nothing hardcodes
  a colour.
- **Components** — semantic components (`Button`, `Badge`, `Input`, `Alert`,
  `Card`) built from tokens, each documented with props, usage and an
  accessibility contract.
- **Accessibility** — WCAG contrast is checked automatically on every component
  variant. It's a build-time property, not an afterthought.
- **AI Studio**
  - **Compose** — describe a UI in plain English and get a composition built
    *only* from in-system components and tokens.
  - **Lint** — paste a snippet and a **deterministic** linter flags anything
    off-system (hardcoded colours, off-scale spacing, non-semantic components,
    missing alt text). The rules decide what's a violation; the AI layer only
    explains and suggests — it never overrules them.
- **Adoption** — the metrics that tell you a design system is working: adoption,
  token coverage, WCAG pass rate, and off-system usage trending down.

## For AI consumers

The whole system is published as one machine-readable manifest so an agent can
build against it:

- `GET  /api/manifest` — tokens, component contracts and rules as JSON
- `GET  /api/tokens` · `GET /api/components` · `GET /api/adoption`
- `POST /api/lint` — `{ code }` → violations
- `POST /api/compose` — `{ prompt }` → an in-system composition

```bash
curl -s -X POST localhost:3000/api/lint \
  -H 'content-type: application/json' \
  -d '{"code":"<button style=\"color:#123456;padding:15px\">Go</button>"}'
# → flags no-hardcoded-color, off-scale-spacing, use-button-component
```

## Stack

Next.js (App Router) + TypeScript + React + Tailwind. The composer uses the
Anthropic SDK when `ANTHROPIC_API_KEY` is set, and falls back to a deterministic
composer otherwise. No database — the system is defined as data.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Built by Akhil Madan · [keedastudios.com](https://keedastudios.com)
