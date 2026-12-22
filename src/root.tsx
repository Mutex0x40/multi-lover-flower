import type { ReactNode } from 'react'
import { Links, Link, Outlet, Scripts, ScrollRestoration, useLocation } from 'react-router'
import '@fontsource/oswald/latin-400.css'
import '@fontsource/oswald/cyrillic-400.css'
import '@fontsource/cormorant/latin-400.css'
import '@fontsource/cormorant/cyrillic-400.css'
import './styles.css'
import { Header, Footer } from './widgets/Layout'
import { useCart } from './entities/useCart'
import { site } from './shared/config/site'
import { pagePath, pages } from './app/pages'
import { Seo } from './app/Seo'

export function Layout({ children }: { children: ReactNode }) {
	const { pathname } = useLocation()
	return (
		<html lang="ru">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta name="theme-color" content="#040a0a" />
				<link rel="icon" href="/logo.svg" />
				<Seo path={pagePath(pathname)} />
				<Links />
			</head>
			<body>
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	)
}

export default function App() {
	const state = useCart()
	const path = pagePath(useLocation().pathname)
	const content = <Outlet context={state} />
	return (
		<>
			<Header count={Object.values(state.cart ?? {}).reduce((a, b) => a + b, 0)} />
			<main key={path}>
				{path === '/' ? (
					content
				) : (
					<div className="inner">
						<div className="wrap py-12">
							<nav className="flex gap-2 flex-wrap mb-10 text-xs">
								<Link to="/">{site.home}</Link> /{' '}
								{path.startsWith('/catalog/') && path !== '/catalog/' && (
									<>
										<Link to="/catalog/">{site.catalog}</Link> /{' '}
									</>
								)}
								<span className="mint">{pages[path][0]}</span>
							</nav>
							<h1 className="mb-12">{pages[path][0]}</h1>
							{content}
						</div>
					</div>
				)}
			</main>
			<Footer />
		</>
	)
}
