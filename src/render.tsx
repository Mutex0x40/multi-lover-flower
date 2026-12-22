import { site } from './shared/config/site'
import { products } from './entities/products'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import { App } from './app/App'
import { pages, hidden } from './app/routes'
const origin = new URL(process.env.SITE_URL || process.env.URL || 'http://localhost:4173').origin
const template = readFileSync('dist/index.html', 'utf8')
const images = new Set<string>()
for (const { image, slug } of products) {
	if (!/^\/bouquets\/[a-z0-9-]+\.webp$/.test(image) || images.has(image))
		throw new Error('Invalid or duplicate image for ' + slug)
	images.add(image)
	const source = readFileSync('public' + image)
	const output = readFileSync('dist' + image)
	if (
		!source.equals(output) ||
		source.toString('ascii', 0, 4) !== 'RIFF' ||
		source.toString('ascii', 8, 12) !== 'WEBP' ||
		source.readUInt32LE(4) + 8 !== source.length
	)
		throw new Error('Invalid WebP or inconsistent build output for ' + slug)
}
console.log(images.size + ' local WebP files verified')
const urls = []
for (const [path, [name, description]] of Object.entries(pages)) {
	const title = name + ' — ' + site.brand + ' · ' + site.demoLabel
	const image = origin + (products.find((p) => p.url === path)?.image || '/hero.webp')
	const url = origin + path
	const meta = `${path === '/' ? '<link rel="preload" as="image" href="/hero.webp">' : ''}<title>${title}</title>
 <meta name="description" content="${description}">
 <meta property="og:title" content="${title}">
 <meta property="og:description" content="${description}">
 <meta property="og:image" content="${image}">
 <meta property="og:type" content="website">
 <meta property="og:locale" content="ru_BY">
 ${hidden.includes(path) ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="' + url + '"><meta property="og:url" content="' + url + '">'}`
	if (!hidden.includes(path)) urls.push('<url><loc>' + url + '</loc></url>')
	const html = template
		.replace('<!--meta-->', meta)
		.replace(
			'<div id="root"></div>',
			() => '<div id="root">' + renderToString(<App path={path} />) + '</div>'
		)
	if (path === '/404/') writeFileSync('dist/404.html', html)
	else {
		mkdirSync('dist' + path, { recursive: true })
		writeFileSync('dist' + path + 'index.html', html)
	}
}
writeFileSync(
	'dist/sitemap.xml',
	'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
		urls.join('') +
		'</urlset>'
)
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n')
