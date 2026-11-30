import adapter from '@sveltejs/adapter-netlify'
import { sveltekit } from '@sveltejs/kit/vite'
import { mdsvex } from 'mdsvex'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [
		mdsvex({
			extensions: ['.svx'],
			templates: { default: '#lib/BlogLayout.svelte' },
			highlight: { languages: { git: 'bash' } },
		}),
		sveltekit({
			adapter: adapter({ nodeVersion: 'nodejs24.x' }),
			extensions: ['.svelte', '.svx'],
		}),
	],
	server: {
		port: 4426,
		fs: {
			allow: ['./content'],
		},
	},
})
