# Legacy universal component contracts (v0.5)

**Status: compatibility reference only.** The selected visual design is [Facet 0.8.0](facet-design.md). The class names and adapters below remain available for existing consumers; do not interpret the old brand rail, material treatments or showcase as the normative Facet composition.

All applications share one visual and interaction language. A public gateway, operational workspace, mobile host and cognitive explorer differ in information architecture, not styling identity. HomePage is the first integration candidate, not a separate aesthetic or palette entry. Kor remains outside the chromatic registry.

## Signature

- Brand rail: 3–4 px of the permanent brand at structural entry points. A short rail on a system-scoped card may use its registered companion.
- Mineral surfaces: solid, tokenized, panel radius; one smaller upper corner on reference cards and contextual panels.
- Crystal: limited to navigation, inspectors and transient context, with opaque fallback and readable solid content when necessary.
- Typography: shared system sans and mono tokens. No mandatory serif or decorative landing-page exception.
- Motion: 120/220/360 ms existing tokens, semantic state change only, reduced-motion fallback.
- Icons: consistent line icon vocabulary (Lucide where available); native equivalents in other renderers. Decorative icons hidden from assistive technology.

| Contract | Classes | States / semantics |
|---|---|---|
| Navigation | `koa-shell-bar`, `koa-nav-link` | native link, aria-current, keyboard focus |
| Surface | `koa-mineral`, `koa-crystal koa-context-panel` | opaque fallback; context has a label |
| Card | `koa-reference-card` | heading, descriptive link; no nested interactive link |
| Action | `koa-button`, `koa-primary`, `koa-ghost` | hover, pressed, focus, disabled |
| Input | `koa-control-label`, `koa-input` | visible label, required/error messaging |
| Filters | `koa-tabs` | native buttons, aria-pressed; not ARIA tabs unless implementing tab behavior |
| Dialog/search | `koa-dialog` | native dialog showModal, labelled, escape, return focus |
| Table | `koa-table-wrap`, `koa-table` | semantic headers, horizontally scrollable region |
| Reading | `koa-reading-surface` | accessible headings and links, bounded line length |
| Layout | `koa-grid`, `koa-action-row` | responsive reflow, no fixed viewport dependence |

Load generated tokens, primitives and reference CSS in that order. `showcase/index.html` is the runnable historical compatibility reference. For new design work use `reference/facet/index.html`. React and Svelte adapters are starter source examples, and the Moodle Mustache example must be integrated using the consumer's theme. Native mobile and desktop implementations use the same semantic tokens rather than importing browser CSS. No additional runtime dependency is required for the base contracts.

## Acceptance

Compare representative screens in both themes, at mobile and desktop widths, with color removed and with motion/transparency reduced. Check focus, keyboard operation, contrast, and content integrity. The reference CSS is not proof of conformance for any consumer. Do not introduce a separate landing-page style to imitate a brand campaign.
