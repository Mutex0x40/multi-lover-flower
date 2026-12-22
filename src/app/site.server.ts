export const origin = new URL(
	process.env.SITE_URL || process.env.URL || 'https://loverflower.netlify.app'
).origin
