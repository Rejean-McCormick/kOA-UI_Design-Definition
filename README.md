# kOA UI Design Definition — Facet

**Official selected visual design · Facet 0.8.0 · Ambient Futurism**

One visual identity. Multiple systems. Context-aware interfaces.

Facet is the design selected by the repository owner on 2026-12-06. It replaces the earlier visual candidates as the reference for new designs and migrations. The selected reference is the authored v0.8.0 interface, not a combination of the experimental variants.

- **Material Intelligence:** ceramic mineral surfaces, graphite, confined optical material and neutral shadows.
- **Semantic Purity:** meaningful information, explicit graph relations and context-driven interaction.
- **Architectural Calm:** measured type, generous but disciplined spacing, selective asymmetric geometry and restrained teal accents.

The brand is always `#1E6864`. Companion color values and their Kin City mapping status are unchanged: all five assignments remain proposed pending independent verification and approval. Visual-design selection is not a color-mapping approval, release-tag authorization, or consumer deployment. The preview mark and optical sculpture remain provisional assets; the approved design does not establish a new official logo.

## Release 0.9.0 — shared implementation and documentation

The approved Facet 0.8.0 visual reference is unchanged. [Shared style families](docs/shared-style-families.md) define central reuse and [Facet Documentation](docs/facet-documentation.md) defines the Wiki-to-Pages pipeline. `registry/style-profiles.json` binds each reviewed context to shared implementation families and existing appearance scopes; no duplicate palettes. The supplied context contains 65 repository directories, of which selected interfaces have been assessed; no exhaustive manifest audit is claimed.

[Local documentation preview](documentation/preview/index.html) · [GitHub Wiki](https://github.com/Rejean-McCormick/kOA-UI_Design-Definition/wiki) · [Publication setup](docs/facet-documentation.md). The public Pages link will be activated after first confirmed deployment.

## Release 0.9.4 — shared workspaces

[Ant Design workspace adoption](docs/antd-workspace-adoption.md) defines the common Konnaxion and Koali Spaces source integration. Build and runtime qualification remain local gates.

## Start here

Requires Node.js 20+; no npm dependencies are required for the core. The optional documentation engine uses Python and pinned requirements.

```sh
npm run build
npm run validate
npm run check
npm test
npm run lab
```

Open **http://127.0.0.1:8080/reference/facet/** (the server root also opens Facet). The reference supports five application contexts, light and dark, responsive layouts, search, reading, object selection, and graph/list projections. No visual configuration is required. The reference is a standalone UI with illustrative content, not an installed copy of any consumer application.

| Entry point | Status | Purpose |
| --- | --- | --- |
| [Facet reference](reference/facet/index.html) | **Selected / official** | Executable visual specification |
| [Facet specification](docs/facet-design.md) | **Normative** | Design decisions and adoption contract |
| [Selection record](design-selection.json) | **Selected / official** | Decision, source and remaining gates |
| [Reference screenshots](reference/facet/screenshots/README.md) | Evidence | Original approved candidate captures |
| [Design Lab](labs/index.html) | Research only | Five application labs and six workshops |
| [Historical alternatives](labs/archive/index.html) | Superseded / research only | Original Prism, Atlas, Aura, Quiet, Clean, Architectural, Editorial, Console, Gallery, Flat and earlier UI |
| [Compatibility showcase](showcase/index.html) | Legacy | v0.5 component contracts for existing consumers |

## Authority and repository map

| Path | Purpose |
| --- | --- |
| `registry/appearance.json` | Sole editable color and shared appearance-token authority; selected Facet neutrals |
| `dist/` | Deterministically generated CSS, JSON, SCSS and JS; do not edit |
| `components/facet.css` | Selected reference layout and component styling |
| `reference/facet/` | Selected runnable HTML/JS, illustrative content, evidence |
| `components/reference.css`, `adapters/` | Backward-compatible reference contracts and framework recipes; not the selected visual reference |
| `registry/technologies.json` | Separate technology policy/evidence registry (59 technologies, 9 profiles) |
| `docs/` | Normative design, integration, rendering, quality and governance |
| `labs/` | Experimental and historical material, never a competing normative design |
| `tests/` | Appearance, technology, semantic integrity and design selection checks |

### Consume Facet

Use a pinned copy of the generated appearance artifacts. Load `dist/tokens.css` and implement the components using the [Facet specification](docs/facet-design.md) and [reference source](components/facet.css). The reference stylesheet is a standalone-document layout, with global selectors; adapt/scoped-port it to existing apps instead of blindly importing it over legacy styles. Existing adapters and CSS exports remain available for compatibility, but are not sufficient to claim Facet visual conformance. Native applications use the same tokens, not browser CSS.

Scope existing systems using `data-koa-system`; use `data-koa-theme="light"` or `dark` on the themed document or application context. HomePage, Kor and Konnaxion do not acquire companion entries merely because they host an interface. Kor stays completely outside the palette registry. The design applies across the ecosystem, while application profiles and verified stack constraints remain separate. HomePage is the first integrated consumer; this release records its successful local production build, not a new application change.

### Chromatic release gate

`npm run validate:release` remains intentionally blocked until every registered companion has a verified Kin City mapping. To approve one, verify its exact HEX and source, record `kinCitySector`, set `status` to `approved`, and regenerate. Do not infer a sector or claim approval from Facet selection. CI continues to enforce this for release tags. No package publication, Git tag, consumer deployment, or licensing decision is implied by this consolidation.

### Specifications

[Facet design](docs/facet-design.md) · [Design language](docs/design-language.md) · [Chromatic system](docs/chromatic-system.md) · [Visual noise governance](docs/visual-noise-governance.md) · [Component contracts](docs/component-contracts.md) · [Application profiles](docs/application-profiles.md) · [Integration](docs/integration.md) · [HomePage](docs/homepage-integration.md) · [Governance](docs/governance.md) · [Quality](docs/quality.md)

[Technology stack](docs/technology-stack.md) · [Technology registry](docs/technology-registry.md) · [Rendering](docs/rendering-architecture.md) · [Motion](docs/motion-architecture.md) · [Spatial UI](docs/spatial-ui-architecture.md) · [Materials](docs/digital-materials.md) · [Progressive enhancement](docs/progressive-enhancement.md)

Research alternatives are retained at their original lab paths and in `labs/archive/`, using frozen historical tokens where required to preserve their original appearance. Do not import research assets as production design contracts. See [Design Lab workflow](labs/README.md).

## 0.9.1 — source-qualified integration staging

[Consumer source review and cohorts](docs/consumer-adoption.md) · [Wiki publication](docs/facet-documentation.md). Facet 0.8.0 remains the sole selected visual identity. Runtime activation and deployment are not implied.

## 0.9.2 — HomePage source integration

See [HomePage integration](docs/homepage-integration.md) and the [adoption record](docs/homepage-facet-adoption.md). The reference visual version remains 0.8.0. Shared assets are regenerated by `scripts/vendor-homepage.py`.

## 0.9.3 — HomePage gateway adoption record

[HomePage Gateway 0.9.3.1 adoption](docs/homepage-facet-adoption.md) is locally build-validated according to the owner-provided transcript. Shared assets remain at 0.9.2 and the selected visual reference remains 0.8.0. No change to colors or shared CSS/React primitives; no re-vendoring is required. The complete visual/runtime audit and Pages publication are pending.
