# Facet — official visual design 0.8.0

**Status: selected and normative visual reference.** Decision: 2026-12-06, owner accepted the authored Facet v0.8.0 design. The selection is recorded in `design-selection.json`. This specification governs new interface design and migration; earlier visual approaches are historical studies. It does not approve the proposed companion mappings, a new logo, a consumer implementation, or a production release tag.

## 1. Reference and scope

The executable reference is `reference/facet/index.html`, styled by `components/facet.css` and driven by `reference/facet/facet.js`. The reference shows initkoa.org (Gateway, Connections, Reading), Konnaxion (Workspace, Discussion), Orgo (Operations, Workflow), Konstellation (Constellation, Index) and Konstellation Light (Focus, Index). Only initkoa is the initial integration target; the other applications are illustrative visual compositions, not feature, backend, permission or stack specifications. Preserve the actual consumer architecture and workflows.

The reference screenshots in `reference/facet/screenshots/` document the accepted v0.8.0 candidate. The approved composition and its typography, geometry and material roles are retained. Do not reinterpret earlier Prism/Atlas/Aura or other studies as parallel themes.

## 2. Visual principles

- Material Intelligence: the neutral plane supports readable opaque surfaces. Optical depth belongs to bounded objects or contextual surfaces, not background fog. A single focal object may be used on a gateway where editorially meaningful.
- Semantic Purity: a graph contains only declared objects and relationships. Visual finish must not be confused with data. No ornamental graph lines, orbit rings, axes or grids; do not invent inferred edges. An axis in a real quantitative chart is allowed only when it encodes a defined quantity. The Kristal sculpture is an illustration, not a graph.
- Architectural Calm: a coherent common shell, consistent alignments, balanced typography and selective material contrast. No decorative green haze, multiple ambient halos, full-screen tinting, recurring ornamental motion or excessive microtype.

## 3. Color and materials

`registry/appearance.json` owns the selected Facet theme values. Use `canvas`, `surface`, `raised`, `text`, `muted`, `line`, `controlLine`, `focus`, `selection`, `crystalTint` and semantic state roles. Additional material roles: `materialTop`, `materialRim`, `specimenBackground`, `specimenText`, `specimenMuted`, `specimenControl`, `specimenActionText`. The graphite specimen is a bounded illustration surface, not another application theme. All standard UI colors derive from the generated tokens. Fixed pigment values within the provisional SVG sculpture are illustrative artwork, not an alternate UI palette.

The brand primary remains #1E6864, with a readable foreground and centrally defined hover/pressed/focus values. Companion accents are restrained, centrally scoped, and still proposed; do not use them to communicate status. No new system scopes have been added. See [Chromatic system](chromatic-system.md) for exact values and the release gate.

| Surface | Role | Treatment |
| --- | --- | --- |
| Canvas | Common environment | Neutral ceramic/graphite plane; no decorative colored glow |
| Paper | Reading, lists, panels, shell | Opaque, stable surface; neutral border and calibrated elevation |
| Raised | Navigation, hover and context | Slight tonal distinction; visible selection and focus |
| Optical specimen | Bounded visual metaphor or specialized context | Graphite backing, confined directional highlights; never required for a primary workflow |

Use the two theme-specific `facetShadow` and `facetFloat` tokens for neutral depth. Keep a common light direction and shadows meaningful to elevation; use lighter separation where an element is not floating. No requirement to run a shader for a normal surface.

## 4. Typography, spacing and geometry

Use `fontUi` (system sans). Mono is reserved for machine identifiers. The reference uses rem-based sizes; the pixel equivalents below assume a 16 px root. Do not reduce the user's text size or prevent zoom. The display clamp is 1.9–2.375 rem (30.4–38 px). The ceiling is an authored baseline, not a restriction on accessibility scaling.

