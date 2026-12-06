# Chromatic System

Status: proposed UI palette, pending verification and approval against Kin City. `registry/appearance.json` is the sole editable color authority. This document describes its current values; do not edit colors here independently.

## Identity

The brand primary `#1E6864` remains unchanged across all systems and themes. White (`#FFFFFF`) is its action foreground. The hover and pressed colors are `#195B57` and `#144D49`; dark-surface focus is `#87D8CF`. Use the primary for identity-bearing navigation, primary actions, and selected structural elements, not as a full-screen requirement. The companion never replaces the brand.

| System | Companion | HEX |
|---|---|---|
| Orgo | Amber Bronze | #C49A55 |
| Ékole | Mineral Peridot | #A7BC70 |
| UCKK | Copper Rose | #CE8773 |
| Konstellation | Spectral Amethyst | #A99ADB |
| Konstellation Light | Spectral Amethyst | #A99ADB |

Konstellation Light shares the cognitive identity; its rendering budget and interaction complexity distinguish it from the complete product. The proposed colors are not claimed to reproduce the historical Kin City sectors. The reference is `Kin-City/src/shared/HexagonalDistricts.luau`, identified in the public snapshot index; exact values could not be retrieved. The release gate remains closed until the owner verifies and approves mappings.

## Surface and text roles

| Role | Light | Dark |
|---|---|---|
| Canvas | #F1F5F3 | #0D1C1B |
| Surface | #FFFFFF | #142927 |
| Raised | #E6EFEC | #1C3835 |
| Text | #142B29 | #E8F3EF |
| Muted | #465E5B | #B0C8C3 |
| Decorative line | #BCCEC9 | #34514D |
| Control line | #637D78 | #779891 |
| Focus | #1E6864 | #87D8CF |
| Selection | #D9EAE5 | #244743 |
| Crystal tint | #E9F3F0 | #203D39 |

## Semantic roles

| Role | Light | Dark |
|---|---|---|
| Success | #236342 | #91D9AA |
| Warning | #855000 | #F2C67C |
| Danger | #A02535 | #FFADB4 |
| Information | #245E87 | #A4D6FA |

Use semantic colors only for actual states, with text or an accessible equivalent. Companion colors are identification, not severity, status or epistemic certainty. Use the generated `onCompanion` on companion fills. For light surfaces, prefer the companion as a filled marker or decorative line rather than small colored text. Validate every new foreground/background combination including the composited result of translucency. Color alone must not convey meaning.

## Composition

Use the common neutral surfaces for reading and working; maintain a recognizable teal shell or identity element and teal primary actions in every workspace. Use the companion for a secondary filled action, contextual marker, system identifier or decorative material highlight. Use sparse illumination only where it explains state or focus. The exact balance follows the screen's function, not a rigid percentage.

Generated outputs include CSS, SCSS, JSON and JavaScript. Do not hand-edit generated files. Run `npm run build`, `npm run validate`, `npm run check` and `npm test` after changes. `npm run validate:release` rejects proposed and pending assignments.
