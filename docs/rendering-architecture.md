# Rendering architecture

## Rendering layers

1. **Semantic DOM / native views:** all essential actions, navigation, forms, headings, tables and status messages. This layer owns accessible names, focus and interaction semantics.
2. **CSS and SVG:** architecture, material surfaces, icons, charts and small/medium graphs. Use stable entity IDs and explicit labels. Do not replace readable content with images.
3. **Canvas and workers:** opt-in for a measured DOM/SVG bottleneck. Keep accessible selection and a synchronized list/inspector in DOM. Move graph layout computation off the main thread when supported; transfer compact arrays, cancel obsolete requests and discard stale responses by revision.
4. **WebGL / WebGPU:** specialized and experimental respectively. Feature detect, bound pixel ratio and memory, pause offscreen rendering, handle context/device loss and provide a 2D fallback. No critical action may depend on a GPU scene.

## Renderer contract

Input: immutable semantic snapshot, revision, stable entity IDs, relationships, selection, viewport and appearance tokens. Output: visual projection plus semantic hit/selection events. Renderer does not own domain state, permission rules, graph meaning or synchronization. Maintain one source for selection and camera state per workspace. An asynchronous layout result must not overwrite a newer revision.

Choose SVG first for accessible bounded graphs. Compare D3 (custom scales/layouts) with Cytoscape.js (graph-focused engine) if the current renderer cannot meet requirements; do not install both by default. Three.js, React Three Fiber and Threlte are only candidates for real 3D tasks. React Three Fiber and Threlte are framework bindings, not independent engines; choose the binding matching the host. WGSL is a shader language for WebGPU, not a UI toolkit.

## Benchmarks and gates

Use deterministic real-domain fixtures at small, medium and maximum supported sizes; record device, browser, node/edge count, visible labels, render time, interaction latency, frame-time percentiles, memory, initialization cost and bundle delta. Compare against existing implementation, including keyboard navigation and reduced motion. Approve a new renderer only if it improves a measured workflow without compromising the semantic equivalent. The repository supplies policy, not performance claims or a renderer benchmark result.

Reference: [SVG](https://developer.mozilla.org/en-US/docs/Web/SVG), [Canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API), [WebGPU](https://www.w3.org/TR/webgpu/).
