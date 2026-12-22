import { pagePath } from '../app/pages'
import { Link, useLocation } from 'react-router'
import { site } from '../shared/config/site'
import { order } from '../shared/config/order'
import { address } from '../shared/config/shop'
import { questions, sections } from '../shared/config/info'
import { Inquiry } from '../widgets/Inquiry'

export default function Info() {
	const path = pagePath(useLocation().pathname)
	if (path === '/contacts/')
		return (
			<>
				<p className="mint text-xl">{address}</p>
				<p>{site.hours}</p>
				<Inquiry />
			</>
		)
	if (path === '/faq/')
		return (
			<div className="prose">
				{questions.map(([q, a]) => (
					<details key={q}>
						<summary>{q}</summary>
						<p>{a}</p>
					</details>
				))}
			</div>
		)
	return (
		<div className="prose">
			{sections[path]?.map(([title, text]) => (
				<section key={title}>
					<h2>{title}</h2>
					<p>{text}</p>
				</section>
			))}
			<Link className="btn" to="/catalog/">
				{order.choose}
			</Link>
		</div>
	)
}
