<script lang="ts">let { children, material = 'mineral', class: className = '' } = $props();</script>
<section class={`${material === 'crystal' ? 'koa-crystal koa-context-panel' : 'koa-mineral'} ${className}`}>{@render children?.()}</section>
