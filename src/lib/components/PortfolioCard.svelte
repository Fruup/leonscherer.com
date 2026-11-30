<script lang="ts">
	import IconArrowUpRight from '#lib/icons/IconArrowUpRight.svelte'

	let {
		title,
		imgUrl,
		text,
		tech,
		link,
	}: {
		title: string
		imgUrl?: string
		text: string
		tech: string[]
		link?: string
	} = $props()
</script>

<article class:has-image={!!imgUrl}>
	{#if imgUrl}
		<img src={imgUrl} alt="" loading="lazy" />
	{/if}

	<div class="body">
		<h2>
			{#if link}
				<a href={link} target="_blank" rel="noreferrer">{title} <IconArrowUpRight /></a>
			{:else}
				{title}
			{/if}
		</h2>

		<p>{text}</p>

		<ul class="tech" aria-label="Technologies">
			{#each tech as item (item)}
				<li>{item}</li>
			{/each}
		</ul>
	</div>
</article>

<style>
	article {
		display: grid;
		gap: 1.5rem;
		padding: clamp(1.25rem, 3vw, 1.75rem);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-sm);

		&.has-image {
			grid-template-columns: 160px 1fr;

			@media (max-width: 600px) {
				grid-template-columns: 1fr;
			}
		}
	}

	img {
		width: 100%;
		aspect-ratio: 1;
		object-fit: cover;
		border-radius: var(--radius);
		box-shadow: var(--shadow);
	}

	h2 {
		margin: 0;
		font-size: 1.4rem;
		font-weight: 700;

		a {
			display: inline-flex;
			align-items: center;
			gap: 0.3rem;
		}

		:global(svg) {
			width: 1.1rem;
			height: 1.1rem;
		}
	}

	p {
		margin: 0.6rem 0 0;
		color: var(--muted);
	}

	.tech {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin: 1.25rem 0 0;
		padding: 0;
		list-style: none;

		li {
			padding: 0.2rem 0.7rem;
			border-radius: 999px;
			font-size: 0.8125rem;
			font-weight: 600;
			background: var(--surface-2);
			border: 1px solid var(--border);
		}
	}
</style>
