# initkoa.org — active pilot

## Evidence

HomePage snapshot `znapshot_HomePage_12060901.zip`, v0.5 overlay `HomePage-ambient-ui-v0.5.0-overlay.zip`, and actual Playwright audit `kOA-Visual-Audit-20261206-105114.zip`. The local build succeeded; the audit reported 32 successful page trials, 8 interactions, and 56 screenshots. The current visual language is clean but lacks sufficient optical depth, spatial hierarchy and recognizable geometry. A dark-mode contrast concern was identified in the Kin City Roblox block; it must be checked in the real application during migration. No production implementation is bundled with this lab.

## Experiments

| ID | Study | Implementation in lab | Review criterion |
|---|---|---|---|
| INIT-01 | Ambient field | CSS radial light fields and masked coordinate grid, adjustable intensity | Depth is perceptible in light and dark without reducing text clarity |
| INIT-02 | Crystal edge and geometry | Faceted frame, directional reflection, layered shadow; soft alternative | Recognizable in grayscale, not a decorative sci-fi border |
| INIT-03 | Material hierarchy | Flat, crystal, prismatic variants; opaque fallback | Stable reading surface and identifiable transient context |
| INIT-04 | Optical specimen | SVG turbulence/displacement of a grid; adjustable distortion | Optical character without distorting text, controls or focus |
| INIT-05 | Semantic instrument | SVG nodes, stable selection, map/list, inspector | Object ID persists across projection; keyboard access and clear labels |
| INIT-06 | Ambient shell and search | Shared geometry, native modal, result navigation | Contextual action, Escape and focus return, consistent screens |
| INIT-07 | Responsive reading | Container queries, bounded line length, solid content | Readable on a phone and in both themes |
| INIT-08 | Semantic motion | Web Animations API for view entrance, disabled/reduced-motion path | No essential information depends on animation |

The current motion specimen is a simple entrance transition, not a completed shared-element morphing engine. The optical specimen is SVG simulation, not physical refraction or WebGPU. The baseline-like preset is not the actual v0.5 renderer; selected real screenshots live under `baseline/`.

## Integration plan (after selection)

HomePage declares Next.js 14.2.35, React 18.2, TypeScript 5.9.3, Tailwind 3.4, Lucide React and MDX. The lab uses native CSS/SVG/WAAPI to explore portable primitives without adding consumer dependencies. After review, translate selected shell, surface, reading, inspector and motion patterns into the existing React components and CSS bridge; preserve site navigation, content, MDX, metadata, AI assets and route contracts. Use Motion for React only if shared-layout interaction needs justify it; test View Transitions on the actual browser/router combination. Rive, D3, Three.js and shader approaches remain targeted later studies, not assumed installed.

Start with `app/design/site.css`, `components/Header.tsx`, `app/page.tsx`, `components/ConnectionsExplorer.tsx`, and reading primitives. Revisit the Kin City contrast defect in its actual component. Do not indiscriminately style every MDX block as a panel. Validate `npm run design:check`, lint, production build, keyboard, contrast, real route/device Playwright captures, and performance. Review dependency audit separately before public deployment.

## Promotion gate

Capture each retained candidate on Gateway, Connections, and Reading, in light/dark and desktop/mobile. Compare against actual v0.5. Confirm opacity and reduced-motion alternatives, grayscale recognition, keyboard focus, no overflow, contrast, and readability. Record a review decision and candidate screenshots. Only approved candidates become shared contracts; only then create a HomePage overlay. The central palette is unchanged.

## Live visual demonstration

[Open this application in the shared demo studio](../demos/index.html?app=initkoa). Sample content, experimental styles only.
