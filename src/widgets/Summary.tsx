import { Link } from 'react-router'
import type { BuyProps, Basket } from '../entities/useCart'
import type { Product } from '../entities/products'
import { Plus, Minus, Trash2 } from 'lucide-react'
import { order } from '../shared/config/order'
import { money } from '../shared/config/shop'
export function Summary({
	cart,
	items,
	add,
	fee,
	total,
	checkout,
	pickup
}: BuyProps & {
	cart: Basket
	items: Product[]
	fee: number
	total: number
	checkout: boolean
	pickup: boolean
}) {
	return (
		<div className="panel self-start">
			{items.map((p) => (
				<article
					key={p.slug}
					className="flex items-center gap-4 py-4 border-b border-white/20 flex-wrap"
				>
					<Link to={p.url}>
						<img width="66" height="87" src={p.image} alt={p.name} />
					</Link>
					<div className="grow">
						<Link to={p.url}>{p.name}</Link>
						{checkout ? (
							<p>
								{cart[p.slug]} {order.quantity}
							</p>
						) : (
							<div className="flex items-center gap-3 mt-2">
								<button
									aria-label={order.minus + p.name}
									disabled={cart[p.slug] === 1}
									onClick={() => add(p, -1)}
								>
									<Minus size={18} />
								</button>
								{cart[p.slug]}
								<button
									aria-label={order.plus + p.name}
									disabled={cart[p.slug] === 99}
									onClick={() => add(p, 1)}
								>
									<Plus size={18} />
								</button>
								<button aria-label={order.remove + p.name} onClick={() => add(p, -cart[p.slug])}>
									<Trash2 size={18} />
								</button>
							</div>
						)}
					</div>
					<span>{money(cart[p.slug] * p.price)}</span>
				</article>
			))}
			<div className="flex justify-between my-5">
				<span>{pickup ? order.pickup : order.delivery}</span>
				<span>{fee ? money(fee) : order.free}</span>
			</div>
			<div className="mint flex justify-between text-2xl mb-6" aria-live="polite">
				{order.total} <span>{money(total)}</span>
			</div>
			{checkout ? (
				<Link to="/cart/">{order.edit}</Link>
			) : (
				<>
					<Link className="btn" to="/checkout/">
						{order.checkout}
					</Link>
					<Link className="more" to="/catalog/">
						{order.more}
					</Link>
				</>
			)}
		</div>
	)
}
