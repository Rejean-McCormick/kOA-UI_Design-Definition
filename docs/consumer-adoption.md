# Consumer adoption and source cohorts

Design Facet 0.8.0 remains selected. Integration release 0.9.1 reviews source snapshots, not installed dependencies or runtime conformance.

| Repository | Cohort | Declared dependencies |
| --- | --- | --- |
| HomePage-initkoa.org | `react18-next14` | next 14.2.35, react 18.2.0, react-dom 18.2.0, typescript 5.9.3 |
| Konnaxion | `react18-antd5-next15` | antd 5.26.2, next 15.5.27, react 18.2.0, react-dom 18.2.0, typescript ^5.9.3 |
| Orgo | `react19-next16` | next 16.3.4, react 19.1.0, react-dom 19.1.0, typescript 5.8.3 |
| Koali-Spaces | `react18-antd5-next15` | antd 5.26.2, next 15.5.24, react 18.2.0, react-dom 18.2.0, typescript 5.9.3 |
| Konstellation | `svelte5-astro7` | @astrojs/svelte 9.0.1, astro 7.3.5, svelte 5.57.1 |
| Konstellation-Light | `semantic-dom` | static DOM |

`registry/style-profiles.json` owns assignment and inheritance; `registry/source-cohorts.json` records source hashes. `registry/appearance.json` alone owns official theme and system colors; the separately governed legacy Koali contextual preference catalog is not an official palette. Each consumer has a small `facet-consumer.json` with profile and release reference, no local palette.

## Staging

Run `npm run build`, then `python scripts/stage-consumer.py --profile konnaxion --output <new-directory>` for local review. For a release candidate supply `--design-ref <40-hex-commit>`; the receipt identifies the declared pin, not a proof of remote content. The tool only writes a new staging directory, never the consumer checkout. Assets are generated copies, not independently editable definitions. Do not activate a candidate before matching the actual immutable commit and qualifying the consumer.

Other application theming is intentionally unchanged. HomePage has integrated Facet; its production build has passed locally, with runtime and visual qualification pending. The next gate for the other hosts is integration of real shell, controls and graph styles. In particular HomePage has a v0.5 bridge, Koali Spaces has an appearance registry and provider, and Konstellation Light has existing Pages and service-worker assets. These must be reconciled, not overwritten.

Documentation publication is a distinct cohort. First qualify the central Wiki with strict mode; then verify actual GitHub repository visibility, content clearance, Pages ownership and commit before generating the pinned consumer workflow.

## Central Wiki projection

The Design Definition Wiki mirrors normative specifications from `docs/`. Run `python scripts/stage-wiki.py --output <new-directory>` and review the generated canonical pages against the Wiki before updating it. The Wiki Home, navigation and historical editorial pages remain separately maintained. Other product Wikis remain their respective editorial sources.

## 0.9.2

HomePage has a source integration candidate using shared Facet gateway primitives and canonical generated tokens. Other consumers remain staged. Do not treat this as runtime qualification; see [HomePage integration](homepage-integration.md).

## 0.9.3 — adoption evidence

HomePage Gateway 0.9.3.1 is installed locally and its owner-reported production build passed. Shared assets remain pinned to 0.9.2; this documentation release does not require re-vendoring. The English editorial composition is host-specific. See [HomePage adoption](homepage-facet-adoption.md). Konnaxion and Koali Spaces remain the next shared React/Ant Design integration cohort. Other runtime statuses and Pages deployment gates are unchanged.

## 0.9.4 — shared workspace integration

Konnaxion and Koali Spaces now have source integration candidates using one typed Ant Design adapter. See [Facet Ant Design workspace adoption](antd-workspace-adoption.md). HomePage is closed by owner decision; no consumer runtime certification or Pages deployment is implied.


## Katalyse — source integration candidate (2026-12-11)

The December 10 Katalyse snapshot documents its default HTML/CSS/native
JavaScript client, and an optional, uncompiled React/Vite client. The default
client adopts the existing facet-web family, generated 0.9.4 tokens and shared
Facet 0.8.0 primitives. No companion mapping or extra palette is introduced.
The candidate retains its local demo identity boundary, native records, all
eight Studios and workbench loop. No backend integration or deployed
conformance follows from this source change; browser qualification and an
actual immutable design revision remain independent gates.
