import type { BuyProps } from '../entities/useCart'
import type { Product as ProductData } from '../entities/products'
import { Buy } from '../features/Buy'
import { ArrowRight } from 'lucide-react'
import { site } from '../shared/config/site'
import { money } from '../shared/config/shop'
export function Product({ p, add }: BuyProps & { p: ProductData }) {
	return (
		<div className="grid md:grid-cols-2 items-center gap-10">
			<img
				className="w-full max-w-100 aspect-[4/5] object-cover"
				src={p.image}
				width="640"
				height="800"
				alt={p.description}
			/>
			<div className="prose">
				<h3>{p.category}</h3>
				<p>{p.description}</p>
				<p className="text-3xl">{money(p.price)}</p>
				<Buy product={p} add={add} />
				<a className="more" href="/delivery/">
					{site.delivery} <ArrowRight />
				</a>
			</div>
		</div>
	)
}
