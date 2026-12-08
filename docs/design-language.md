# Ambient Futurism UI — design language

Status: normative principles for selected Facet 0.8.0. [Facet specification](facet-design.md) is the detailed selected visual reference and takes precedence over earlier generic visual guidance. MUST denotes a conformance requirement; SHOULD denotes a preferred default; MAY denotes an optional enhancement.

## 1. Intent

An interface is a calm, responsive working environment rather than a collection of decorative cards. The design makes structure, relationships, system state and relevant actions legible. Futurism comes from continuity, precision, contextual intelligence and controlled digital materiality, not science-fiction decoration.

## 2. Chromatic architecture

- The ecosystem brand MUST be continuously recognizable, including every primary workspace, persistent shell or equivalent identity surface. Primary actions use the brand fill with its approved foreground; dark-mode links and focus can use the centrally defined lighter brand-related tone. Never substitute the companion for the brand.
- A system with a companion MUST obtain it from the central registry. A companion identifies a system or meaningful context, not a success/error/permission/epistemic status. Use companion as a restrained structural or filled accent with the generated on-companion foreground. Arbitrary companion-colored small text and fine lines require explicit contrast review.
- All standard UI colors, including neutral surfaces, status colors and foregrounds, originate from the registry. Bounded illustrative artwork may use its own fixed pigments; they are not UI roles. Local component values reference semantic tokens; derived effects may mix those tokens but must not introduce a new palette authority. Never copy hex literals into consuming application styles.
- Kin City alignment is an approved mapping, not an automatic inference. Its visual vocabulary can inform the interfaces without importing city scenery or ornamental motifs.
- Light and dark modes preserve the same identity, hierarchy and information structure. Color cannot be the only indicator of selection, priority, provenance or status.

## 3. Material system

| Material | Role | Rules |
| --- | --- | --- |
| Mineral | Main work surface | Opaque, stable, readable; default for data-intensive regions |
| Raised | Secondary content | Clear border, minimal shadow; use to distinguish hierarchy |
| Crystal | Contextual overlay | Translucent tint, limited blur, thin border, opaque fallback; readable content gets a stable backing |
| Luminous | Active presence | Restrained, localized light for actual changes, focus or progress; no perpetual glow |

Use at most one live translucent overlay over a given content region by default. Do not blur data tables, long reading surfaces or entire pages. Avoid excessive backdrop blur, neon edges, generic gradients and repeated identical cards. Refraction/shaders are optional specialized enhancements, never a dependency of standard navigation.

## 4. Geometry and typography

- Architectural geometry: aligned baselines, deliberate spacing, soft rectangular forms, consistent radii, geometric SVG only where meaningful. Contemporary Art Deco influence is proportional and structural, not ornamental.
- Prefer a stable work canvas with a shell, primary content and optional inspector. Use responsive grid and container queries to adapt regions without losing reading order.
- Typography is an information hierarchy. Use a readable system sans and mono for machine identifiers. Optional locally hosted variable fonts require a separate approved font decision and license review. No font download required by the reference implementation.
- Use semantic headings, meaningful labels, tabular figures for operational comparisons, and fluid text wrapping. Compact density must never eliminate legibility or required targets.

## 5. Motion and spatial continuity

| Motion class | Default | Purpose |
| --- | --- | --- |
| Fast | token `motionFast` | Button feedback and short state changes |
| Normal | token `motionNormal` | Inspector entry, selection, contextual disclosure |
| Slow | token `motionSlow` | Major view transitions and semantic re-projection |

Use movement to explain relationships, not to demand attention. Preserve object identity across views with stable keys, anchored transitions and explicit selection. Spring motion may be used for direct manipulation with bounded overshoot. No flashing, looping decoration or automatic camera travel. Reduced-motion mode MUST remove nonessential transformations and preserve state changes and focus.

## 6. Contextual interaction

- Keep the shell and essential navigation stable. Reveal secondary tools according to selection, user intent and workflow state, never by silently hiding essential controls.
- Inspectors should preserve the current task, focus and navigation history. Use dialogs only for genuinely blocking decisions. Provide Escape, keyboard access, explicit close and focus restoration where appropriate.
- A suggestion remains distinguishable from a confirmed fact or executed action. The system must not disguise uncertainty, manipulate attention or trigger irreversible operations merely because a context changed.
- Offline, pending, stale, syncing, error and unauthorized states must be visible in words or accessible equivalent; a halo is supplemental only.
- Graphs, maps and spatial projections provide a list or structured alternative for keyboard navigation, assistive technology and dense content.

## 7. Component grammar

| Component | Default expression |
| --- | --- |
| Primary button | Brand fill, readable foreground, focus ring separated by offset |
| Secondary action | Neutral surface or approved companion fill, explicit label |
| Inputs and selectors | Opaque reading surface, meaningful labels, visible control border |
| Tabs | Clear active indication and correct keyboard/ARIA behavior |
| Panel | Mineral, raised or crystal according to depth; no gratuitous elevation |
| Table / list | Stable alignment, selectable density, explicit row state, no glass behind text |
| Graph / timeline | Stable IDs, labeled relations, visible legend, accessible alternate representation |
| Dialog / inspector | Contextual, keyboard reachable, focus-managed, compact if possible |
| System state | Label + icon/shape where useful; semantic color reserved for status |

## 8. Enhancement levels

**L0 — Universal:** tokens, readable opaque surfaces, keyboard navigation and responsive layout. Mandatory.

**L1 — Ambient:** CSS crystal materials, contextual inspector, state-driven accents, motion and reduced-motion support. Progressive enhancement.

**L2 — Spatial:** shared transitions, semantic zoom, SVG/Canvas visualization, physically plausible motion. Apply where the domain benefits.

**L3 — Experimental:** WebGL/WebGPU, shader-based refraction, 3D/immersive spatial exploration, procedural light. Feature-detect, budget, offer L0/L1 fallbacks, and keep out of essential flows. Not required across all products.

## Universal interface grammar

The selected [Facet specification](facet-design.md) defines the visual language across all contexts. The earlier [component contracts](component-contracts.md) are retained for compatibility, not as an alternative visual standard. There is no special Atelier or editorial-only identity for HomePage.
