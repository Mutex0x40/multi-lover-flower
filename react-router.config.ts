import type { Config } from '@react-router/dev/config'
import { rename, writeFile, readFile } from 'node:fs/promises'
import { SitemapStream, streamToPromise } from 'sitemap'
import { pages, hidden } from './src/app/pages'
import { products } from './src/entities/products'
import { origin } from './src/app/site.server'

export default {
	appDirectory: 'src',
	buildDirectory: 'dist',
	ssr: false,
	// Router path matching omits the trailing slash. Public URLs keep it for Netlify.
	prerender: Object.keys(pages).map((path) => (path === '/' ? path : path.slice(0, -1))),
	async buildEnd() {
		const dir = 'dist/client'
		const images = new Set(products.map((p) => p.image))
		if (images.size !== products.length) throw new Error('Duplicate bouquet image')
		for (const image of images) {
			const data = await readFile(dir + image)
			if (
				data.toString('ascii', 0, 4) !== 'RIFF' ||
				data.toString('ascii', 8, 12) !== 'WEBP' ||
				data.readUInt32LE(4) + 8 !== data.length
			)
				throw new Error('Invalid WebP: ' + image)
		}
		const sitemap = new SitemapStream({ hostname: origin })
		const xml = streamToPromise(sitemap)
		for (const path of Object.keys(pages)) if (!hidden.includes(path)) sitemap.write(path)
		sitemap.end()
		await writeFile(dir + '/sitemap.xml', await xml)
		await writeFile(
			dir + '/robots.txt',
			'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n'
		)
		await rename(dir + '/404/index.html', dir + '/404.html')
	}
} satisfies Config
