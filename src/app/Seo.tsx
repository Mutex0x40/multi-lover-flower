import { site } from '../shared/config/site'
import { products } from '../entities/products'
import { hidden, pages } from './pages'

export function Seo({ path }: { path: string }) {
	const [name, description] = pages[path]
	const title = name + ' — ' + site.brand + ' · ' + site.demoLabel
	const origin = import.meta.env.VITE_SITE_URL
	const image = products.find((p) => p.url === path)?.image ?? '/hero.webp'
	return (
		<>
			<title>{title}</title>
			<meta name="description" content={description} />
			<meta property="og:title" content={title} />
			<meta property="og:description" content={description} />
			<meta property="og:image" content={origin + image} />
			<meta property="og:type" content="website" />
			<meta property="og:locale" content="ru_BY" />
			{path === '/' && <link rel="preload" as="image" href={image} />}
			{hidden.includes(path) ? (
				<meta name="robots" content="noindex" />
			) : (
				<>
					<link rel="canonical" href={origin + path} />
					<meta property="og:url" content={origin + path} />
				</>
			)}
		</>
	)
}
