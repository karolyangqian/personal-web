---
name: paper-to-diagram
description: Translates a research paper or robotics project note in /docs/source-material/ into a technically accurate, minimalist interactive diagram matching visual-grammar.md. Use this skill when designing, proposing, or implementing any hero or project diagram.
---

# Paper-to-Diagram Workflow

Follow these steps strictly in order when invoked on a source file in `/docs/source-material/`:

## 1. Extract the Core Mechanism (No Code)
- Read the specified source file in `/docs/source-material/` and verify every entity against it.
- State the **single most important intuition** of the work in 1–2 plain sentences.
- List the exact mathematical/physical objects to represent (inputs, operators, latent/state spaces, constraints, outputs). Flag anything ambiguous or missing.

## 2. Propose 2 Minimalist Visual Encodings
For each option, specify:
- **Geometry mapping:** What each primitive (point cloud, translucent plane, wireframe, vector field, spline, matrix slice) represents mathematically.
- **International Orange target (`#E04600`):** The *single* quantity, vector, or path highlighted in International Orange.
- **Plain-mono labels:** Exact bracket-free uppercase labels (following `visual-grammar.md`).
- **Interaction / motion:** One subtle, physically meaningful interaction (hover inspection, scrub parameter, perturbation, or state toggle) plus the static `prefers-reduced-motion` state.
- **Weakness check:** Explicitly identify where the visual metaphor simplifies or could mislead an expert reviewer.

## 3. Gate — Wait for User Approval
- Do **not** write any SVG, Canvas, Three.js, or React component code until the user selects and refines one option.

## 4. Implement & Verify
- Build the approved component as a React island matching `.agents/rules/visual-grammar.md` and `.agents/rules/design-system.md`.
- Mount it into the corresponding Astro diagram slot with lazy hydration (`client:visible` for below-the-fold; `client:load` only if hero interaction must be immediate).
- Verify in the browser at both **desktop (`1440×900`)** and **mobile (`390×844`)**:
  - Zero horizontal overflow.
  - No clipped or overlapping labels.
  - Consistent `1px`–`1.5px` stroke weight (`vector-effect="non-scaling-stroke"`).
  - Exactly one International Orange semantic target; zero brackets.
  - Accessible `<figure>`, `<figcaption>`, and `aria-label`.
