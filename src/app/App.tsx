import type { CartState } from '../entities/useCart'
import { pages } from './routes'
import { Header, Footer } from '../widgets/Layout'
import { useCart } from '../entities/useCart'
import { products } from '../entities/products'
import { site } from '../shared/config/site'
import { Catalog } from '../pages/Catalog'
import { Cart } from '../pages/Cart'
import { Product } from '../pages/Product'
import { Home } from '../pages/Home'
import { Info } from '../pages/Info'
function Content({ path, cart, add, clear }: CartState & { path: string }) {
	if (path === '/catalog/') return <Catalog add={add} />
	if (['/cart/', '/checkout/'].includes(path))
		return <Cart checkout={path === '/checkout/'} cart={cart} add={add} clear={clear} />
	const p = products.find((item) => item.url === path)
	if (!p) return <Info path={path} />
	return <Product p={p} add={add} />
}
export function App({ path }: { path: string }) {
	const { cart, add, clear } = useCart()
	return (
		<>
			<Header count={Object.values(cart || {}).reduce((a, b) => a + b, 0)} />
			<main>
				{path === '/' ? (
					<Home add={add} />
				) : (
					<div className="inner">
						<div className="wrap py-12">
							<nav className="flex gap-2 flex-wrap mb-10 text-xs">
								<a href="/">{site.home}</a> /{' '}
								{path.startsWith('/catalog/') && path !== '/catalog/' && (
									<>
										<a href="/catalog/">{site.catalog}</a> /{' '}
									</>
								)}
								<span className="mint">{pages[path][0]}</span>
							</nav>
							<h1 className="mb-12">{pages[path][0]}</h1>
							<Content path={path} cart={cart} add={add} clear={clear} />
						</div>
					</div>
				)}
			</main>
			<Footer />{' '}
		</>
	)
}
