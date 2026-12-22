import { Link } from 'react-router'
import type { BuyProps } from '../entities/useCart'
import type { Product as ProductData } from '../entities/products'
import { Buy } from '../features/Buy'
import { money } from '../shared/config/shop'
export function Cards({ items, add }: BuyProps & { items: ProductData[] }) {
	return (
		<div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
			{items.map((p) => (
				<article key={p.slug}>
					<Link to={p.url} className="block group">
						<div className="overflow-hidden">
							<img
								className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
								width="640"
								height="800"
								src={p.image}
								alt={p.description}
								loading="lazy"
							/>
						</div>
						<div className="flex justify-between gap-2 mt-4 mb-5 uppercase tracking-wider">
							<h3>{p.name}</h3>
							<span>{money(p.price)}</span>
						</div>
					</Link>
					<Buy product={p} add={add} />
				</article>
			))}
		</div>
	)
}
