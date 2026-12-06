# Motion architecture

Motion is a presentation of an already-authoritative state change, never the state itself. Use the canonical timing tokens in the appearance registry (fast feedback, normal context change, slow complex transition). Native platform equivalents may map those durations. Springs need settling and interruption tests; they need not imitate fixed-duration CSS exactly.

| Intent | Technique | Reduced-motion equivalent |
| --- | --- | --- |
| Control acknowledgement | Short opacity/edge change | Immediate state change |
| Inspector opening | Small displacement and opacity | Immediate open with focus management |
| Reordering | Keyed FLIP/layout animation | Immediate reorder preserving focus |
| Projection switch | Stable IDs, matched transition or crossfade | Immediate switch with persistent selection |
| Background status | Static indicator or bounded one-shot cue | Static indicator and explicit text |

Prefer CSS/WAAPI for web primitives, Svelte native Spring/Tween/FLIP/crossfade for Konstellation, and native platform APIs for Kor after verification. Motion for React is optional when layout animation is demonstrably valuable. Rive is optional for bounded vector state machines; map app state to animation inputs and expose textual status. View Transitions may support route continuity when the framework integration is compatible; feature detect and handle focus and scroll explicitly. Do not run multiple animation engines on the same element.

## State and interruption

An action commits through the application. Only then does presentation reflect pending/confirmed/error state. Cancel or retarget obsolete animations; prevent delayed navigation or stale completions from changing state. Never delay focus, interaction, confirmation or reading until an effect finishes. Preserve selection by ID, not DOM order. No infinite decorative pulsing; pause decorative motion when offscreen. Respect OS preferences and an explicit user reduction override; transitions must not be necessary to understand a result.

## Acceptance

Test rapid open/close, navigation during animation, interrupted drag, layout changes, reduced motion and keyboard-only operation. Record frame timing on a representative lower-powered device. Verify that a user can distinguish pending from confirmed state with animation disabled.

References: [Svelte motion](https://svelte.dev/docs/svelte/svelte-motion), [Motion layout](https://motion.dev/docs/react-layout-animations), [View Transitions](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API).
