<script lang="ts">
	import { audioStore } from '#lib/audio.ts'
	import Page from '#lib/components/Page.svelte'
	import Track from '#lib/components/Track.svelte'
</script>

<svelte:head>
	<title>Music · Leon Scherer</title>
	<meta name="description" content="Original music by Leon Scherer." />
</svelte:head>

<Page
	eyebrow="Listen"
	title="Music"
	intro="Pieces I've written over the last couple of years. Pick a cover to start listening — the music keeps playing while you browse the rest of the site."
>
	<ul class="grid">
		{#each $audioStore.tracks as track, i (track.id)}
			<li style:--i={i}>
				<Track {track} />
			</li>
		{/each}
	</ul>
</Page>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(170px, 40vw), 1fr));
		gap: clamp(1rem, 3vw, 1.75rem);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		animation: rise 500ms var(--ease-out) both;
		animation-delay: calc(min(var(--i), 12) * 45ms);
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(16px);
		}
	}
</style>
