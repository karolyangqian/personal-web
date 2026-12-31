---
trigger: model_decision
description: Visual, mathematical, accessibility, and engineering rules whenever designing or coding scientific diagrams, SVGs, Canvas, or orthographic 3D components.
---

# Scientific Visual Grammar

## Aesthetic & Projection
- **Projection:** Orthographic or isometric only. Never use dramatic perspective cameras.
- **Linework:** Crisp `1px`–`1.5px` strokes in muted charcoal/gray (`#7A7A75` to `#141413`). Use `vector-effect="non-scaling-stroke"` on responsive SVGs so stroke weights remain visually consistent across desktop (`1440px`) and mobile (`390px`).
- **Planes & surfaces:** Subtle translucent planes (`rgba(20, 20, 19, 0.04)` with a `1px solid rgba(20, 20, 19, 0.16)` border) are allowed to depict encoders, filters, projections, or operators. No gradients, blurs, or drop shadows.
- **Typography inside diagrams:** Plain uppercase `IBM Plex Mono` (`#6E6E6A` for secondary labels, `#141413` for key terms). **No square brackets (`[...]`)** around labels.
- **Semantic color rule:** International Orange (`#E04600`; `#B83800` for small accent text if ever needed) is strictly reserved for **ONE conceptual target per diagram**—the primary learned/predicted quantity, control vector, safety boundary, or active path. Everything else stays grayscale.

## Technical Accuracy
- Every node, arrow, plane, point cloud, and label must correspond to a real mathematical or physical object from `/docs/source-material/`.
- No decorative rays, filler axes, fake telemetry, or misleading metaphors (e.g., do not depict latent representation learning as literal optical pinhole focusing unless explicitly labeled as an abstraction and approved).

## Engineering & Performance
- **Default implementation:** Inline interactive SVG inside a React island (Astro `client:visible` or `client:idle`). Use HTML5 Canvas (with `devicePixelRatio` scaling) only for high-density particle/field visuals where SVG DOM count hurts performance. Use orthographic Three.js/R3F only if true 3D rotation adds conceptual clarity.
- **Motion:** Keep animations subtle, deterministic, and physically meaningful. Respect `prefers-reduced-motion: reduce` by rendering a clear static canonical frame.
- **Accessibility:** Wrap diagrams in `<figure>` with a descriptive `<figcaption>` and provide an `aria-label` or `<title>` on the SVG/Canvas explaining what the diagram shows.
- **Responsiveness:** Diagrams must scale cleanly without clipping, overlapping labels, or forcing horizontal scroll at `390×844` mobile and `1440×900` desktop viewports.
