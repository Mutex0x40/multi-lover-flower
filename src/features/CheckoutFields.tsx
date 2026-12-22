import type { Checkout } from '../shared/formTypes'
import type { UseFormReturn } from 'react-hook-form'
import { forms } from '../shared/config/forms'
import { order } from '../shared/config/order'
import { address } from '../shared/config/shop'
import { Field, ContactFields, required, nameRules, phoneRules } from '../shared/ui/Fields'
function tomorrow() {
	const day = new Date().toLocaleDateString('sv-SE', {
		timeZone: 'Europe/Minsk'
	})
	return new Date(Date.parse(day) + 86400000).toISOString().slice(0, 10)
}
export function CheckoutFields({
	form,
	pickup
}: {
	form: UseFormReturn<Checkout>
	pickup: boolean
}) {
	return (
		<fieldset disabled={form.formState.isSubmitting} className="grid gap-5 min-w-0">
			<h3>{order.contacts}</h3>
			<ContactFields form={form} />
			<label>
				{order.method}
				<select {...form.register('method')}>
					<option value="delivery">{order.courier}</option>
					<option value="pickup">{order.pickup}</option>
				</select>
			</label>
			{pickup ? (
				<p>{address}</p>
			) : (
				<>
					<Field
						form={form}
						label={order.address}
						id="address"
						placeholder={order.addressHint}
						rules={{
							required,
							validate: (v) => v.trim().length >= 5 || order.addressError
						}}
					/>
					<label className="flex items-center gap-3">
						<input type="checkbox" {...form.register('gift')} />
						{order.gift}
					</label>
					{form.watch('gift') && (
						<>
							<Field form={form} id="recipient" label={order.recipient} rules={nameRules} />
							<Field
								form={form}
								id="recipientPhone"
								type="tel"
								label={forms.recipientPhone}
								rules={phoneRules}
							/>
						</>
					)}
				</>
			)}
			<Field
				form={form}
				label={order.date}
				id="day"
				type="date"
				min={tomorrow()}
				rules={{
					required,
					validate: (v) => v >= tomorrow() || order.dateError
				}}
			/>
			<label>
				{order.time}
				<select {...form.register('time')}>
					{order.slots.map((slot) => (
						<option key={slot}>{slot}</option>
					))}
				</select>
			</label>
			<label>
				{order.pay}
				<select {...form.register('pay')}>
					<option value="card">{order.card}</option>
					<option value="cash">{order.cash}</option>
				</select>
			</label>
			<label>
				{order.note}
				<textarea maxLength={300} {...form.register('note')} />
			</label>
		</fieldset>
	)
}
