# Quality and conformance

## Automated checks included

- All five required palette IDs exist; each entry has a valid companion approval status and density. Interface hosts are not palette entries.
- Brand and palette colors have six-digit hex form; theme color references resolve.
- Normal text, muted text and semantic status text reach a computed 4.5:1 contrast target on the defined opaque surfaces. Focus/control borders reach a 3:1 target on those surfaces. Primary and generated companion foregrounds reach 4.5:1 on their fills.
- Pending assignments cannot carry hex values; proposed assignments are previewable but cannot claim verified sector mappings. The release gate rejects every unapproved mapping.
- Generated assets are deterministic and checked for staleness.
- Adapter tests cover the configuration contract, not the rendering of an installed Ant Design application.

## Consumer acceptance checklist

Compare against the selected Facet reference, not the earlier experimental variants. Check the exact relationship model as well as graph appearance; decorative graph edges, axes or orbits fail acceptance.

- [ ] Brand is visibly present in shell and primary actions in both modes.
- [ ] System companion is derived exclusively from the approved registry release.
- [ ] Text, controls and focus remain legible in actual composited/translucent surfaces.
- [ ] WCAG 2.2 AA is the target; check actual screens, keyboard, screen reader, zoom, reflow, focus not obscured, and non-color status cues.
- [ ] Touch targets meet applicable criteria; reference default is 44 CSS pixels, not a claim about every platform's requirements.
- [ ] Reduced motion, opaque mode, forced colors and unsupported visual APIs preserve functionality.
- [ ] Graphs and gestures have accessible alternatives, and semantic meaning survives view changes.
- [ ] Errors, offline/stale states, suggestions and confirmed operations are distinguishable.
- [ ] Performance is measured on representative low-end and target devices; avoid full-screen blur, excessive layout recalculation and unused client runtime.
- [ ] Existing workflows, permissions, navigation and offline behavior remain intact.

## Suggested measurement plan

Use actual app baselines rather than invented scores. Capture light/dark, compact/comfortable, mobile/desktop, empty/loading/error/offline and focus states. Use Playwright screenshot tests where applicable, axe-core plus manual evaluation, and native accessibility tooling for mobile. For web flows target good Core Web Vitals (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at the 75th percentile where measurable). Measure interactive graph frame timing and memory separately. Prefer performance parity or improvement; effects may be disabled when they exceed an agreed budget.

This repository's automated tests do not certify WCAG conformance, actual composited contrast, browser/device coverage, performance or any existing application implementation. Those are consumer-level obligations.

Technology validation checks policy vocabulary, unique IDs, target profiles, evidence shape, fallback and adoption gates, and generated catalog consistency. See [Progressive enhancement](progressive-enhancement.md) for consumer-level performance, feature detection and rollback gates.
