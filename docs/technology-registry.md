# Technology registry

`registry/technologies.json` is the canonical technology policy inventory, separate from `registry/appearance.json`. It is not a package manifest and does not install anything. Technology policy and installation evidence are orthogonal. Kor is an interface profile in this inventory, never a palette entity.

## Policy levels

| Policy | Meaning |
| --- | --- |
| retain | Preserve existing/reported stack until verified; no migration mandate |
| core | Required design-system capability or equivalent; native implementations may differ |
| recommended | Preferred enhancement, gated by compatibility and user benefit |
| optional | Adopt only for a specific demonstrated need |
| experimental | Isolated proof of concept; no production requirement |

Observation evidence: `reported` = prior public-source review or supplied documentary evidence; `inferred` = platform capability only. No current lockfile audit is claimed. Absence from observations does not prove absence from an application. Kor documents Kotlin / Jetpack Compose; the installed version and runtime remain unverified. Official documentation links describe capability, not adoption. Record verified dependency versions and exact file/commit references in the consuming application's adoption record.

## Catalog

The generated catalog in `dist/technology-catalog.md` lists every technology, its target profiles, policy, design purpose, fallback, adoption gate and official reference. Run `npm run build` after editing the registry. `npm run check` detects stale outputs. The wiki Technology Registry page includes the generated catalog for convenience.

## Change process

Propose a change with owner, problem, candidate, existing alternatives, supported platforms, license, dependency and bundle cost, accessibility, security, rollback, and acceptance evidence. Approval of a recommendation does not mean it is installed. Update application observations only after evidence is recorded. Avoid adding multiple competing rendering or motion engines to the same surface. All runtime additions are consumer-local and version-pinned; the reference generator remains dependency-free.
