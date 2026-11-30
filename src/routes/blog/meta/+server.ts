import type { BlogMeta } from '#lib/helpers/types.ts'
import type { RequestHandler } from './$types'

export const GET: RequestHandler = async () => {
	const blogs = import.meta.glob<{ metadata: Omit<BlogMeta, 'slug'> }>('/content/blog/*.svx')

	const posts: BlogMeta[] = await Promise.all(
		Object.entries(blogs).map(async ([path, resolver]) => {
			const slug = path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.'))
			const { metadata } = await resolver()
			return { slug, ...metadata }
		}),
	)

	const released = posts.filter((post) => !post.release || Date.now() >= Date.parse(post.release))

	return Response.json(released)
}
