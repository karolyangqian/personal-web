---
trigger: glob
globs: "**/*.{astro,css,tsx,jsx,ts,html,mdx}"
description: Strict visual design tokens, typography pairing, and hairline layout rules for the portfolio.
---

# Design System Rules

## Palette (WCAG-checked)
- **Canvas:** `#F7F7F5` (warm off-white)
- **Primary ink:** `#141413` (deep charcoal — body text, headings, active links)
- **Muted text ink:** `#6E6E6A` (technical metadata, captions, subtitles — ~4.8:1 contrast on `#F7F7F5`, safe for normal text)
- **Linework-only gray:** `#7A7A75` (diagram strokes and purely decorative rules — NOT for body/small text)
- **Structural hairline:** `#E4E4DF` (`1px solid` grid divisions, nav rule, row separators)
- **Single semantic accent:** `#E04600` (International Orange — reserved strictly for the primary active/learned element inside diagrams, vectors, and visible focus rings; use `#B83800` if an accent-colored small text label is needed for WCAG AA contrast on `#F7F7F5`)

## Typography
- **Display & editorial serif (`--font-serif`):** `Newsreader`, fallback `Georgia, serif`. Used for the hero headline, page titles, section titles, and selected editorial italics. Tight tracking (`-0.025em`), crisp leading (`1.06`–`1.15`).
- **Default body & UI sans-serif (`--font-sans`):** `Instrument Sans`, fallback `system-ui, -apple-system, sans-serif`. Used for default body prose, navigation, links, buttons, descriptions, and general text.
- **Technical monospace (`--font-mono`):** `IBM Plex Mono`, fallback `ui-monospace, monospace`. Used strictly for real metadata (dates, venues, arXiv IDs, figure indices, equation labels, diagram annotations).
- **Load fonts efficiently:** Self-host via `@fontsource/newsreader`, `@fontsource/instrument-sans`, and `@fontsource/ibm-plex-mono` with `font-display: swap`. Avoid blocking external font requests.

## Structural Layout Grammar
- **Header (Desktop & Mobile):** Full-width top bar separated from content by a `1px solid #E4E4DF` horizontal hairline.
  - Desktop: 3-zone alignment — identity left, navigation centered, primary action/contact right.
  - Mobile: identity left, minimal two-line menu toggle right, opening a clean hairline-divided vertical drawer.
- **Hero:**
  - Desktop (`>= 1024px`): Asymmetric 2-column split — approximately `38% / 62%` (`grid-template-columns: minmax(0, 2fr) minmax(0, 3fr)`), separated by a `1px solid #E4E4DF` vertical hairline. Left column holds concise serif headline, Work Sans intro, and arrow links (`→`). Right column holds generous whitespace around the interactive diagram.
  - Mobile (`< 1024px`): Single-column vertical stack with a `1px solid #E4E4DF` horizontal hairline separating copy from the diagram.
- **Below-the-fold sections (Publications, Projects, Notes, Footer):**
  - Stay in the same hairline-only editorial grammar: rows separated by `1px solid #E4E4DF` horizontal rules, subtle hover state (ink shift or thin underline), generous vertical padding.
  - No boxed cards, no rounded pill containers, no colored background bands.
  - Long-form project/paper write-ups use a comfortable reading measure (`60ch`–`68ch`).

## Hard Bans
- **No brackets anywhere for styling:** Drop all `[...]` brackets on telemetry, section labels, metadata, and diagram annotations. Use plain uppercase monospace with letter-spacing (e.g., `RAW OBSERVATIONS`, `01` followed by whitespace and `CORE RESEARCH`, `2026`).
- **No em dashes (`—`) or middots (`·`) as decorative separators:** Separate index numbers, navigation links, metadata tokens, and skill items purely with whitespace, column layout, or natural punctuation (commas, colons, periods). Keep en dashes (`–`) strictly for real numeric/date ranges (e.g., `2026–2027`, `86–168 ms`).
- **No fake telemetry or sci-fi filler** (no `T_0 // T+1`, fake coordinates, or decorative system statuses).
- **No drop shadows, blurs, glows, gradients, or neon colors.**
- **No unverified content:** Never invent links, metrics, dates, citations, or affiliations missing from `/docs/source-material/`.
- **Accessibility:** Maintain visible keyboard focus (`1.5px` `#E04600` outline with offset), semantic landmarks, and `prefers-reduced-motion` compliance.
