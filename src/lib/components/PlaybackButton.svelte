<script lang="ts">
	import { audioStore, togglePlayback } from '#lib/audio.ts'
	import IconPause from '#lib/icons/IconPause.svelte'
	import IconPlay from '#lib/icons/IconPlay.svelte'

	let { size = 48 }: { size?: number } = $props()
</script>

<button
	class="playback"
	style:--size="{size}px"
	aria-label={$audioStore.playing ? 'Pause' : 'Play'}
	onclick={togglePlayback}
>
	{#if $audioStore.playing}
		<IconPause />
	{:else}
		<IconPlay />
	{/if}
</button>

<style>
	.playback {
		flex: none;
		display: grid;
		place-items: center;
		width: var(--size);
		height: var(--size);
		border-radius: 999px;

		color: var(--on-accent);
		background: var(--accent);
		box-shadow:
			0 6px 16px -6px color-mix(in oklab, var(--accent) 70%, transparent),
			inset 0 1px 0 rgb(255 255 255 / 0.35);

		transition:
			width 350ms var(--ease-out),
			height 350ms var(--ease-out),
			transform 150ms var(--ease-out),
			background-color 150ms ease;

		:global(svg) {
			width: 45%;
			height: 45%;
		}

		&:hover {
			background: var(--accent-hover);
			transform: scale(1.06);
		}

		&:active {
			transform: scale(0.96);
		}
	}
</style>
