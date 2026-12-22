import { Link, useLocation } from 'react-router'
import { useRef, useEffect } from 'react'
import { Menu, X, ShoppingBag, Search } from 'lucide-react'
import { site } from '../shared/config/site'
import { address } from '../shared/config/shop'

function Links() {
	return [
		['/catalog/', site.catalog],
		['/delivery/', site.delivery],
		['/about/', site.about],
		['/contacts/', site.contacts],
		['/faq/', site.faq]
	].map(([url, title]) => (
		<Link key={url} to={url}>
			{title}
		</Link>
	))
}
export function Header({ count }: { count: number }) {
	const dialog = useRef<HTMLDialogElement>(null)
	const location = useLocation()
	useEffect(() => dialog.current?.close(), [location])
	return (
		<header className="wrap flex items-center justify-between gap-3 lg:gap-5">
			<button
				className="mobile-menu"
				aria-label={site.menu}
				onClick={() => dialog.current?.showModal()}
			>
				<Menu size={32} />
			</button>
			<Link className="flex items-center gap-2" to="/" aria-label={site.logo}>
				<img className="h-16" src="/logo.svg" alt="" />
				<span className="mint text-[10px] tracking-wide whitespace-nowrap">{site.demoLabel}</span>
			</Link>
			<nav className="hidden lg:flex gap-7">
				<Links />
			</nav>
			<div className="ml-auto hidden md:block text-right text-xs">
				<Link className="mint" to="/contacts/">
					{address}
				</Link>
				<p className="mt-1">{site.hours}</p>
			</div>
			<Link aria-label={site.search} to="/catalog/?search" className="flex items-center gap-2">
				<Search size={20} />
				<span className="hidden xl:inline">{site.search}</span>
			</Link>
			<Link aria-label={site.count + count} to="/cart/" className="relative mr-2">
				<ShoppingBag size={26} />
				<b className="badge">{count}</b>
			</Link>
			<dialog
				ref={dialog}
				onClick={(e) => {
					if (e.target === dialog.current) dialog.current?.close()
				}}
			>
				<nav className="flex flex-col gap-7 p-8">
					<button
						className="self-end"
						aria-label={site.close}
						onClick={() => dialog.current?.close()}
					>
						<X />
					</button>
					<Link to="/">{site.home}</Link>
					<Links />
					<Link to="/cart/">
						{site.cart} ({count})
					</Link>
				</nav>
			</dialog>
		</header>
	)
}
export function Footer() {
	return (
		<footer className="wrap flex flex-wrap items-center justify-between gap-8 py-12">
			<Link to="/">{site.brand}</Link>
			<nav className="flex flex-wrap gap-5">
				<Links />
			</nav>
			<small className="w-full mint text-sm normal-case">{site.demo}</small>
		</footer>
	)
}
