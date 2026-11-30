<script lang="ts">
	import { page } from '$app/state'
	import { lastBlogPost } from '#lib/nav.ts'
	import { onMount } from 'svelte'
	import type { Snippet } from 'svelte'

	let {
		title = 'Blog',
		excerpt,
		tags = [],
		children,
	}: {
		title?: string
		excerpt?: string
		tags?: string[]
		children: Snippet
	} = $props()

	onMount(() => lastBlogPost.set(page.url.pathname))
</script>

<svelte:head>
	<title>{title} · Leon Scherer</title>
	{#if excerpt}<meta name="description" content={excerpt} />{/if}
</svelte:head>

<article class="post">
	<a class="back" href="/blog">← All posts</a>

	{#if tags.length}
		<ul class="tags">
			{#each tags as tag (tag)}
				<li>{tag}</li>
			{/each}
		</ul>
	{/if}

	<h1 class="title">{title}</h1>

	<div class="prose">
		{@render children()}
	</div>
</article>

<style>
	.post {
		max-width: var(--prose-width);
		margin: 0 auto;
	}

	.back {
		display: inline-block;
		margin-bottom: 1.5rem;
		font-size: 0.9rem;
		font-weight: 600;
		color: var(--muted);
		text-decoration: none;

		&:hover {
			color: var(--text);
		}
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin: 0 0 1rem;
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

	.title {
		margin: 0 0 2rem;
		font-size: clamp(2rem, 5.5vw, 3rem);
		font-weight: 800;
		letter-spacing: -0.035em;
	}

	.prose {
		font-size: 1.125rem;
		line-height: 1.75;

		:global {
			h1,
			h2 {
				margin: 2.5rem 0 0.75rem;
				font-size: 1.6rem;
				font-weight: 700;
			}

			h3 {
				margin: 2rem 0 0.5rem;
				font-size: 1.25rem;
				font-weight: 700;
			}

			p,
			ul,
			ol {
				margin: 0 0 1.25rem;
			}

			li + li {
				margin-top: 0.35rem;
			}

			blockquote {
				margin: 1.5rem 0;
				padding: 0.25rem 0 0.25rem 1.25rem;
				border-left: 3px solid var(--accent);
				color: var(--muted);
			}

			img {
				border-radius: var(--radius);
			}

			hr {
				margin: 2.5rem 0;
				border: none;
				border-top: 1px solid var(--border);
			}

			:not(pre) > code {
				padding: 0.15em 0.4em;
				font-family: var(--font-mono);
				font-size: 0.875em;
				background: var(--surface-2);
				border: 1px solid var(--border);
				border-radius: 6px;
			}

			pre {
				margin: 1.5rem 0;
				padding: 1.1rem 1.25rem;
				overflow-x: auto;

				font-family: var(--font-mono);
				font-size: 0.875rem;
				line-height: 1.65;
				tab-size: 4;

				color: light-dark(#24292f, #e6edf3);
				background: light-dark(#f6f8fa, #161b22);
				border: 1px solid var(--border);
				border-radius: var(--radius);
			}

			pre code {
				font-family: inherit;
			}

			/* syntax highlighting (mdsvex / twinkleplop tokens) */
			.tok {
				&.comment {
					color: light-dark(#6e7781, #8b949e);
					font-style: italic;
				}
				&.keyword,
				&.operator {
					color: light-dark(#cf222e, #ff7b72);
				}
				&.string,
				&.regexp {
					color: light-dark(#0a3069, #a5d6ff);
				}
				&.number,
				&.constant,
				&.boolean {
					color: light-dark(#0550ae, #79c0ff);
				}
				&.function,
				&.builtin {
					color: light-dark(#8250df, #d2a8ff);
				}
				&.type,
				&.class,
				&.tag {
					color: light-dark(#953800, #ffa657);
				}
				&.punctuation {
					color: light-dark(#57606a, #8b949e);
				}
			}
		}
	}
</style>
