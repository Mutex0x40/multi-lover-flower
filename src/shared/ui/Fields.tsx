import type { Contacts } from '../formTypes'
import type { InputHTMLAttributes, ReactNode } from 'react'
import type { FieldValues, Path, RegisterOptions, UseFormReturn } from 'react-hook-form'
import { forms } from '../config/forms'
export const required = forms.required
export const nameRules = {
	required,
	validate: (v: string) => v.trim().length >= 2 || forms.invalidName
}
export const phoneRules = {
	required,
	validate: (v: string) =>
		(/^\+?[\d\s()-]+$/.test(v) && /^\d{10,15}$/.test(v.replace(/\D/g, ''))) || forms.invalidPhone
}
export function Field<T extends FieldValues, K extends Path<T>>({
	form,
	id,
	label,
	rules,
	...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'form'> & {
	form: UseFormReturn<T>
	id: K
	label: string
	rules: RegisterOptions<T, K>
}) {
	const { error } = form.getFieldState(id, form.formState)
	return (
		<label>
			{label}
			<input {...props} {...form.register(id, rules)} aria-invalid={!!error} />
			{error && (
				<span role="alert" className="pink">
					{error.message}
				</span>
			)}
		</label>
	)
}
export function ContactFields<T extends Contacts>({ form }: { form: UseFormReturn<T> }) {
	return (
		<>
			<Field
				form={form}
				id={'name' as Path<T>}
				label={forms.name}
				autoComplete="name"
				rules={nameRules}
			/>
			<Field
				form={form}
				id={'phone' as Path<T>}
				label={forms.phone}
				type="tel"
				placeholder={forms.placeholder}
				autoComplete="tel"
				rules={phoneRules}
			/>
		</>
	)
}
export function Submit<T extends FieldValues>({
	form,
	children,
	notice = forms.demo
}: {
	form: UseFormReturn<T>
	children: ReactNode
	notice?: string
}) {
	return (
		<>
			<p className="text-sm text-white/75">{notice}</p>
			<button className="btn" disabled={form.formState.isSubmitting}>
				{form.formState.isSubmitting ? forms.busy : children}
			</button>
		</>
	)
}
