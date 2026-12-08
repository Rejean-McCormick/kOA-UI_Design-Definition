# Governance and release policy

## Authority

Facet 0.8.0 is the owner-selected visual design (2026-12-06), recorded in `design-selection.json` and described in [Facet](facet-design.md). This is distinct from companion approval, consumer conformance and tag publication. Any visual replacement requires a subsequent owner decision. Historical research tokens are frozen evidence, not editable authorities.

The kOA design maintainer is responsible for brand and companion color decisions. The exact identity of maintainers and reviewers is to be set by the repository owner. The registry is the only editable chromatic authority. Generated copies in consuming repositories must be pinned to a release or commit and updated through a controlled dependency change.

Kin City is the conceptual alignment reference. Before approving a system color, record its exact mapping and source identifier in `kinCitySector`; use a stable document/commit reference when possible. If Kin City itself maintains the authoritative sector values, prefer a future generator/import contract against that pinned source rather than manually maintaining two live palettes. Until the mapping is verified, this draft does not claim to have synchronized Kin City. The owner should designate a single ecosystem authority before integrating either system.

## Change procedure

1. Propose a change with scope, rationale and Kin City evidence if relevant.
2. Update `registry/appearance.json` only for chromatic/token changes.
3. Run `npm run build`, `npm run validate`, `npm run check`, `npm test`.
4. Review reference UI in both modes, compare consuming-system screenshots and test accessibility and performance.
5. Obtain design-owner approval; release tags require `npm run validate:release`.
6. Publish a versioned artifact or pin a commit; consuming systems update independently and report incompatibilities.

## Compatibility

Use semantic versioning: patch for corrections that preserve the contract, minor for additive tokens and components, major for removed/renamed tokens or breaking semantics. Color changes may be contract-compatible yet visually significant; record them explicitly in the changelog. Keep aliases during deprecation periods when possible.

## Boundaries

Application teams remain responsible for accessibility, business meaning, state correctness, permissions and testing. An approved palette is not a guarantee of accessible application screens. Any exception to the design contract must be documented with a scope, reason, owner and expiry; no exception creates a parallel system palette.

## Initial adoption

Inventory actual components and dependencies; approve Kin City mappings; establish representative screenshots; apply tokens before introducing motion/material effects; measure usability; then progressively introduce application-specific enhancements. Do not require simultaneous rollout across all systems.

Technology changes follow the [Technology registry](technology-registry.md) policy. Record adoption decisions and verified dependency versions in the consuming application using the adoption template. Technology approval never changes appearance authority or implies installation.
