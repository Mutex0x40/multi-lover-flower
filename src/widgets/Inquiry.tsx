import type { Question } from '../shared/formTypes'
import { useForm } from 'react-hook-form'
import { simulate } from '../shared/demo'
import { Field, ContactFields, Submit, required } from '../shared/ui/Fields'
import { forms } from '../shared/config/forms'
export function Inquiry() {
	const form = useForm<Question>()
	return (
		<section className="inquiry wrap grid lg:grid-cols-2 gap-10 py-16">
			<h2>
				<span>{forms.any}</span>

				<span>{forms.questions}</span>
			</h2>
			{form.formState.isSubmitSuccessful ? (
				<p role="status" className="mint">
					{forms.success}
				</p>
			) : (
				<form method="dialog" noValidate onSubmit={form.handleSubmit(simulate)}>
					<ContactFields form={form} />
					<Field
						form={form}
						id="message"
						label={forms.message}
						rules={{ required, validate: (v) => !!v.trim() || required }}
					/>
					<Submit form={form}>{forms.send}</Submit>
				</form>
			)}
		</section>
	)
}
