import { index, route, type RouteConfig } from '@react-router/dev/routes'

export default [
	index('pages/Home.tsx'),
	route('catalog', 'pages/Catalog.tsx'),
	route('catalog/:slug', 'pages/Product.tsx'),
	route('cart', 'pages/Cart.tsx'),
	route('checkout', 'pages/Cart.tsx', { id: 'checkout' }),
	route('*', 'pages/Info.tsx')
] satisfies RouteConfig
