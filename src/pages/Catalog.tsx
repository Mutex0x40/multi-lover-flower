import { useOutletContext, useSearchParams } from 'react-router'
import type { BuyProps } from '../entities/useCart'
import { useState, useEffect, useRef } from 'react'
import { catalog } from '../shared/config/catalog'
import { money } from '../shared/config/shop'
import { Cards } from '../widgets/Cards'
import { products } from '../entities/products'
const prices = products.map((p) => p.price),
	maximum = Math.max(...prices)
export default function Catalog() {
	const { add } = useOutletContext<BuyProps>()
	const [q, query] = useState(''),
		[type, filter] = useState(catalog.all),
		[sort, order] = useState('0'),
		[max, limit] = useState(maximum)
	const [params] = useSearchParams()
	const search = useRef<HTMLInputElement>(null)
	useEffect(() => {
		if (params.has('search')) search.current?.focus()
	}, [params])
	const items = products
		.filter(
			(p) =>
				(type === catalog.all || type === p.category) &&
				p.price <= max &&
				[p.name, p.description, p.category].join(' ').toLowerCase().includes(q.trim().toLowerCase())
		)
		.sort((a, b) => (a.price - b.price) * Number(sort))
	return (
		<>
			<div className="flex flex-wrap gap-3 mb-8">
				{[catalog.all, ...new Set(products.map((p) => p.category))].map((t) => (
					<button key={t} className="chip" aria-pressed={type === t} onClick={() => filter(t)}>
						{t}
					</button>
				))}
			</div>
			<div className="grid md:grid-cols-3 gap-6 mb-10">
				<input
					type="search"
					aria-label={catalog.search}
					ref={search}
					placeholder={catalog.placeholder}
					value={q}
					onChange={(e) => query(e.target.value)}
				/>
				<label>
					{catalog.until} {money(max)}
					<input
						type="range"
						min={Math.min(...prices)}
						max={maximum}
						step="5"
						value={max}
						onChange={(e) => limit(+e.target.value)}
					/>
				</label>
				<select aria-label={catalog.sort} value={sort} onChange={(e) => order(e.target.value)}>
					<option value="0">{catalog.popular}</option>
					<option value="1">{catalog.asc}</option>
					<option value="-1">{catalog.desc}</option>
				</select>
			</div>
			{items.length ? (
				<Cards items={items} add={add} />
			) : (
				<div role="status">
					{catalog.empty}
					<button
						className="more"
						onClick={() => {
							filter(catalog.all)
							query('')
							limit(maximum)
						}}
					>
						{catalog.reset}
					</button>
				</div>
			)}
		</>
	)
}
