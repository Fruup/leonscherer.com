import type { BlogMeta } from '#lib/helpers/types.ts'
import { error } from '@sveltejs/kit'
import type { Component } from 'svelte'
import type { PageLoad } from './$types'

interface BlogModule {
	default: Component
	metadata: Omit<BlogMeta, 'slug'>
}

export const load: PageLoad = async ({ params }) => {
	const posts = import.meta.glob<BlogModule>('/content/blog/*.svx')
	const match = Object.keys(posts).find((filename) => filename.endsWith(`/${params.slug}.svx`))

	if (!match) error(404, 'Not found')

	const post = await posts[match]()

	if (post.metadata.release && Date.now() < Date.parse(post.metadata.release)) {
		error(404, 'Not found')
	}

	return {
		component: post.default,
		metadata: post.metadata,
	}
}
