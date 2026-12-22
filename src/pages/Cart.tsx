import { Link, useOutletContext, useMatch } from 'react-router'
import { Check } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { products } from '../entities/products'
import type { CartState } from '../entities/useCart'
import { CheckoutFields } from '../features/CheckoutFields'
import { order } from '../shared/config/order'
import { money, shipping } from '../shared/config/shop'
import { simulate } from '../shared/demo'
import type { Checkout, Receipt } from '../shared/formTypes'
import { Submit } from '../shared/ui/Fields'
import { Summary } from '../widgets/Summary'
export default function Cart() {
	const { cart, add, clear } = useOutletContext<CartState>()
	const checkout = !!useMatch('/checkout')
	const form = useForm<Checkout>({
		defaultValues: { method: 'delivery', pay: 'card' },
		shouldUnregister: true
	})
	const pickup = form.watch('method') === 'pickup'
	const [receipt, setReceipt] = useState<Receipt | null>(null)
	if (receipt)
		return (
			<div role="status" className="prose">
				<Check className="mint" size={44} />
				<h3>{order.confirmed(receipt.number)}</h3>
				<p>
					{receipt.method} · {receipt.day} · {receipt.time}
				</p>
				<p>
					{order.total} {money(receipt.total)}
				</p>
				<p>{order.notice}</p>
				<Link className="btn" to="/catalog/">
					{order.back}
				</Link>
			</div>
		)
	if (!cart) return <p>{order.loading}</p>
	const items = products.filter((p) => cart[p.slug])
	if (!items.length)
		return (
			<>
				<p className="mb-6">{order.empty}</p>
				<Link className="btn" to="/catalog/">
					{order.choose}
				</Link>
			</>
		)
	const subtotal = items.reduce((sum, p) => sum + p.price * cart[p.slug], 0)
	const fee = shipping(subtotal, pickup)
	const total = subtotal + fee
	async function confirm(data: Checkout) {
		await simulate()
		setReceipt({
			number: Date.now().toString().slice(-6),
			day: data.day.split('-').reverse().join('.'),
			time: data.time,
			total,
			method: pickup ? order.pickup : order.courier
		})
		form.reset()
		clear()
		window.scrollTo(0, 0)
	}
	const summary = <Summary {...{ cart, items, add, fee, total, checkout, pickup }} />
	if (!checkout) return <div className="max-w-2xl">{summary}</div>
	return (
		<form className="lg:grid-cols-2 !gap-10" noValidate onSubmit={form.handleSubmit(confirm)}>
			<CheckoutFields form={form} pickup={pickup} />{' '}
			<div className="grid gap-6 self-start">
				{summary}
				<Submit form={form} notice={order.demo}>
					{order.submit}
				</Submit>
			</div>
		</form>
	)
}
