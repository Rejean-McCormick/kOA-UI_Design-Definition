<script lang="ts">let { children, class: className = '', ...rest } = $props();</script>
<section {...rest} class={`facet-surface ${className}`}>{@render children?.()}</section>
