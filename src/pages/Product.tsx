import { Link, useParams, useOutletContext } from 'react-router'
import type { BuyProps } from '../entities/useCart'
import { products } from '../entities/products'
import { Buy } from '../features/Buy'
import { ArrowRight } from 'lucide-react'
import { site } from '../shared/config/site'
import { money } from '../shared/config/shop'
export default function Product() {
	const { slug } = useParams()
	const { add } = useOutletContext<BuyProps>()
	const p = products.find((item) => item.slug === slug)
	if (!p)
		return (
			<Link className="btn" to="/catalog/">
				{site.catalog}
			</Link>
		)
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
				<Link className="more" to="/delivery/">
					{site.delivery} <ArrowRight />
				</Link>
			</div>
		</div>
	)
}
