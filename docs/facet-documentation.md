# Facet Documentation

**Official documentation profile of the selected Facet identity.** One engine, one visual source, many independent Wiki sources. The native GitHub Wiki cannot be themed with arbitrary repository CSS; GitHub Pages hosts the generated projection. The Wiki is editorial authority; the static output is disposable, never edited manually.

## Local use

Requires Python 3.12 (CI baseline) and the pinned Markdown parser; core design builds remain dependency-free. From the repository root:

```powershell
python -m pip install -r documentation/requirements.txt
npm run build
npm run docs:test
npm run docs:preview
npm run lab
```

Open `http://127.0.0.1:8080/documentation/preview/`. This is a local sample, not a current remote Wiki. For an actual Wiki already cloned locally:

```powershell
python documentation/engine/build.py --source 'C:\path\to\project.wiki' --output 'C:\path\to\facet-generated-site' --profile design-definition --strict
```

Output must be a new or previously generated directory, separate from the Wiki and the design source. For local comparison only add `--draft-colors` (scope status explicitly labelled). Public builds use approved scope colors or the central brand fallback; the five pending Kin City mappings remain proposed. System assignment is centrally resolved by `registry/style-profiles.json`; no CSS color overrides in consumers. All static URLs are relative, so project Pages subpaths work. Mermaid code remains visible as code; executable diagrams, advanced GitHub HTML, remote images and non-Markdown Wiki formats are not implemented. Local supported raster images are copied only when referenced. Unresolved links are visibly marked in a non-strict local build and stop strict publication. Verify unsupported links/anchors and diagrams with actual Wiki content before launch. No automatic private-source ingestion.

## Enable publication deliberately

1. Confirm repository and Wiki are public, content cleared for public release, actual repository slug matches the central profile, and existing Pages ownership is compatible. A project may have only one Pages site; do not overwrite Konstellation Light's existing application publication or any other live site. Integrate under a `/docs/` subdirectory in the existing build, or use a separate documentation repository after review. The provided workflow is for a dedicated documentation Pages site only.
2. For the Design Definition, the included `.github/workflows/publish-documentation.yml` calls the reusable publisher on the default branch. Enable Pages in Settings → Pages → GitHub Actions, then set repository Actions variable `KOA_FACET_DOCS_ENABLED` to `true` only after review. The workflow refuses private repositories and requires a public API visibility check; no credentials are used to clone private Wikis.
3. For consumers, once the central implementation is committed and accessible on GitHub, obtain its full immutable commit SHA, not a floating branch or unapproved release tag. Generate a candidate workflow:

```powershell
python documentation/engine/consumer.py --profile konnaxion --design-ref <40-hex-design-commit> --output 'C:\mycode\_staging\konnaxion\publish-documentation.yml'
```

Review and place it under `.github/workflows/` in the correct consumer. The SHA is used both to resolve the reusable workflow and the engine checkout. Its repository-name check prevents using another profile's appearance. Consumer owner must set the same explicit opt-in variable and Pages source. No publication happens merely because this archive is installed locally.

4. Run manually once, inspect the receipt and published pages, then add the README links using `documentation/templates/README-documentation.md`. A Pages URL must be confirmed before exposing the link as live. `gollum` triggers on Wiki page creation/update; hourly schedule is a fallback for local Wiki Git pushes and deletions, and manual dispatch is available. Default-branch pushes also rebuild. Scheduled runs are best-effort, not a guarantee of instant synchronization; this first engine rebuilds on each trigger (revision-based skip not implemented).

## Security and maintenance

Raw Markdown HTML is escaped, scripts are not executed, external images and unsafe paths are blocked, local search uses text DOM APIs, CSP restricts scripts and styles to local assets, and no source repository is published wholesale. Markdown content still requires human disclosure review. Only the selected Wiki content and generated assets are uploaded. The receipt records source and design revisions, per-page hashes and applied appearance scope. The engine fails closed for unknown profile, missing Home, unsafe output directory, and unresolved links/assets in strict mode. It does not validate external link availability or every GitHub-specific Markdown syntax. GitHub runner deployment is not yet exercised. Actions use explicit major versions and should be pinned to reviewed action commit SHAs for a hardened release. Dependency pinning here is version-level, not hash-level.

GitHub references: [Wiki event](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#gollum), [Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
