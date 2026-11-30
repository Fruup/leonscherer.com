<script lang="ts">
	import type { Snippet } from 'svelte'

	let {
		title,
		eyebrow,
		intro,
		narrow = false,
		children,
	}: {
		title?: string
		eyebrow?: string
		intro?: string
		narrow?: boolean
		children: Snippet
	} = $props()
</script>

<div class="page" class:narrow>
	{#if title}
		<header>
			{#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
			<h1>{title}</h1>
			{#if intro}<p class="intro">{intro}</p>{/if}
		</header>
	{/if}

	{@render children()}
</div>

<style>
	.page.narrow {
		max-width: var(--prose-width);
		margin: 0 auto;
	}

	header {
		margin-bottom: clamp(2rem, 5vw, 3rem);
	}

	.eyebrow {
		margin: 0 0 0.5rem;
		font-size: 0.8125rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--accent-text);
	}

	h1 {
		margin: 0;
		font-size: clamp(2.25rem, 6vw, 3.5rem);
		font-weight: 800;
		letter-spacing: -0.035em;
	}

	.intro {
		max-width: 56ch;
		margin: 0.75rem 0 0;
		font-size: 1.125rem;
		color: var(--muted);
	}
</style>
