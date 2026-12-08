# Material Intelligence — six interactive workshops, v0.7.0

Open `/labs/workshops/` through `npm run lab`. No package install or external assets are required. The local server is loopback-only. Each subfolder has its own entry point; all use the same harness. The five application labs and v0.6.2 composition studio remain available. This is an experimental supplement, not a redesign of initkoa.org or any other consumer.

| Study | Controlled comparisons | Adjustable variables |
|---|---|---|
| Material | Mineral ceramic, optical crystal, smoked crystal, satin titanium | Light direction and intensity; optional GPU / CPU optical mode and roughness |
| Lighting | Flat, content, floating tool, overlay | Direction, light intensity, neutral shadow strength |
| Typography | 40/16/12, 34/16/13 and 30/16/14 px default title/body/metadata | Body size, title weight, line spacing |
| Geometry | Precision, selective bevel, soft junction | Base radius and internal spacing |
| Semantic graph | Layered and branch projections of the same synthetic triples | Visible objects, emphasis, keyboard or pointer selection |
| Interaction | Inline and elevated contextual inspector | Selection, open/close, one-shot duration, motion enabled/disabled |

Theme, grayscale and opaque toggles are shared. Review decisions and settings persist across tabs during the session; export a JSON snapshot containing all six studies and notes. Reload resets experiments except theme. Reset applies to the active study only. The main interface and specimen text use a compact hierarchy; the specimens use neutral experimental tones and the centrally imported brand. The CSS examples are visual studies, not exact optical simulations. The optional WebGL 1 shader uses a rounded solid, neutral environment, direct illumination, specular reflection and approximate transmitted environment. It is **not** a physically accurate renderer, is not continuously animated, and falls back to an on-demand Canvas 2D software approximation when WebGL is unavailable. CSS is used if both renderers fail or opaque mode is selected. Roughness only affects optical mode. Up to four shader contexts are created lazily and released when specimens are replaced. The CPU and GPU implementations use related but not pixel-identical shading models. No network, external textures or backend.

Graphs use a fixed illustrative model with stable IDs and two explicit triples. Projection curves are derived only from those triples. The isolated note is not linked. Filtering removes objects and their incident edges; it never generates a new edge. The labels and legend describe sample relations only, not real product architecture.

See `../../docs/visual-noise-governance.md` for the proposed promotion policy. Canonical appearance tokens, technology evidence and release gate remain unchanged.
