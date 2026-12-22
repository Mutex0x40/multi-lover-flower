import { Link } from 'react-router'
import type { BuyProps } from '../entities/useCart'
import type { Product as ProductData } from '../entities/products'
import { useState } from 'react'
import { Check } from 'lucide-react'
import { catalog } from '../shared/config/catalog'
export function Buy({ product, add }: BuyProps & { product: ProductData }) {
	const [added, setAdded] = useState(false)
	return added ? (
		<Link className="btn" to="/cart/">
			<Check size={17} /> {catalog.added}
		</Link>
	) : (
		<button
			className="btn outline-btn"
			onClick={() => {
				if (add(product, 1)) setAdded(true)
			}}
		>
			{catalog.add}
		</button>
	)
}
