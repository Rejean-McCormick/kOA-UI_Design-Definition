# Progressive enhancement

The core task must work with unsupported effects, reduced motion, opaque surfaces and the relevant constrained device profile. Native mobile maps equivalent behavior rather than assuming a browser. Never introduce a service worker, offline write path or synchronization behavior merely for visual consistency.

| Level | Capabilities | Gate |
| --- | --- | --- |
| L0 Essential | Semantic/native controls, tokens, solid surfaces, explicit statuses | Keyboard/accessibility, workflow and state correctness |
| L1 Ambient | CSS materials, SVG, responsive layout, short transitions | Contrast, preference overrides, compatible targets |
| L2 Contextual | Anchors, view transitions, semantic morphing, optional workers | Feature detection, stable selection/focus, measured performance |
| L3 Specialized | Canvas/graph engine, optional vector state machines, WebGL | Demonstrated workload benefit and accessible equivalent |
| L4 Experimental | 3D scenes, WebGPU/WGSL | Feature flag, isolated prototype, rollback, owner approval |

Levels describe capability, not product maturity. Do not equate them with the previous application profile shorthand as hard requirements. Existing supported technology can remain at any level. Use `CSS.supports` or `@supports`, API presence checks and actual runtime capability/error handling; a support check alone does not prove performance. Reduced transparency preference support varies: provide explicit opaque mode. Native mobile must respect platform accessibility preferences.

## Rollout checklist

1. Record exact source revision, actual installed stack and supported targets. Choose a representative workflow and baseline metrics.
2. Consume a pinned generated appearance release; avoid local palette copies. Ensure a consumer-specific adoption record exists using `templates/technology-adoption.md`.
3. Implement L0/L1 first, run interaction and accessibility checks. Add optional enhancements behind local feature flags or support checks.
4. Capture light/dark, compact/comfortable, narrow/wide, empty/loading/error/offline and reduced-motion states. For web use Playwright and axe-core where appropriate; automated results are not a conformance certificate.
5. Measure performance and dependency/license/security impact. Document rollback and fallback behavior. Verify platform-specific accessibility manually.
6. Obtain application-owner approval before rollout; retain the previous pinned version for rollback. Remove failed experiments rather than keeping duplicate engines.

The repository CI validates token and technology registries and generated outputs. It does not run or certify consumer applications. No added third-party frontend dependencies are installed by this design-system release.
