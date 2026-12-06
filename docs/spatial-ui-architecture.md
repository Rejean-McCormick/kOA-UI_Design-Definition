# Spatial UI architecture

Spatiality is continuity of context, not a requirement for three-dimensional graphics. The primary workspace remains stable; related tools emerge through anchored or docked inspectors. Use a persistent navigation model, explicit return paths and logical reading order.

## Surface roles

- **Canvas:** the stable environment; no full-screen animated background required.
- **Workspace:** primary domain task, solid and readable.
- **Inspector:** contextual details linked to the selected object; non-modal by default when the task allows.
- **Overlay:** temporary action or modal; explicit dismissal and appropriate focus management.
- **Navigation:** stable destinations even when contextual controls are collapsed.

CSS Grid, Subgrid and container queries enable adaptive workspace layouts; anchor positioning and native popovers are enhancements, not required layout mechanisms. For narrow or smartphone contexts, transform split panels into a docked sheet or full-screen view with the same state, selection and return path. Kor remains outside palette governance.

## Semantic projection contract

Stable `entityId`, `projectionId`, `selection`, `viewport` and `revision` are conceptual fields; map them to the application's actual schema, do not create a new domain model. When switching graph/tree/timeline/matrix, preserve selected entity and relevant filters; if not representable, explain why and offer recovery. Labels and provenance are explicit. Semantic zoom changes the representation, not the meaning or access rights. Never imply that proximity, glow or color alone proves a relationship, authority or evidence strength.

Offer reset/fit, keyboard navigation, text/list equivalents, and non-gesture controls. A scene or graph must not trap focus. Experimental 3D uses the same semantic input as 2D and preserves an equivalent task path. No camera motion in reduced-motion mode unless essential and explicitly user-controlled.

Pilot Orgo's queue/inspector continuity and Konstellation's projection switching; apply equivalent lightweight behavior in Light. Measure return-path success and selection preservation before expanding spatial effects.
