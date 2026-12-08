# Visual Noise Governance — Facet 0.8.0

Status: normative visual constraints for selected Facet 0.8.0. The [Facet specification](facet-design.md) defines the selected details; companion mapping and consumer release gates remain in force.

## Principle

Material Intelligence · Semantic Purity · Architectural Calm. Beauty should emerge from material, proportion, light, spacing and interaction. Aesthetic finishes are allowed when they are coherent and cannot be mistaken for data. The fixed kOA brand comes from the central registry; no new system companion or approved mapping is introduced here.

## Selected rules

| Element | Review rule |
|---|---|
| Background | Neutral mineral plane; no decorative colored halos or background grids. |
| Shadows | Neutral; only for elevation or physical material; one dominant direction. |
| Material | Use two or three complementary materials per interface view; keep text surfaces readable and stable. |
| Optical effects | Restrict to bounded surfaces. Optional and progressively enhanced; provide an opaque fallback. |
| Graphs | Every edge must reference a declared source, target and predicate. Do not draw decorative orbits, axes, grids, or inferred edges. Isolated objects stay isolated. |
| Motion | One-shot transitions that explain an interaction; no persistent ornamental animation. Respect reduced motion. |
| Typography | 16–17 px reference body, 14 px metadata, 28–38 px page/display headings, 14–15 px controls at the default root size. These are design targets, not WCAG font-size requirements or zoom restrictions. Avoid extremes and excessive all-caps microtype. |
| Contrast | Target WCAG 2.2 AA: 4.5:1 for normal text, 3:1 for large text and required non-text UI indicators, subject to applicable criteria/exceptions. Test actual rendered surfaces and all states; token contrast alone does not certify the UI. |
| Color | Brand identity remains #1E6864. Companion values remain centralized and proposed until verified. Selected Facet neutral tones are centralized in the appearance registry; historical research tokens remain non-normative. |

## Effect removal test

For every candidate, turn the effect off. Identify the difference: semantic information, functional distinction, credible material quality, or aesthetic coherence. Reject effects that do not justify the visual attention they consume. Evaluate in grayscale, light/dark, opaque mode, at narrow widths, zoom, and reduced motion. The two graph projections must preserve the same explicit relations. Color and motion must not be the only cues.

## Promotion

Record the study settings, decision and rationale in exported JSON. Compare the candidate against the v0.5 visual audit and composition studies. Promote only after review of actual application contexts, keyboard interaction, performance and contrast. A prototype is not a new canonical appearance contract. Do not import research code into a production application.

## Reference principles

- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/ (contrast, non-text contrast, resize text, motion-related criteria).
- IBM Carbon type sets: https://carbondesignsystem.com/elements/typography/type-sets/ (productive vs expressive typography).
- Apple HIG materials: https://developer.apple.com/design/human-interface-guidelines/materials (materials for hierarchy and context).

The references inform candidate review; this document does not claim compliance with any third-party design system.
