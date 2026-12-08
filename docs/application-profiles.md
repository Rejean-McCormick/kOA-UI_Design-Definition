# Application profiles

These profiles translate one design language into domain-appropriate experiences. Technology notes reflect previously reviewed public documentation and manifests, not an exhaustive dependency audit or execution of the six applications. Reverify current branches and package versions before implementation. All additions below are proposals unless explicitly described as part of the observed baseline. No local palette overrides are permitted.

| System ID | Expression | Observed / reported baseline | Enhancement focus |
| --- | --- | --- | --- |
| `orgo` | Operational | Next.js, TypeScript; operational views and inspectors | L1–L2, dense data and workflows |
| `kor` | Mobile | Smartphone interface host; documented Kotlin / Jetpack Compose; brand only; manifests unverified | L1–L2, tactile interaction and accessibility |
| `ekole` | Learning | Python-backed web interfaces; existing brand update | L1–L2, guided learning |
| `uckk` | Campus | Moodle, custom theme and extensions | L1, institution-wide clarity |
| `konstellation` | Cognitive | Astro, Svelte 5, Hyparquet, semantic projections | L1–L3, semantic morphing |
| `konstellation-light` | Lightweight cognitive | HTML/CSS/JS, service-worker file, bubble navigation | L1–L2, low-cost vector interaction |

## Orgo — operational calm

**UI surfaces:** work queues, work-item details, processes, profiles, timelines, forms, offline state and contextual inspectors. Prefer compact stable tables and split views rather than full-screen navigation for every action.

**Technical translation:** React composition and Next.js layouts maintain a persistent shell; CSS Grid/Subgrid and container queries preserve alignment as a side inspector opens; SVG renders process maps; stable IDs and optional View Transitions convey continuity from a work item to its detailed record. Use existing queue/synchronization state as the source of visible status. A new animation library such as Motion for React is optional only if native transitions are insufficient.

**Acceptance:** selection survives inspector opening and closing, keyboard focus returns to the selected item, critical status labels remain readable without color, and queue actions remain usable with animations disabled. Do not change business rules or synchronization guarantees.

## Kor — ambient mobile

**Identity:** Kor is the kOA smartphone interface. Its profile defines mobile layout, interaction and accessibility; it consumes shared UI primitives directly.

**UI surfaces:** mobile context, navigation, alerts and quick actions. Use a stable destination model, safe-area-aware layout, clear touch targets, short sheets and a restrained tactile hierarchy. The supplied Kor specification documents native Kotlin / Jetpack Compose; verify actual Gradle manifests and runtime before applying an adapter.

**Technical translation:** consume generated JSON via Compose Material semantic roles; use native motion, accessibility and haptics APIs. Web projections are separate surfaces. Haptic feedback is opt-in and supplemental. Provide non-gesture alternatives and explicit feedback. Never force crystal blur on low-powered devices.

**Acceptance:** no clipped content at safe-area boundaries, one-handed primary actions, accessible alternative to gestures, correct screen-reader focus, and usable offline/limited-connectivity state where the product supports it.

## Ékole — guided learning

**UI surfaces:** portal, learner activities, teacher tools and progression. Prioritize reading and comprehension; separate learning from administrative density.

**Technical translation:** integrate CSS variables with existing HTML templates; use semantic HTML, native details/dialog elements where appropriate, SVG for learning maps and Web Animations for short transitions. Provide progressive disclosure of instructions and feedback. Canvas may support specialized exercises with an accessible equivalent. Web Components may be useful for repeated independent widgets, not mandatory.

**Acceptance:** activities work without effects, feedback is understandable without color, teacher workflows retain direct access, keyboard and touch work, and focus is not stolen by automated guidance. Never equate animated progress with learning outcomes.

## UCKK — institutional clarity

**UI surfaces:** campus navigation, course landing pages, activities, progress, reports and dashboard blocks. Maintain Moodle workflows and standard affordances.

**Technical translation:** import generated CSS/SCSS into the approved Moodle theme build. Use Mustache and supported renderer/theme extension points for shell and panel styling. Use the JavaScript module/build conventions of the deployed Moodle version; do not assume a particular loader version. Improve course-format layouts and dashboard composition through supported APIs. Keep course content readable, not translucent. Do not fork core merely to achieve an effect.

**Acceptance:** authentication, enrollment, course navigation, grading and access controls remain unchanged; theme remains upgradeable; standard and custom components work with keyboard and assistive technology.

## Konstellation — semantic continuity

**UI surfaces:** semantic projections such as constellation, tree, chronology, matrix and evidence/causality views. Visual forms are alternative representations of objects, not different objects.

**Technical translation:** Svelte 5 reactive state and derived values connect selection to visual state; Spring/Tween, keyed lists, FLIP and crossfade can express re-projection; Astro islands limit hydration to interactive regions where the existing architecture permits. Hyparquet supports selective reading where the data pipeline can exploit it. SVG serves smaller accessible graphs; Canvas or WebGL can be introduced for high-density rendering with keyboard/list alternatives. Web Workers are optional for expensive layout computation. 3D and WebGPU are experiments behind capability checks.

**Semantic morphing contract:** stable entity ID and selection survive a view change; position and color alone do not encode epistemic status; links, provenance, uncertainty and evidence remain explicit. Preserve camera position when helpful, give a reset action and never animate semantic changes misleadingly.

**Acceptance:** entity identity survives projection switches, focus is preserved, legends remain accurate, graph navigation is available without a pointer, and large layouts do not block essential UI interaction.

## Konstellation Light — semantic economy

**UI surfaces:** bubble navigation, selection/recentering, lightweight browser embed, offline status when supported. Preserve the essential visual relationship to Konstellation without importing its full runtime.

**Technical translation:** consume generated CSS and native DOM APIs; use SVG, CSS transitions or Web Animations for bubble changes; maintain stable IDs and bounded visual density. Respect the existing service-worker lifecycle and cache versioning when tokens change. No added framework is needed for the initial adoption; avoid shader-heavy effects.

**Acceptance:** static assets run without a build-time dependency in the consuming app; navigation remains understandable with reduced motion; embed responds to its available width; offline caches do not silently mix releases. Test the existing bubble-count limits and recentring behavior.

## Cross-system prioritization

1. Central colors for registered systems; shared typography, focus, status and base surfaces across all six interfaces.
2. Orgo and Konstellation: pilot operational and cognitive reference components.
3. Ékole and UCKK: adopt with domain-specific content hierarchy and Moodle-compatible theming.
4. Kor: qualify the documented Compose stack and implement native token mapping.
5. Konstellation Light: enforce a lightweight reference budget and visual compatibility.
6. Introduce procedural graphics only where measurable user benefit justifies complexity.

See [Technology stack](technology-stack.md) for the baseline evidence and adoption matrix. The [Technology registry](technology-registry.md) governs recommendations separately from installed dependencies.

## HomePage — public ecosystem gateway

HomePage uses the common Ambient UI contracts without its own chromatic scope. See [HomePage integration](homepage-integration.md).

## Shared implementation

See [Shared style families](shared-style-families.md) for the new documentary evidence and reuse matrix. The registry records exact archive references.
