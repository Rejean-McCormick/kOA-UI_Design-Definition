# kOA Ambient UI Design Lab

**One language. Five laboratories.** The lab is a research workspace retained alongside the selected Facet 0.8.0 reference, not a production redesign. Earlier studies preserve their original material and typography settings. No consumer repository, installation or deployment is changed by this package.

## Run

From the repository root, use `npm run lab` (Node 20+; no npm install needed), then open `http://127.0.0.1:8080/labs/`. Alternatively open `labs/index.html` directly in a browser. The lab is plain HTML, CSS, SVG and JavaScript, deliberately independent from the consumer's frontend framework. The server is loopback-only. Stop it with Ctrl+C. The original catalogue is still at `/showcase/`.

| Lab | Status | Scope |
|---|---|---|
| initkoa | Active pilot | Gateway, connections, reading, optical material bench, actual v0.5 visual audit |
| konnaxion | Starter | Collaborative context and shared surfaces |
| orgo | Starter | Operational selection and contextual inspector |
| konstellation | Starter | Semantic instrument and object identity |
| konstellation-light | Starter | Lightweight semantic exploration |

Every directory includes its own brief, config, entry page and a place for experiment records. Starter screens use illustrative content only. No technical stack or business integration is prescribed for them. Konnaxion has no confirmed companion in the appearance registry; it uses the universal brand fallback. Orgo and both Konstellation labs use their existing proposed system scopes. Neither a lab nor a host adds a palette entry.

## Review workflow

1. Open initkoa and compare `Flat / baseline-like`, `Crystal` and `Prismatic` with the same content. The flat preset is a control specimen, not the exact v0.5 production site; the actual baseline is separately linked.
2. Compare faceted and soft geometry, field intensity, light/dark, opaque, grayscale, and motion on/off. The phone frame is a responsive container test; use a real device or Playwright viewport for device conformance.
3. Explore the same object in Connections map/list, use keyboard selection, search, and the reading surface. In Materials, vary optical distortion on the grid specimen only.
4. Enter a review decision and notes. Export the JSON and store it in the lab's `experiments/` directory. Export does not change registry or production contracts.
5. Compare promising candidates across other lab folders, including in grayscale. Do not promote an effect merely because it looks futuristic on one screen.

## Shared files and boundaries

- `catalog.json`: lab directory metadata, not a palette or technology registry.
- `shared/lab.css`: experimental visual grammar, all chromatic values derived from the frozen `archive/tokens-v0.7.css` for historical specimens; generic white/black alpha used for highlights and shadows.
- `shared/lab.js`: shared interactive harness, local theme preference, review export.
- `<lab>/config.js`: illustrative scenario content and optional existing palette scope only.
- `initkoa/baseline/`: selected actual v0.5 screenshots and an aggregate report; not part of the production assets.

Do not import `labs/shared/` into a consumer as a stable contract. Promote selected primitives through review into `registry/appearance.json`, `components/`, `adapters/`, and `docs/` only when needed, keeping the existing palette authority and technology evidence rules. The release gate remains unchanged.

## Ambient Futures demo studio

Open [the live demo studio](demos/index.html) to compare Editorial, Console, Gallery and Flat across all five application contexts. Guided playback, search, object selection and review export are experimental; the original labs remain intact.

## Six visual workshops (0.7.0)

Open [Material Intelligence](workshops/index.html). These studies are independent of application architecture. Compare materials, light, typography, geometry, graph projections and contextual interaction. Export reviews before promoting any candidate. No canonical token or consumer changes.

## Official Facet reference

The owner selected Facet 0.8.0. Open [the official reference](../reference/facet/index.html); the old `edition/` path redirects. The labs are research only; no material tuning is required to use the selected design. Frozen tokens under `archive/` preserve historical studies and must not be used as a second editable color authority. [Historical alternatives](archive/index.html) lists all retained studies.
