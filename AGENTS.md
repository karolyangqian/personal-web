# Project Instructions — Personal Research & Portfolio Website

## Overview
Editorial, hairline-grid personal portfolio and research website built for fast static loading and precise, minimalist interactive diagrams.

- **Stack:** Astro (static-first, zero JS by default) + Tailwind CSS + MDX + React islands (`@astrojs/react`) strictly for interactive diagrams.
- **Target audience:** Master's/PhD advisors, research collaborators, and embodied AI / robotics engineering teams.

## Non-Negotiable Constraints
1. **Truth & provenance:** Never invent URLs, affiliations, publications, venues, metrics, or citations. Pull all personal data and links strictly from `/docs/source-material/`. Mark missing values clearly as `TBD`.
2. **Aesthetic discipline:** Follow `.agents/rules/design-system.md` on all UI/layout/style files. Zero drop shadows, gradients, neon colors, card boxes, or fake telemetry brackets (`[...]`).
3. **Diagram workflow:** Follow `.agents/rules/visual-grammar.md` and use the `paper-to-diagram` skill (`.agents/skills/paper-to-diagram/SKILL.md`) before writing any custom scientific SVG, Canvas, or 3D diagram. Never implement a diagram without user approval of its conceptual encoding first.
4. **Performance:** Keep content pages static HTML/CSS. Hydrate React diagram islands lazily (`client:visible` or `client:idle`), reserving `client:load` only for the above-the-fold hero diagram if interactive on first paint.
5. **References:** Desktop and mobile layout references live at `/docs/references/hero-desktop.jpg` and `/docs/references/hero-mobile.jpg`. Match their structural discipline (hairlines, whitespace, asymmetric split, calm contrast), not their placeholder names or bracketed props.

## Workspace Map
- `/docs/references/` — Visual layout mockups (`hero-desktop.jpg`, `hero-mobile.jpg`).
- `/docs/source-material/` — Verified bio, links, CV, and concise paper/project notes.
- `/.agents/rules/` — Locked design-system and scientific visual-grammar rules.
- `/.agents/skills/paper-to-diagram/` — Repeatable paper-to-visual design workflow.
