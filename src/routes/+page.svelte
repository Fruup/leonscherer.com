<script lang="ts">
	import { goto } from '$app/navigation'
	import { onMount } from 'svelte'

	// "/" is redirected to "/music" by Netlify (see static/_redirects); this is a client-side fallback.
	onMount(() => goto('/music', { replaceState: true }))
</script>

<svelte:head>
	<title>Leon Scherer</title>
</svelte:head>
