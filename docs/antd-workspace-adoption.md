# Facet Ant Design workspace adoption

Facet 0.8.0 remains selected. Integration package 0.9.4 adds a shared typed workspace adapter for React 18.2 / Ant Design 5.26.2. Konnaxion declares Next 15.5.27 and Koali Spaces Next 15.5.24. These are source integrations, not runtime certification.

## Single authority

`registry/appearance.json` owns all official colors and themes. Both hosts consume the same generated tokens, `adapters/react/FacetAntd.ts` and `components/facet-workspace.css`. No new system color is assigned. Existing Koali personal/contextual accent IDs and values are preserved in `registry/koali-presentation-accents.json` (a compatibility preference catalog, not an independent official theme). The generated `dist/koali-presentation-accents.json` is installed as `interface/appearance/accent-palette.json`; its schema and values are preserved, and the default brand is resolved centrally. The older `adapters/antd.mjs` remains a compatibility API only. Koali and the two official Facet profiles use kOA teal for primary controls. Konnaxion personal profiles retain their original interaction colors while permanent brand tokens remain canonical. Do not promote these to system companion colors.

## Host ownership

Konnaxion keeps ThemeContext, language, world, query and navigation providers. The eight historical theme IDs and their original palettes are active; Facet Light and Dark are two additional IDs. The host projects personal palettes onto shared Facet geometry, CSS roles and Ant Design without modifying shared artifacts. The selector exposes all ten profiles and preserves stored IDs. The landing retains all account and suite links; workspace shell remains fixed-sider/header/content with Facet geometry and the active profile materials. Koali keeps its Space policy resolver, mode, density, surface style, accent selection, localization, runtime and immersive/framed navigation. Boot CSS uses central tokens, and the bridge applies the same Ant Design configuration. No new dependencies or route changes. The selected Facet geometry supersedes legacy theme radius mappings; the density and surface-style policies remain host-controlled.

## Qualification

Run the central checks and local integrity checks, Konnaxion frontend typecheck and build, and Koali Spaces validate/build with its existing pnpm lockfile. Test sign-in, suite switching, mobile drawer, world selection, tables/forms, Koali Space switching, module/immersive surfaces, preference persistence, density and mode transitions. Existing module-specific charts and hardcoded legacy styles remain for subsequent targeted review. No backend, data, authorization, Pages or Git operations are part of this integration. HomePage is complete by owner decision and unchanged.

Regenerate shared files with `python scripts/vendor-antd-cohort.py --profile konnaxion --output <new-directory>` (or `--profile koali-spaces`); compare hashes and install as a coordinated change. A local package receipt is not a published immutable Git reference.

## Ant Design dark-mode compatibility hotfix (0.9.4.1 overlay)

Local qualification of 0.9.4 reported that Ant Design 5.26.2 derives a different primary color in dark mode in both hosts. The shared adapter now reapplies the canonical brand token after base and compact derivation; no palette values change. Both consumer suites retain the exact brand and surface assertions and cover all three densities in both modes. Real consumer tests and production builds must be rerun before qualification. This targeted overlay retains design package 0.9.4; the vendored file receipts identify the corrected bytes.

## Konnaxion personal profiles (0.9.4.2 overlay)

The owner rejected reducing eight curated profiles to two. Restore the original theme01–theme08 definitions, original status colors, names and IDs, while keeping brand sourced from canonical tokens. The existing provider owns personal theme selection; `src/theme/profile.ts` is a host projection, not another system palette or a fork of the shared adapter. Shared Facet Light/Dark continue to use the unchanged 0.9.4.1 adapter. Koali and HomePage are unchanged. The previous overlay passed both local builds and targeted tests, but the new Konnaxion projection requires fresh validation and visual review. Previously overwritten IDs cannot be reconstructed from the current stored value. No Git or deployment.
