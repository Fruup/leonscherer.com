<script lang="ts">
	import { audioStore, getCurrentTrack } from '#lib/audio.ts'
	import IconChevron from '#lib/icons/IconChevron.svelte'
	import { onMount } from 'svelte'
	import { slide } from 'svelte/transition'
	import PlaybackButton from './PlaybackButton.svelte'
	import PlaybackSlider from './PlaybackSlider.svelte'

	let ready = $state(false)
	let expanded = $state(false)

	const currentTrack = $derived(getCurrentTrack($audioStore))

	onMount(() => {
		const timeout = setTimeout(() => (ready = true), 400)
		return () => clearTimeout(timeout)
	})

	// expand the player as soon as playback starts
	$effect(() => {
		if ($audioStore.playing && !$audioStore.wasPlaying) expanded = true
	})
</script>

{#if currentTrack}
	<aside class="player" class:ready class:expanded aria-label="Audio player">
		<div class="row">
			<img
				class="cover"
				src={`${currentTrack.coverUrl}?w=128&h=128&fit=crop`}
				alt=""
				width="56"
				height="56"
			/>

			<div class="meta">
				<span class="title">{currentTrack.title}</span>
				{#if currentTrack.coverArtist?.url}
					<span class="credit">
						Cover art by
						<a href={currentTrack.coverArtist.url} target="_blank" rel="noreferrer">
							{currentTrack.coverArtist.name}
						</a>
					</span>
				{:else}
					<span class="credit">Leon Scherer</span>
				{/if}
			</div>

			<PlaybackButton size={expanded ? 48 : 40} />

			<button
				class="toggle"
				aria-label={expanded ? 'Collapse player' : 'Expand player'}
				aria-expanded={expanded}
				onclick={() => (expanded = !expanded)}
			>
				<IconChevron />
			</button>
		</div>

		{#if expanded}
			<div class="progress" transition:slide={{ duration: 250 }}>
				<PlaybackSlider />
			</div>
		{/if}
	</aside>
{/if}

<style>
	.player {
		view-transition-name: player;
		position: fixed;
		z-index: 90;
		left: 50%;
		bottom: max(0.75rem, env(safe-area-inset-bottom));

		width: min(420px, calc(100% - 1.5rem));
		padding: 0.5rem;

		color: var(--text);
		background: var(--surface-glass);
		backdrop-filter: saturate(180%) blur(20px);
		-webkit-backdrop-filter: saturate(180%) blur(20px);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-lg);

		opacity: 0;
		translate: -50% 120%;
		transition:
			translate 500ms var(--ease-out),
			opacity 300ms ease,
			width 350ms var(--ease-out),
			padding 350ms var(--ease-out);

		&.ready {
			opacity: 1;
			translate: -50% 0;
		}

		&.expanded {
			width: min(640px, calc(100% - 1.5rem));
			padding: 0.75rem 0.75rem 0.5rem;
		}
	}

	.row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.cover {
		flex: none;
		width: 40px;
		height: 40px;
		object-fit: cover;
		border-radius: 10px;
		background: var(--surface-2);
		box-shadow: var(--shadow-sm);
		transition:
			width 350ms var(--ease-out),
			height 350ms var(--ease-out);

		.expanded & {
			width: 56px;
			height: 56px;
		}
	}

	.meta {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		line-height: 1.3;
	}

	.title {
		font-weight: 700;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.credit {
		font-size: 0.8125rem;
		color: var(--muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;

		a {
			color: inherit;
			text-decoration-thickness: 1px;

			&:hover {
				color: var(--accent-text);
			}
		}
	}

	.toggle {
		flex: none;
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 999px;
		color: var(--muted);

		:global(svg) {
			width: 1.1rem;
			height: 1.1rem;
			transition: rotate 300ms var(--ease-out);
		}

		&:hover {
			color: var(--text);
			background: var(--surface-2);
		}

		.expanded & :global(svg) {
			rotate: 180deg;
		}
	}

	.progress {
		padding: 0.5rem 0.25rem 0;
	}
</style>
