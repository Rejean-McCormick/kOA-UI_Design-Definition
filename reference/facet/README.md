# Facet — official selected reference

Open `index.html` through `npm run lab` at `http://127.0.0.1:8080/reference/facet/`. This is the approved visual direction, not a deployed consumer application. See [the normative specification](../../docs/facet-design.md) and [selection record](../../design-selection.json).

The approved composition uses generated appearance tokens and `components/facet.css`. The JS is a standalone illustrative reference; do not substitute sample data for real application data or architecture. The preview mark and optical sculpture remain provisional assets.

## Original acceptance screenshots

- [Gateway light](screenshots/light.png)
- [Gateway dark](screenshots/dark.png)
- [Mobile](screenshots/mobile.png)
- [Connections](screenshots/connections.png)
- [Orgo](screenshots/orgo.png)

## Consolidation verification

`verification.json` records 95 Chromium checks at 1440, 768 and 390 CSS pixels, both themes, all five application contexts, semantic edge counts, title size, search and Escape. The gateway main region matched the pre-consolidation Facet source pixel for pixel in light and dark at 1440px in the same Chromium environment. The reference banner and footer wording were intentionally updated to identify the selected design. Browser tests used inline source injection; 16 HTTP paths were independently checked. These are not a full accessibility, performance or deployed application audit.

[Design Lab and earlier alternatives](../../labs/index.html) are research only.

The repository 0.9.0 adds [Facet Documentation](../../docs/facet-documentation.md) and [shared style families](../../docs/shared-style-families.md) without altering the selected visual composition.
