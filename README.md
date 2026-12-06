# kOA Ambient UI

**One visual identity. Multiple systems. Context-aware interfaces.**

A framework-independent design language for the kOA ecosystem: Ambient Futurism, restrained crystal materiality, architectural geometry, semantic motion and continuous brand presence. Its chromatic model is aligned in principle with Kin City: a common brand color paired with a system-specific companion where applicable.

> Status: v0.4.0 — working reference implementation and proposed design specification. Exact Kin City sector-to-system color mappings have not been verified. No companion color is presented as official. The draft includes a precise proposed companion palette; unassigned systems use the brand-only fallback.

## Scope

Palette scope: Orgo · Ékole · UCKK · Konstellation · Konstellation Light. The separate mobile interface profile remains in the UI documentation. Other independently themed systems can be added to the registry without changing the architecture. This repository owns **appearance contracts only**; it does not own application data, authorization, business logic or user intent. No frontend migration is required.

## Start here

Requires Node.js 20+ for the generator and tests. No npm dependencies or external assets are needed.

```sh
npm run build
npm run validate
npm run check
npm test
```

To explore the interactive reference UI, serve the repository locally:

```sh
npm run preview
# Open http://localhost:8080/examples/
```

Alternatively open `examples/index.html` directly; use the local server if your browser blocks local assets. The preview is a design sandbox, not a running copy of any kOA system.

## The single appearance authority

**Edit only `registry/appearance.json` to change colors.** It contains the fixed ecosystem brand, every system's companion assignment and Kin City reference, both appearance modes, shared semantic colors and foundational tokens. The generated `dist/` files are committed build artifacts, not additional authorities.

For each approved companion assignment, set `companion` to its exact six-digit hex value, set `kinCitySector` to the verified sector identifier/reference, and change `status` to `approved`. Use `proposed` with a companion HEX and a null sector for previewable draft colors. Use `pending` with both values null for an unassigned system. Pending systems resolve generic companion tokens to the brand for component compatibility. Konstellation and Konstellation Light have separate registry entries; identical companion assignments are allowed if approved.

Run `npm run build` after a change. `npm run check` rejects stale outputs. `npm run validate:release` rejects all unapproved mappings. The default CI permits draft iteration but release tags require approval of all registered mappings.

## Repository map

| Path | Purpose |
| --- | --- |
| `registry/appearance.json` | Canonical palette, system registry, tokens |
| `scripts/build.mjs` | Deterministic generator, validation and contrast checks |
| `dist/` | Generated CSS, SCSS, JSON and JS artifacts |
| `adapters/primitives.css` | Portable reference materials, controls, motion and focus |
| `adapters/antd.mjs` | Ant Design 5 configuration factory |
| `docs/design-language.md` | Normative visual and behavioral principles |
| `docs/application-profiles.md` | Six application profiles and technology opportunities |
| `docs/integration.md` | Integration contracts and framework recipes |
| `docs/governance.md` | Ownership, versioning and rollout |
| `docs/quality.md` | Accessibility, performance and acceptance criteria |
| `examples/` | Interactive browser reference |
| `tests/` | Automated registry, contrast, generation and adapter tests |

## UI technology architecture

`registry/technologies.json` is the single technology policy registry: reported/inferred application stacks are separate from core, recommended, optional and experimental technology policies. The generated `dist/technology-catalog.md` and `dist/technologies.json` are read-only artifacts. No additional frontend runtime dependencies are installed by this release.

| Specification | Purpose |
| --- | --- |
| [Technology stack](docs/technology-stack.md) | Application baseline, verification and adoption priorities |
| [Technology registry](docs/technology-registry.md) | Policy and evidence rules; generated catalog |
| [Rendering architecture](docs/rendering-architecture.md) | DOM, SVG, Canvas, workers and GPU selection |
| [Motion architecture](docs/motion-architecture.md) | Semantic transitions, interruption and accessibility |
| [Spatial UI architecture](docs/spatial-ui-architecture.md) | Contextual surfaces and projection identity |
| [Digital materials](docs/digital-materials.md) | Crystal, mineral, raised and luminous surfaces |
| [Progressive enhancement](docs/progressive-enhancement.md) | Capability levels, performance and rollout gates |
| [Technology adoption record](templates/technology-adoption.md) | Consumer evidence, approval and rollback |

## Consume the design system

Load `dist/tokens.css` followed by `adapters/primitives.css` (optional reference components). Set the application identity and appearance on its root, for example:

```html
<main class="koa-ui" data-koa-system="orgo" data-koa-theme="dark">
  <section class="koa-panel koa-shell">
    <h1>Operations</h1>
    <button class="koa-button koa-primary">Open work item</button>
    <button class="koa-button koa-companion">Explore context</button>
  </section>
</main>
```

Use the generated JSON or JS module for non-CSS consumers. The reference package is private by default; adopt it through a pinned Git revision, vendored release artifacts or an internal package. Publication and licensing are deliberately left to the repository owner. No license has been assigned in this starter.

## Read next

[Design language](docs/design-language.md) · [Application profiles](docs/application-profiles.md) · [Integration](docs/integration.md) · [Governance](docs/governance.md) · [Quality gate](docs/quality.md)

See [Chromatic System](docs/chromatic-system.md) for exact palette roles and usage.
