import api from '#lib/api/index.ts'

export const load = async ({ setHeaders }) => {
	// Cache rendered pages at Netlify's edge so bots/crawlers don't hit Sanity on every request.
	// Fresh for 1h, then served stale for up to a day while revalidating in the background.
	setHeaders({
		'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=3600, stale-while-revalidate=86400',
	})

	// load track meta data
	const tracks = await api.getTracks()

	return { tracks }
}
