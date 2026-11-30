<script lang="ts">
	import Page from '#lib/components/Page.svelte'
	import IconArrowUpRight from '#lib/icons/IconArrowUpRight.svelte'
	import { lastBlogPost } from '#lib/nav.ts'
	import { onMount } from 'svelte'

	let { data } = $props()

	onMount(() => lastBlogPost.clear())
</script>

<svelte:head>
	<title>Blog · Leon Scherer</title>
</svelte:head>

<Page
	eyebrow="Writing"
	title="Blog"
	intro="Notes on code, tools and whatever else I'm tinkering with."
>
	{#if data.posts.length}
		<ul class="posts">
			{#each data.posts as post (post.slug)}
				<li>
					<a href="/blog/{post.slug}">
						<div>
							<h2>{post.title}</h2>
							{#if post.excerpt}
								<p>{post.excerpt}</p>
							{/if}
							{#if post.tags?.length}
								<ul class="tags">
									{#each post.tags as tag (tag)}
										<li>{tag}</li>
									{/each}
								</ul>
							{/if}
						</div>
						<span class="arrow"><IconArrowUpRight /></span>
					</a>
				</li>
			{/each}
		</ul>
	{:else}
		<p class="empty">Nothing here yet — check back soon.</p>
	{/if}
</Page>

<style>
	.posts {
		display: grid;
		gap: 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		display: flex;
		align-items: flex-start;
		gap: 1.5rem;
		padding: clamp(1.25rem, 3vw, 1.75rem);

		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-sm);
		text-decoration: none;

		transition:
			transform 250ms var(--ease-out),
			box-shadow 250ms var(--ease-out),
			border-color 200ms ease;

		> div {
			flex: 1;
		}

		&:hover {
			color: inherit;
			transform: translateY(-2px);
			border-color: var(--border-strong);
			box-shadow: var(--shadow);

			.arrow {
				color: var(--on-accent);
				background: var(--accent);
				rotate: 0deg;
			}
		}
	}

	h2 {
		margin: 0;
		font-size: clamp(1.25rem, 3vw, 1.5rem);
		font-weight: 700;
	}

	p {
		margin: 0.4rem 0 0;
		color: var(--muted);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin: 1rem 0 0;
		padding: 0;
		list-style: none;

		li {
			padding: 0.15rem 0.6rem;
			border-radius: 999px;
			font-size: 0.8125rem;
			font-weight: 600;
			color: var(--accent-text);
			background: var(--accent-soft);
		}
	}

	.arrow {
		flex: none;
		display: grid;
		place-items: center;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 999px;
		color: var(--muted);
		background: var(--surface-2);
		rotate: 45deg;
		transition:
			rotate 300ms var(--ease-out),
			background-color 200ms ease,
			color 200ms ease;

		:global(svg) {
			width: 1.1rem;
			height: 1.1rem;
		}
	}

	.empty {
		color: var(--muted);
	}
</style>