| Role | Selected value |
| --- | --- |
| Display | `facetDisplay`: clamp(1.9rem, 3.3vw, 2.375rem) |
| Page title | `facetTitle`: 1.75rem (28px) |
| Section | `facetSection`: 1.375rem (22px); destination heading 20px, gateway section header 24px |
| Body | `facetBody`: 1rem (16px); lead prose 17px |
| Metadata | `facetMeta`: .875rem (14px); controls typically 14–15px |
| Heading weight | 600 with modest negative tracking; not a large advertising headline |
| Line height | body 1.55; headings about 1.2; lead prose 1.65 |

The selected reference uses a centered 1280px maximum content width, 24px base gap, 18px standard panel radius and 9px action radius. The large gateway has 24px corners with one 8px corner; its specimen has 17px corners with one 3px corner. The shell logo container uses selective asymmetry. Do not repeat bevels everywhere. Dense workspaces may use a smaller gap while preserving the common roles and legibility. The actual reference CSS defines the detailed responsive spacing and breakpoints.

## 5. Component and screen language

| Component | Reference selectors | Contract |
| --- | --- | --- |
| Shell | `.shell`, `.shell-inner`, `.brand`, `.nav-item`, `.shell-actions` | Stable identity and navigation; explicit current view, keyboard focus; provisional preview mark is not a logo asset |
| Action | `.primary`, `.secondary`, `.icon-button` | Teal primary fill, neutral secondary, readable labels, explicit focus/disabled states |
| Destination | `.destination`, `.destinations` | Meaningful destination, icon and description; one main action per card |
| Gateway | `.hero`, `.hero-copy`, `.specimen` | Measured title and coherent editorial hierarchy; an illustration or specimen is optional, not a required template for every page |
| Knowledge / operations | `.object-row`, `.graph-node` and reference workspace markup | Structured items with stable IDs and explicit state; preserve domain semantics |
| Contextual view | Reference inspector and reading markup | Selection persists across graph/list; actual links and labels; no false execution |
| Search | `dialog#search`, `.result-list` | Keyboard access, Escape, focus restoration; context-specific result labels |

Use the reference source as visual evidence, not as a backend or library. Its stylesheet is intended for a dedicated document and includes global selectors. Consumer implementations MUST adapt the same visual roles and scope styling appropriately. Compatibility adapters are migration tools, not alternate normative styles.

## 6. Graphs and interaction

Every edge references a stable source, target and nonempty relation type. Draw only edges whose endpoints exist. Isolated nodes stay isolated. Show relation semantics in a legend or structured list. Graph and list views preserve object identity and selection. No decorative line work can be added to a semantic graph. The reference public gateway links are navigation relationships; they are not system dependencies. The Konstellation examples are illustrative.

Interactions use one-shot semantic state transitions, not continuous decorative animation. Preserve focus and keyboard access, honor reduced motion, and use readable opaque fallbacks. Ensure color is never the only cue. The reference uses short CSS transitions; advanced optics from the labs are optional research and are not part of the selected baseline.

## 7. Governance and adoption

The selected visual direction is official. Only subsequent approved design decisions may supersede it. Alternatives and workshops remain in `labs/` and cannot silently become application themes or production dependencies. The former `/labs/edition/` route redirects to the official reference. Existing consumers remain unchanged until a deliberate integration. Retain real content, routes, permission semantics and state handling; compare representative screenshots in both themes and responsive sizes. Verify actual contrast, focus, zoom, screen-reader access, performance, reduced motion and graph integrity before deploying. Neither a design decision nor passing token tests certifies WCAG compliance.

## 8. Composition without mandatory illustration

Use a meaningful content hierarchy as the focal point when a specimen adds no value. Peer capability cards should use consistent icon scale, typography, spacing and surface roles unless a documented semantic distinction warrants different treatment. Imagery is optional, never an obligation inherited from the selected demonstration. HomePage Gateway 0.9.3.1 is the first consumer example of this rule; its content and route-specific composition remain host-owned. The selected 0.8.0 reference artwork is preserved as historical selection evidence and as a valid visual specimen, not a compulsory homepage image.
