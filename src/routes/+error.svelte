<script lang="ts">
	import { page } from '$app/state'
	import Page from '#lib/components/Page.svelte'
</script>

<svelte:head>
	<title>{page.status} · Leon Scherer</title>
</svelte:head>

<Page
	eyebrow="Error {page.status}"
	title={page.status === 404 ? 'Nothing to hear here.' : 'Something went wrong.'}
	intro={page.status === 404
		? "The page you're looking for doesn't exist (or isn't released yet)."
		: page.error?.message}
>
	<a class="home" href="/music">Back to the music →</a>
</Page>

<style>
	.home {
		font-weight: 700;
	}
</style>
