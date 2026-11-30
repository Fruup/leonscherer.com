import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
	CONTENT_PROJECT_ID: {
		static: true,
		description: 'Sanity project ID',
	},
	CONTENT_API_TOKEN: {
		static: true,
		description: 'Sanity API token with read access',
	},
})
