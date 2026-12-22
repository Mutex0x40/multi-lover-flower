import type { Product } from './products'
export type Basket = Record<string, number>
export type CartState = ReturnType<typeof useCart>
export type BuyProps = Pick<CartState, 'add'>
import { useState, useEffect } from 'react'
import { products } from '../entities/products'
import { site } from '../shared/config/site'
const key = 'lover-cart-v1'
function readCart(): Basket {
	try {
		const saved = JSON.parse(localStorage.getItem(key) ?? '{}') as Record<string, unknown>
		const basket: Basket = {}
		for (const { slug } of products) {
			const n = saved?.[slug]
			if (typeof n === 'number' && Number.isInteger(n) && n > 0 && n <= 99) basket[slug] = n
		}
		return basket
	} catch {
		return {}
	}
}
export function useCart() {
	const [cart, set] = useState<Basket | null>(null)
	useEffect(() => {
		const refresh = () => set(readCart())
		refresh()
		window.addEventListener('pageshow', refresh)
		window.addEventListener('storage', refresh)
		return () => {
			window.removeEventListener('storage', refresh)
			window.removeEventListener('pageshow', refresh)
		}
	}, [])
	function save(next: Basket): boolean {
		try {
			localStorage.setItem(key, JSON.stringify(next))
			set(next)
			return true
		} catch {
			alert(site.storage)
			return false
		}
	}
	function add(p: Product, n: number) {
		return save({
			...cart,
			[p.slug]: Math.min(99, Math.max(0, (cart?.[p.slug] || 0) + n))
		})
	}
	return { cart, add, clear: () => save({}) }
}
