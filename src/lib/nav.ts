export const pages = [
	{ href: '/music', label: 'Music' },
	{ href: '/blog', label: 'Blog' },
	{ href: '/about', label: 'About' },
	{ href: '/contact', label: 'Contact' },
] as const

export const socials = {
	instagram: 'https://instagram.com/leonmaj7',
	github: 'https://github.com/Fruup',
	thesis: 'https://thesis.leonscherer.com/',
}

/** Last visited blog post, so the "Blog" link can bring you back to where you were reading. */
export const lastBlogPost = {
	get: () => (typeof localStorage !== 'undefined' && localStorage.getItem('lastBlogPost')) || null,
	set: (path: string) => localStorage.setItem('lastBlogPost', path),
	clear: () => localStorage.removeItem('lastBlogPost'),
}
