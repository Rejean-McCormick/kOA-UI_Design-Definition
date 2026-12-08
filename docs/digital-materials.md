# Digital materials

Material appearance is derived from the shared appearance authority. Never add product-specific UI HEX values in shaders, styles, templates or vector assets. Illustrative artwork pigments may be defined within the artwork when they do not define UI roles or a new palette. Use role-based tokens and generated foreground colors, not arbitrary local palettes. Color effects may derive from tokens but do not create a new identity. Companion colors remain proposed until Kin City mapping approval.

| Material | Functional use | Baseline | Optional enhancement |
| --- | --- | --- | --- |
| Mineral | Canvas, reading and data surfaces | Opaque theme canvas/surface | Fine geometric edge |
| Crystal | Contextual panels and temporary tools | Opaque crystal tint | Bounded backdrop-filter, token-based translucency |
| Raised | Focused work, modal and layer distinction | Opaque raised surface + border | Shared elevation shadow |
| Luminous | Active state and confirmed focus | Explicit icon/text/border | Localized token-derived light |

Use the selected [Facet material roles](facet-design.md) first. Earlier materials and optical studies are research or compatibility references, not mandatory enhancements. A crystal layer should never make long text dependent on an unpredictable backdrop. Render focus above decorative masks, and use a solid border/control contrast where necessary. In opaque mode or unsupported browsers use the base tint. In forced colors let the platform choose usable system colors. No shader is required for crystal appearance.

## Advanced effects

OKLCH and color-mix are optional derived visual effects; guard support and gamut. Gradients, masks and clip-path can create architectural facets without additional artwork. Localized refraction and procedural lighting can be prototyped in WebGL/WebGPU only for a bounded specialized surface, not the shell. Pass centrally resolved colors as shader uniforms. Always provide solid 2D equivalents; benchmark memory, paint and contrast on actual backgrounds.

## Typography

Keep the system font baseline. A licensed variable font can be introduced after measuring readability and loading cost; use a fallback stack and avoid layout shifts. Data labels and numeric alignment matter more than ornamental typography. Do not distribute fonts without appropriate rights.

Acceptance: actual composited contrast on light/dark, all states and representative backgrounds; keyboard focus visible; no flicker on theme switch; reduced-transparency and forced-color checks; no global blur or constant GPU lighting.
