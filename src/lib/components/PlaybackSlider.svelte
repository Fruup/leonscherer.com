<script lang="ts">
	import { howlInstance } from '#lib/audio.ts'
	import { progress } from '#lib/progressStore.ts'

	const max = 1000

	let seeking = $state(false)
	let value = $state(0)

	// follow playback, unless the user is dragging the handle
	$effect(() => {
		const p = $progress
		if (!seeking) value = p * max
	})

	const duration = $derived.by(() => {
		void $progress // re-evaluate whenever progress ticks (duration is known after load)
		return howlInstance?.duration() ?? 0
	})

	const format = (seconds: number) => {
		if (!Number.isFinite(seconds) || seconds < 0) seconds = 0
		const m = Math.floor(seconds / 60)
		const s = Math.floor(seconds % 60)
		return `${m}:${s.toString().padStart(2, '0')}`
	}
</script>

<svelte:window onpointerup={() => (seeking = false)} />

<div class="slider">
	<span class="time">{format((value / max) * duration)}</span>
	<input
		type="range"
		min="0"
		{max}
		aria-label="Seek"
		bind:value
		style:--fill="{(value / max) * 100}%"
		onpointerdown={() => (seeking = true)}
		onchange={() => progress.set(value / max)}
	/>
	<span class="time">{format(duration)}</span>
</div>

<style>
	.slider {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.time {
		flex: none;
		min-width: 2.5em;
		font-size: 0.75rem;
		font-variant-numeric: tabular-nums;
		color: var(--muted);

		&:last-child {
			text-align: right;
		}
	}

	input {
		--track: color-mix(in oklab, var(--text) 14%, transparent);
		--track-height: 4px;
		--thumb: 14px;

		flex: 1;
		height: 20px;
		margin: 0;
		background: transparent;
		appearance: none;
		-webkit-appearance: none;
		cursor: pointer;

		&::-webkit-slider-runnable-track {
			height: var(--track-height);
			border-radius: 999px;
			background: linear-gradient(to right, var(--accent) var(--fill), var(--track) var(--fill));
		}

		&::-moz-range-track {
			height: var(--track-height);
			border-radius: 999px;
			background: var(--track);
		}

		&::-moz-range-progress {
			height: var(--track-height);
			border-radius: 999px;
			background: var(--accent);
		}

		&::-webkit-slider-thumb {
			-webkit-appearance: none;
			width: var(--thumb);
			height: var(--thumb);
			margin-top: calc((var(--track-height) - var(--thumb)) / 2);
			border: none;
			border-radius: 999px;
			background: white;
			box-shadow: 0 1px 4px rgb(0 0 0 / 0.35);
			transform: scale(0);
			transition: transform 150ms var(--ease-out);
		}

		&::-moz-range-thumb {
			width: var(--thumb);
			height: var(--thumb);
			border: none;
			border-radius: 999px;
			background: white;
			box-shadow: 0 1px 4px rgb(0 0 0 / 0.35);
			transform: scale(0);
			transition: transform 150ms var(--ease-out);
		}

		&:hover::-webkit-slider-thumb,
		&:focus-visible::-webkit-slider-thumb,
		&:active::-webkit-slider-thumb {
			transform: scale(1);
		}

		&:hover::-moz-range-thumb,
		&:focus-visible::-moz-range-thumb,
		&:active::-moz-range-thumb {
			transform: scale(1);
		}
	}
</style>
