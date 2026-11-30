<script lang="ts">
	import { page } from '$app/state'
	import { afterNavigate } from '$app/navigation'
	import IconArrowUpRight from '#lib/icons/IconArrowUpRight.svelte'
	import IconClose from '#lib/icons/IconClose.svelte'
	import IconGitHub from '#lib/icons/IconGitHub.svelte'
	import IconInstagram from '#lib/icons/IconInstagram.svelte'
	import IconMenu from '#lib/icons/IconMenu.svelte'
	import Logo from '#lib/icons/Logo.svelte'
	import { lastBlogPost, pages, socials } from '#lib/nav.ts'

	let menuOpen = $state(false)

	afterNavigate(() => (menuOpen = false))

	const isActive = (href: string) => page.url.pathname.startsWith(href)

	// "Blog" brings you back to the post you were last reading, unless you're already in the blog
	const hrefFor = (href: string) =>
		href === '/blog' && !isActive('/blog') ? (lastBlogPost.get() ?? href) : href
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (menuOpen = false)} />

<header>
	<div class="inner">
		<a class="brand" href="/music" aria-label="Leon Scherer, home">
			<Logo />
			<span>Leon Scherer</span>
		</a>

		<nav class="pages" aria-label="Main">
			{#each pages as { href, label } (href)}
				<a
					href={hrefFor(href)}
					class:active={isActive(href)}
					aria-current={isActive(href) ? 'page' : undefined}
				>
					{label}
				</a>
			{/each}
		</nav>

		<div class="social">
			<a class="icon-link" href={socials.instagram} target="_blank" rel="noreferrer">
				<IconInstagram />
				<span class="visually-hidden">Instagram</span>
			</a>
			<a class="icon-link" href={socials.github} target="_blank" rel="noreferrer">
				<IconGitHub />
				<span class="visually-hidden">GitHub</span>
			</a>
			<a class="text-link" href={socials.thesis} target="_blank" rel="noreferrer">
				Thesis <IconArrowUpRight />
			</a>
		</div>

		<button
			class="menu-button"
			aria-label={menuOpen ? 'Close menu' : 'Open menu'}
			aria-expanded={menuOpen}
			aria-controls="mobile-menu"
			onclick={() => (menuOpen = !menuOpen)}
		>
			{#if menuOpen}<IconClose />{:else}<IconMenu />{/if}
		</button>
	</div>

	{#if menuOpen}
		<nav id="mobile-menu" class="mobile-menu" aria-label="Main">
			{#each pages as { href, label }, i (href)}
				<a
					href={hrefFor(href)}
					class:active={isActive(href)}
					aria-current={isActive(href) ? 'page' : undefined}
					style:--i={i}
				>
					{label}
				</a>
			{/each}

			<div class="mobile-social">
				<a class="icon-link" href={socials.instagram} target="_blank" rel="noreferrer">
					<IconInstagram />
					<span class="visually-hidden">Instagram</span>
				</a>
				<a class="icon-link" href={socials.github} target="_blank" rel="noreferrer">
					<IconGitHub />
					<span class="visually-hidden">GitHub</span>
				</a>
				<a class="text-link" href={socials.thesis} target="_blank" rel="noreferrer">
					Bachelor's thesis <IconArrowUpRight />
				</a>
			</div>
		</nav>
	{/if}
</header>

<style>
	header {
		view-transition-name: header;
		position: sticky;
		top: 0;
		z-index: 100;

		background: color-mix(in oklab, var(--bg) 78%, transparent);
		backdrop-filter: saturate(180%) blur(16px);
		-webkit-backdrop-filter: saturate(180%) blur(16px);
		border-bottom: 1px solid var(--border);
	}

	.inner {
		display: flex;
		align-items: center;
		gap: 1.5rem;

		max-width: var(--content-width);
		height: var(--header-height);
		margin: 0 auto;
		padding: 0 var(--gutter);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;

		font-weight: 700;
		font-size: 1.1rem;
		letter-spacing: -0.01em;
		text-decoration: none;
		white-space: nowrap;

		&:hover {
			color: inherit;
		}

		:global(svg) {
			width: 28px;
			height: 28px;
			transition: transform 300ms var(--ease-out);
		}

		&:hover :global(svg) {
			transform: rotate(-12deg) scale(1.08);
		}
	}

	.pages {
		display: flex;
		gap: 0.25rem;
		margin: 0 auto;
		padding: 0.25rem;

		background: var(--surface-2);
		border: 1px solid var(--border);
		border-radius: 999px;

		a {
			padding: 0.35rem 0.95rem;
			border-radius: 999px;

			font-size: 0.925rem;
			font-weight: 600;
			color: var(--muted);
			text-decoration: none;

			transition:
				color 150ms ease,
				background-color 150ms ease,
				box-shadow 150ms ease;

			&:hover {
				color: var(--text);
			}

			&.active {
				color: var(--text);
				background: var(--surface);
				box-shadow: var(--shadow-sm);
			}
		}
	}

	.social,
	.mobile-social {
		display: flex;
		align-items: center;
		gap: 0.25rem;
	}

	.icon-link {
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		border-radius: 999px;
		color: var(--muted);
		transition:
			color 150ms ease,
			background-color 150ms ease;

		:global(svg) {
			width: 1.15rem;
			height: 1.15rem;
		}

		&:hover {
			color: var(--text);
			background: var(--surface-2);
		}
	}

	.text-link {
		display: inline-flex;
		align-items: center;
		gap: 0.2rem;
		padding: 0.35rem 0.75rem;
		border-radius: 999px;

		font-size: 0.875rem;
		font-weight: 600;
		color: var(--muted);
		text-decoration: none;
		white-space: nowrap;

		:global(svg) {
			width: 0.9rem;
			height: 0.9rem;
		}

		&:hover {
			color: var(--text);
			background: var(--surface-2);
		}
	}

	.menu-button {
		display: none;
		place-items: center;
		width: 2.5rem;
		height: 2.5rem;
		margin-left: auto;
		border-radius: 999px;

		:global(svg) {
			width: 1.4rem;
			height: 1.4rem;
		}

		&:hover {
			background: var(--surface-2);
		}
	}

	.mobile-menu {
		display: none;
	}

	@media (max-width: 760px) {
		.pages,
		.social {
			display: none;
		}

		.menu-button {
			display: grid;
		}

		.mobile-menu {
			display: flex;
			flex-direction: column;
			gap: 0.25rem;
			height: calc(100dvh - var(--header-height));
			background: var(--bg);
			padding: 1.5rem var(--gutter);
			overflow-y: auto;

			> a {
				padding: 0.5rem 0;
				font-size: 2rem;
				font-weight: 700;
				letter-spacing: -0.02em;
				color: var(--muted);
				text-decoration: none;
				animation: menu-in 350ms var(--ease-out) both;
				animation-delay: calc(var(--i) * 40ms);

				&.active {
					color: var(--text);
				}

				&.active::after {
					content: '';
					display: inline-block;
					width: 0.4rem;
					height: 0.4rem;
					margin-left: 0.6rem;
					border-radius: 999px;
					background: var(--accent);
					vertical-align: middle;
				}
			}
		}

		.mobile-social {
			margin-top: auto;
			padding-top: 1.5rem;
			border-top: 1px solid var(--border);
		}
	}

	@keyframes menu-in {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
	}
</style>
