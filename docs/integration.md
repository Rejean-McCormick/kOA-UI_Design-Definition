# Integration contracts

## Dependency direction

`registry/appearance.json → generator → versioned dist artifacts → consuming system → native components`

A system may own layout, local interaction and domain semantics. It may not define a competing brand or companion palette. Koali Spaces' existing appearance authority, if used as a shell, should consume this registry or a versioned generated output; it must not become an independently editable color source. Integration is build-time/local-first by default, not a required remote color service.

## Web contract

Import `dist/tokens.css` once, and optionally `adapters/primitives.css`. Set `data-koa-system` and `data-koa-theme` on the app root (or document root); set `class="koa-ui"` for the reference primitives. For portals rendered outside that root, place them inside it or apply the same context to their container. Do not let a theme selector erase the companion scope. The brand remains the same in nested system contexts.

Use `--koa-brand-primary`, `--koa-companion`, `--koa-on-companion`, `--koa-surface`, `--koa-text`, `--koa-focus`, `--koa-status-danger` and the other generated semantic variables. `--koa-density` follows the system profile. Use `data-koa-opaque="true"` on the `.koa-ui` root for an explicit no-transparency preference.

### React / Next.js

Load shared CSS in the root layout and pass the active system ID and appearance mode as controlled application state. Persist explicit user preferences locally; use OS appearance only as an initial default. For SSR, ensure the server and initial client agree on the mode to avoid flash or hydration mismatch. React Context can distribute system/mode, not new colors.

```jsx
import { ConfigProvider, theme } from 'antd';
import { antDesignConfig } from 'koa-ambient-ui/antd';
import 'koa-ambient-ui/tokens.css';
import 'koa-ambient-ui/primitives.css';

export function OrgoTheme({ children, mode = 'light' }) {
  return (
    <main className="koa-ui" data-koa-system="orgo" data-koa-theme={mode}>
      <ConfigProvider theme={antDesignConfig({systemId:'orgo', mode, antdTheme:theme, compact:true})}>
        {children}
      </ConfigProvider>
    </main>
  );
}
```

Use the Ant Design adapter **only where Ant Design 5 is actually installed**. The adapter is a starter token mapping, not an exhaustive theme for every component or version. Review AntD portals, contrast, focus and generated interaction states in the deployed app. For non-AntD React use CSS and native components directly. Motion for React is an optional addition, not a required dependency.

### Svelte / Astro

Import the CSS in a shared layout. Wrap each interactive island with consistent system/mode context or place it under the themed document root. Use stable keyed blocks for semantic objects and `svelte/motion` where needed. Respect reduced-motion preference before enabling spring/FLIP transitions. Astro islands are an optional hydration optimization, not a requirement to alter the architecture.

```svelte
<script>
  import 'koa-ambient-ui/tokens.css';
  import 'koa-ambient-ui/primitives.css';
  let { mode = 'light', children } = $props();
</script>
<div class="koa-ui" data-koa-system="konstellation" data-koa-theme={mode}>
  {@render children?.()}
</div>
```

### Static HTML / Ékole / Konstellation Light

Copy or bundle the versioned CSS outputs locally; never load a live mutable file from a branch. Use stable IDs and native DOM APIs. The HTML preview in `examples/` demonstrates a root scope, mode switch, system switch, status labels, an inspector, and opaque mode without a framework. Include the same version in offline cache manifests and invalidate the cache when the release changes.

### Moodle / UCKK

In the supported theme build, load `dist/tokens.css` after base theme styles or import `dist/tokens.scss` for Sass use at build time. SCSS exposes the brand and companion map; the complete runtime token set remains in CSS/JSON. Scope overrides to the theme and set the system ID on the body/root via a supported layout/template. Prefer Mustache overrides and supported component extension points. Follow the JavaScript and cache-purge mechanisms of the actual Moodle version. Validate grading, login and navigation after theme updates.

### Native mobile / Kor

Use `dist/tokens.json` at build time; the exact binding depends on the verified framework. Use the shared brand, theme and primitive tokens for the mobile interface directly, without resolving a system entry. Where projecting another system, resolve that system by its own ID within the content subtree; remove its scope when returning to the host. Native motion and haptics follow platform accessibility and user preferences. Do not ship browser-only CSS effects as a requirement for native screens.

### Python / desktop utilities

```python
import json
from pathlib import Path

appearance = json.loads(Path('dist/tokens.json').read_text(encoding='utf-8'))
brand = appearance['brand']['primary']
system = appearance['systems']['ekole']
companion = system['effectiveCompanion']
```

Use native toolkits' styles or existing HTML templates. No migration to Qt, QML or another toolkit is required. Adapt only the primitives supported by the actual renderer.

## Progressive enhancement matrix

| Primitive | Baseline | Optional enhancement |
| --- | --- | --- |
| Material | Solid surface, visible edge | backdrop-filter, color-mix |
| Layout | Flex/Grid, normal flow | Container queries, Subgrid |
| Context | Accessible explicit controls | Native popover / CSS anchor positioning with fallback |
| Motion | Immediate state change | CSS/WAAPI, View Transitions, framework motion |
| Graph | DOM/SVG + list | Canvas, Workers, WebGL/WebGPU |
| Typography | System sans and mono | Licensed variable fonts |

Feature-detect optional APIs, keep no-effect alternatives, and test the actual browser and device targets. Avoid applying `will-change` or expensive blur globally.

See [Rendering architecture](rendering-architecture.md), [Motion architecture](motion-architecture.md), [Spatial UI architecture](spatial-ui-architecture.md), [Digital materials](digital-materials.md) and [Progressive enhancement](progressive-enhancement.md) for detailed integration gates.

## Reference component CSS

Load `components/reference.css` after tokens and primitives. The source examples in `adapters/react`, `adapters/svelte` and `adapters/moodle` are not packaged runtime libraries. The showcase is a historical compatibility reference. The selected runnable visual reference is `reference/facet/index.html`; port the styling and interaction contracts from [Facet](facet-design.md), using the canonical tokens. The standalone `components/facet.css` includes document-level selectors and must be scoped or adapted for existing apps. Consumer tests are still required.
