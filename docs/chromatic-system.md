# Chromatic System

Status: selected Facet 0.8.0 brand and shared appearance roles; companion palette assignments remain proposed pending verification and approval against Kin City. `registry/appearance.json` is the sole editable color authority. This document describes its current values; do not edit colors here independently.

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
| Canvas | #ECECEA | #181C1E |
| Surface | #FAFAF8 | #23282A |
| Raised | #E5E7E4 | #303638 |
| Text | #212728 | #EFF2F1 |
| Muted | #555F61 | #B5BEBE |
| Decorative line | #D2D5D3 | #41494B |
| Control line | #7B8584 | #879292 |
| Focus | #1E6864 | #87D8CF |
| Selection | #E1ECE8 | #29433F |
| Crystal tint | #FFFFFF | #2E3436 |
| Material top | #FFFFFF | #2E3436 |
| Material rim | #FFFFFF | #434A4D |
| Specimen background | #242B2E | #121719 |
| Specimen text | #F8FAF9 | #F8FAF9 |
| Specimen muted | #C2CBCC | #C2CBCC |
| Specimen control | #899797 | #899797 |
| Specimen action text | #FFFFFF | #FFFFFF |

## Semantic roles

| Role | Light | Dark |
|---|---|---|
| Success | #236342 | #91D9AA |
| Warning | #855000 | #F2C67C |
| Danger | #A02535 | #FFADB4 |
| Information | #245E87 | #A4D6FA |

Use semantic colors only for actual states, with text or an accessible equivalent. Companion colors are identification, not severity, status or epistemic certainty. Use the generated `onCompanion` on companion fills. For light surfaces, prefer the companion as a filled marker or decorative line rather than small colored text. Validate every new foreground/background combination including the composited result of translucency. Color alone must not convey meaning.

## Composition

Use the common neutral surfaces for reading and working; maintain a recognizable teal identity element within the neutral shell and teal primary actions in every workspace. Use the companion for a secondary filled action, contextual marker, system identifier or decorative material highlight. Use sparse illumination only where it explains state or focus. The exact balance follows the screen's function, not a rigid percentage.

Generated outputs include CSS, SCSS, JSON and JavaScript. Do not hand-edit generated files. Run `npm run build`, `npm run validate`, `npm run check` and `npm test` after changes. `npm run validate:release` rejects proposed and pending assignments.

## Documentation and family inheritance

`registry/style-profiles.json` references existing `systems` keys only. Ékole content packs inherit `ekole`; documentation reuses the same lookup. HomePage, Konnaxion and Kor stay on the common brand. In public documentation builds, proposed companions use the common brand fallback until approved; draft local preview can expose the existing proposed colors with explicit status. No additional color registry or consumer overrides.
