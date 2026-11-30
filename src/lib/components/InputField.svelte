<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements'

	let {
		label,
		name,
		value = $bindable(''),
		rows = 1,
		type = 'text',
		required = false,
		autocomplete,
	}: {
		label: string
		name: string
		value?: string
		rows?: number
		type?: HTMLInputAttributes['type']
		required?: boolean
		autocomplete?: HTMLInputAttributes['autocomplete']
	} = $props()
</script>

<div class="field">
	{#if rows === 1}
		<input id={name} {name} {type} {required} {autocomplete} placeholder=" " bind:value />
	{:else}
		<textarea id={name} {name} {rows} {required} placeholder=" " bind:value></textarea>
	{/if}
	<label for={name}>{label}</label>
</div>

<style>
	.field {
		position: relative;
	}

	input,
	textarea {
		display: block;
		width: 100%;
		padding: 1.5rem 1rem 0.6rem;

		background: var(--surface);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius);
		outline: none;

		transition:
			border-color 150ms ease,
			box-shadow 150ms ease;

		&:hover {
			border-color: color-mix(in oklab, var(--text) 30%, transparent);
		}

		&:focus {
			border-color: var(--accent);
			box-shadow: 0 0 0 4px var(--accent-soft);
		}
	}

	textarea {
		resize: vertical;
		min-height: 8rem;
	}

	label {
		position: absolute;
		top: 1.05rem;
		left: 1rem;
		color: var(--muted);
		pointer-events: none;
		transform-origin: left top;
		transition:
			translate 200ms var(--ease-out),
			scale 200ms var(--ease-out),
			color 150ms ease;
	}

	input:focus + label,
	input:not(:placeholder-shown) + label,
	textarea:focus + label,
	textarea:not(:placeholder-shown) + label {
		translate: 0 -0.6rem;
		scale: 0.78;
		font-weight: 600;
	}

	input:focus + label,
	textarea:focus + label {
		color: var(--accent-text);
	}
</style>
