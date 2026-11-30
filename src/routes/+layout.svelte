<script lang="ts">
	import { browser } from '$app/env'
	import { onNavigate } from '$app/navigation'
	import Header from '#lib/components/Header.svelte'
	import '#lib/styles/app.css'

	let { children } = $props()

	// lazy load the audio player so it doesn't block the first paint
	const audioPlayer = browser
		? import('#lib/components/AudioPlayer.svelte').then((m) => m.default)
		: null

	// smooth cross-page transitions where the browser supports them
	onNavigate((navigation) => {
		if (!document.startViewTransition) return
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve()
				await navigation.complete
			})
		})
	})
</script>

<a class="skip-link" href="#content">Skip to content</a>

<Header />

<main id="content">
	{@render children()}
</main>

{#if audioPlayer}
	{#await audioPlayer then AudioPlayer}
		<AudioPlayer />
	{/await}
{/if}

<style>
	main {
		view-transition-name: main;
		max-width: var(--content-width);
		margin: 0 auto;
		padding: clamp(1.5rem, 5vw, 3.5rem) var(--gutter) var(--player-space);
	}

	.skip-link {
		position: absolute;
		top: 0.5rem;
		left: 0.5rem;
		z-index: 1000;
		padding: 0.5rem 1rem;
		border-radius: var(--radius-sm);
		background: var(--accent);
		color: var(--on-accent);
		text-decoration: none;
		transform: translateY(-200%);

		&:focus {
			transform: none;
		}
	}
</style>
