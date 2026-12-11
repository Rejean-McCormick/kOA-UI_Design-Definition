# Facet — shared style families

**Selected identity: Facet 0.8.0. Repository integration release: 0.9.0.** This release introduces reuse contracts, not a new visual direction. The source of truth for membership and inheritance is `registry/style-profiles.json`. The sole color authority remains `registry/appearance.json`; family membership never creates a palette.

## Reuse hierarchy

1. **Design tokens**: generated CSS, SCSS, JSON and JS. All platforms consume the same color roles, type scale, density, motion and geometry. Native toolkits map semantic roles rather than importing browser CSS.
2. **Scoped Facet web primitives**: `components/facet-shared.css`, consumed under `.koa-facet`. The approved standalone reference (`components/facet.css`) is unchanged; it is not a globally imported application stylesheet.
3. **Runtime adapters**: small React, Svelte and Moodle wrappers consume the same classes. Existing adapters remain backward compatible. No duplicated CSS per product; wrappers are candidates until qualified in actual applications.
4. **Host compositions**: navigation, permissions, domain state, data and routes remain the responsibility of each application. Similar technology does not imply identical workflows.
5. **Facet Docs**: one publication engine across every registered documentation context, independent of its application frontend.

## Documentary assessment

The supplied context archive contains 5,000 repository files across 65 snapshot directories (plus five archive-level files). It is a documentary snapshot, not a current source/lockfile audit. The registry records exact archive paths, line ranges and SHA-256 of selected supporting documents. The remaining inventory is intentionally unassessed. The manifest identifies local snapshots; the GitHub repository identity must be checked before enabling publication. Orgo is not present as a separate repository in this archive: its previous reported Next.js profile remains conditional.

| Reuse group | Contexts | What can be shared | What stays separate |
| --- | --- | --- | --- |
| Next / React | HomePage, Konnaxion, Orgo (conditional), Koali Spaces | React surface/action/root wrappers, scoped CSS, token contracts | Next versions, router, shell, business state, Ant Design bridge |
| React desktop candidate | Konnaxion Capsule Manager | React wrappers if its documented Tauri target is realized | Tauri permissions, lifecycle, packaging |
| Semantic web | Konstellation, Konstellation Light | Graph appearance, stable IDs, accessible relation/list contract | Svelte/Astro renderer vs static DOM; offline caches and CSP |
| Ékole web | Ékole, Québec, Pastorale | Same engine and web CSS; same `ekole` scope | Content, rights and institution state |
| Moodle | UCKK | Same base tokens and scoped CSS | Moodle theme, Mustache, upgrade-safe APIs |
| Android | Kor | Generated JSON and design semantics | Kotlin/Compose Material, touch, native state; no palette entry |
| Tkinter | Koali Control Panel, GF Observatory, Ékole and Light tools | Native token mapping contract | Python control logic and layout |
| Qt | GF Wordbench | Shared token mapping contract | PySide6 widgets; detached Tkinter qualifier remains separate |
| Engine only | Konnaxion Worlds | Documentation profile | Browser shell owned by Konnaxion |

The new adapters are intentionally small source contracts; they have not been compiled against consumer manifests. No dependency upgrade, platform replacement, or consumer migration is authorized by this release.

## Central update and orchestration

- Change a color or shared token **only** in `registry/appearance.json`; regenerate and validate. Change scoped web primitives in `components/facet-shared.css`. Change a framework wrapper only once in its adapter. Change assignments in `registry/style-profiles.json`.
- A consumer pins an immutable Design Definition commit. During integration, copy generated artifacts reproducibly or package them as a versioned dependency; do not hand-edit vendored CSS. Existing `private: true` package remains unpublished.
- Before updating a cohort: verify actual manifests and lockfiles, compile its adapters, run semantic, accessibility, responsive and visual tests, review any changed generated files, then approve the pin change. Update each cohort together where compatible; use independent pins for hosts on incompatible versions.
- Publish documentation separately via the shared reusable workflow. Generate candidate caller workflows with `documentation/engine/consumer.py` or a batch with `documentation/engine/orchestrate.py`. The generator does not push or alter consumers. Review existing Pages ownership first. A rollback changes the pin to the last accepted commit and reruns publication.
- There are no remote updates in this release. Do not claim the candidate families are deployed or that all 65 frontends were audited.

See [Facet Documentation](facet-documentation.md), [technology registry](technology-registry.md), [chromatic system](chromatic-system.md) and [selected design](facet-design.md).

## Source snapshot follow-up — 0.9.1

The SmartDump source review supersedes the earlier conditional Orgo stack statement. See [Consumer adoption](consumer-adoption.md) for exact manifests, cohort boundaries and pending runtime checks. Konnaxion uses the Ant Design family, shared with Koali Spaces. The original documentary assessment is retained as dated evidence.


## Katalyse adoption candidate — 2026-12-11

The Katalyse 0.3.0 default no-build workbench belongs to facet-web. Its source
cohort is identified in the registry. Scoped host layout uses generated
neutral theme tokens; no system appearance scope or new companion mapping.
Optional React/Vite code is outside this adoption and not runtime qualified.
