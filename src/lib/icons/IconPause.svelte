<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements'

	let props: SVGAttributes<SVGSVGElement> = $props()
</script>

<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
	<rect x="6" y="4.5" width="4" height="15" rx="1.25" />
	<rect x="14" y="4.5" width="4" height="15" rx="1.25" />
</svg>
