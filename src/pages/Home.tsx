import type { BuyProps } from '../entities/useCart'
import { Popular } from '../widgets/Popular'
import { Inquiry } from '../widgets/Inquiry'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { site } from '../shared/config/site'
import { home, steps } from '../shared/config/home'
export function Home({ add }: BuyProps) {
	return (
		<>
			<section className="hero">
				<div className="wrap relative">
					<h1>
						{site.first}
						<br />
						{site.second}
						<span className="sr-only"> — {home.seo}</span>
					</h1>
					<p>{home.subtitle}</p>
					<a className="btn" href="/catalog/">
						{home.action}
					</a>
					<img src="/sign.svg" alt="" className="signature" />
				</div>
				<a className="down" href="#collection" aria-label={home.down}>
					<ArrowDown />
				</a>
			</section>
			<div id="collection">
				<Popular add={add} />
			</div>
			<section className="steps">
				<div className="wrap py-20 md:pl-[36%]">
					<h2>
						{home.how}
						<br />
						{home.order}
					</h2>
					<ol className="grid sm:grid-cols-2 gap-10 mt-12">
						{steps.map((s, i) => (
							<li key={s}>
								<b className="pink block mb-3">0{i + 1}</b>
								{s}
							</li>
						))}
					</ol>
					<a className="more" href="/delivery/">
						{site.delivery} <ArrowRight />
					</a>
				</div>
			</section>
			<Inquiry />
		</>
	)
}
