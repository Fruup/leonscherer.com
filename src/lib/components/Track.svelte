<script lang="ts">
	import type { Track } from '#lib/api/types/index.ts'
	import { audioStore, setCurrentTrackById, togglePlayback } from '#lib/audio.ts'
	import IconAudioPlaying from '#lib/assets/IconAudioPlaying.svelte'
	import IconPause from '#lib/icons/IconPause.svelte'
	import IconPlay from '#lib/icons/IconPlay.svelte'

	let { track }: { track: Track } = $props()

	const size = 400
	const coverUrl = $derived(`${track.coverUrl}?w=${size}&h=${size}&fit=crop`)

	const current = $derived($audioStore.tracks[$audioStore.currentTrackIndex]?.id === track.id)
	const playing = $derived(current && $audioStore.playing)

	const onclick = () => (current ? togglePlayback() : setCurrentTrackById(track.id, true))
</script>

<button type="button" class="track" class:current {onclick} aria-pressed={playing}>
	<div class="cover">
		<img src={coverUrl} alt="" loading="lazy" decoding="async" width={size} height={size} />

		<span class="overlay" aria-hidden="true">
			<span class="play">
				{#if playing}<IconPause />{:else}<IconPlay />{/if}
			</span>
		</span>

		{#if current}
			<span class="badge" aria-hidden="true"><IconAudioPlaying /></span>
		{/if}
	</div>

	<span class="title">{track.title}</span>
</button>

<style>
	.track {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		width: 100%;
		text-align: left;
	}

	.cover {
		position: relative;
		aspect-ratio: 1;
		overflow: hidden;
		border-radius: var(--radius);
		background: var(--surface-2);
		box-shadow: var(--shadow);
		outline: 2px solid transparent;
		outline-offset: 3px;

		transition:
			transform 300ms var(--ease-out),
			box-shadow 300ms var(--ease-out),
			outline-color 200ms ease;

		img {
			width: 100%;
			height: 100%;
			object-fit: cover;
			transition: scale 500ms var(--ease-out);
		}
	}

	.overlay {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		background: linear-gradient(to top, rgb(0 0 0 / 0.45), transparent 60%);
		opacity: 0;
		transition: opacity 200ms ease;
	}

	.play {
		display: grid;
		place-items: center;
		width: 3.25rem;
		height: 3.25rem;
		border-radius: 999px;
		color: var(--on-accent);
		background: var(--accent);
		box-shadow: var(--shadow-lg);
		translate: 0 8px;
		transition: translate 300ms var(--ease-out);

		:global(svg) {
			width: 45%;
			height: 45%;
		}
	}

	.badge {
		position: absolute;
		left: 0.6rem;
		bottom: 0.6rem;
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		padding: 0.4rem;
		border-radius: 999px;
		color: var(--on-accent);
		background: var(--accent);
		box-shadow: var(--shadow);
		transition: opacity 200ms ease;
	}

	.title {
		padding: 0 0.15rem;
		font-size: 0.95rem;
		font-weight: 600;
		line-height: 1.3;
		color: var(--muted);
		transition: color 150ms ease;
	}

	.track:hover,
	.track:focus-visible {
		.cover {
			transform: translateY(-4px);
			box-shadow: var(--shadow-lg);
		}

		.cover img {
			scale: 1.04;
		}

		.overlay {
			opacity: 1;
		}

		.play {
			translate: 0 0;
		}

		.badge {
			opacity: 0;
		}

		.title {
			color: var(--text);
		}
	}

	.track:focus-visible {
		outline: none;

		.cover {
			outline-color: var(--accent);
		}
	}

	.current {
		.cover {
			outline-color: var(--accent);
		}

		.title {
			color: var(--text);
		}
	}
</style>
