import { Link } from 'react-router'
import type { BuyProps } from '../entities/useCart'
import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { home } from '../shared/config/home'
import { Cards } from '../widgets/Cards'
import { products } from '../entities/products'
export function Popular({ add }: BuyProps) {
	const [start, set] = useState(0)
	const move = (n: number) => set((start + n + products.length) % products.length)
	return (
		<section className="wrap py-20">
			<div className="flex flex-wrap items-end justify-between gap-6 mb-10">
				<h2>
					{home.popular}
					<br />
					<span className="ml-[12%]">{home.bouquets}</span>
				</h2>
				<div className="flex gap-4">
					<button aria-label={home.prev} onClick={() => move(-1)}>
						<ArrowLeft />
					</button>
					<button aria-label={home.next} onClick={() => move(1)}>
						<ArrowRight />
					</button>
				</div>
			</div>
			<Cards items={[...products, ...products].slice(start, start + 3)} add={add} />
			<Link className="more" to="/catalog/">
				{home.all} <ArrowRight />
			</Link>
		</section>
	)
}
