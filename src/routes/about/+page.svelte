<script lang="ts">
	import Page from '#lib/components/Page.svelte'

	const sections = [
		{
			heading: 'If you are an artist',
			text: 'and you find one of your artworks fits a piece of music I wrote, send me a message because I would love to use it as cover art!',
		},
		{
			heading: 'If you are a game developer or filmmaker',
			text: 'and you need music or sound effects for your project, I would gladly be part of the team.',
		},
		{
			heading: 'If you like this website',
			text: 'and you are in need of one yourself, I can offer you experience with full-stack web development using React, Vue and Svelte (with which this page was created).',
		},
		{
			heading: 'Anyway',
			text: 'thank you so much for spending a minute to look at my work 😊',
		},
	]
</script>

<svelte:head>
	<title>About · Leon Scherer</title>
</svelte:head>

<Page
	narrow
	eyebrow="About"
	title="Hey, I'm Leon."
	intro="I'm a computer science enthusiast currently living in Mainz, Germany. In my free time I like to code and make music. Here's what this website could mean to you:"
>
	<div class="sections">
		{#each sections as { heading, text } (heading)}
			<section>
				<h2>{heading}<span class="ellipsis">…</span></h2>
				<p><span class="ellipsis">…</span>{text}</p>
			</section>
		{/each}
	</div>

	<footer class="legal">
		<h2>Legal information</h2>
		<address>
			Leon Scherer<br />
			c/o autorenglück.de<br />
			Franz-Mehring-Str. 15<br />
			01237 Dresden
		</address>
	</footer>
</Page>

<style>
	.sections {
		display: grid;
		gap: 0.75rem;
	}

	section {
		padding: 1.25rem 1.5rem;
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-sm);
	}

	h2 {
		margin: 0;
		font-size: 1.2rem;
		font-weight: 700;
	}

	p {
		margin: 0.35rem 0 0;
		color: var(--muted);
	}

	.ellipsis {
		color: var(--accent);
		font-weight: 700;
	}

	.legal {
		margin-top: 3rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--border);
		font-size: 0.9rem;
		color: var(--muted);

		h2 {
			margin-bottom: 0.5rem;
			font-size: 0.8125rem;
			letter-spacing: 0.1em;
			text-transform: uppercase;
		}

		address {
			font-style: normal;
		}
	}
</style>
