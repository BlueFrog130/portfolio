import { useEffect, useRef, useState, type MouseEvent } from 'react';
import clsx from 'clsx';
import { Menu, X } from 'lucide-react';
import { Link, useRouter } from '@/lib/router';
import { links, profile } from '@/lib/data';

const navItems = [
	{ href: '/#projects', label: 'Projects', section: 'projects' },
	{ href: '/#experience', label: 'Experience', section: 'experience' },
	{ href: '/blog', label: 'Blog' },
	{ href: '/#contact', label: 'Contact', section: 'contact' },
];

/** The bar takes the colour of the land under it. Other pages use the plain one. */
const tones: Record<string, string> = {
	sky: 'bg-sky text-ink',
	pine: 'bg-pine text-cream',
	wheat: 'bg-wheat text-ink',
	plum: 'bg-plum text-cream',
	night: 'bg-night text-cream',
};

/** Which landing page section is on screen, and whether the page has scrolled */
function useScrollPosition(path: string) {
	const [scrolled, setScrolled] = useState(false);
	const [section, setSection] = useState('');
	const [tone, setTone] = useState('');

	useEffect(() => {
		const update = () => {
			setScrolled(window.scrollY > 24);
			const line = window.innerHeight * 0.4;
			const current = navItems.findLast(({ section }) => {
				const element = section && document.getElementById(section);
				return element && element.getBoundingClientRect().top < line;
			});
			setSection(current?.section ?? '');
			const under = [
				...document.querySelectorAll<HTMLElement>('[data-header]'),
			].findLast((land) => land.getBoundingClientRect().top < 36);
			setTone(under?.dataset.header ?? '');
		};
		update();
		window.addEventListener('scroll', update, { passive: true });
		return () => window.removeEventListener('scroll', update);
	}, [path]);

	return { scrolled, section, tone };
}

export function Header() {
	const { path } = useRouter();
	const { scrolled, section, tone } = useScrollPosition(path);
	const menu = useRef<HTMLDialogElement>(null);

	const isCurrent = (item: (typeof navItems)[number]) => {
		if (item.section) {
			return (
				item.section === section ||
				(item.section === 'projects' && path.startsWith('/project/'))
			);
		}
		return path.startsWith(item.href);
	};
	const closeMenu = () => menu.current?.close();
	const closeOnBackdrop = (e: MouseEvent) => {
		if (e.target === menu.current) closeMenu();
	};

	return (
		<header
			className={clsx(
				'fixed inset-x-0 top-0 z-30 transition-colors duration-200',
				scrolled && (tones[tone] ?? 'bg-mist'),
			)}
		>
			<nav
				aria-label="Main"
				className="page-width flex h-18 items-center gap-1 font-semibold"
			>
				<Link
					to="/"
					className="sign-text mr-auto text-xl font-bold"
					aria-label={`${profile.name}, home`}
				>
					{profile.name}
				</Link>
				<ul className="hidden items-center gap-1 md:flex">
					{navItems.map((item) => (
						<li key={item.href}>
							<Link
								to={item.href}
								aria-current={isCurrent(item) ? 'true' : undefined}
								className="sign-text block px-3.5 decoration-2 underline-offset-[0.4em] hover:underline aria-[current]:underline aria-[current]:decoration-4"
							>
								{item.label}
							</Link>
						</li>
					))}
				</ul>
				<a
					href={links.resume}
					className="sign-text hidden px-3.5 decoration-2 underline-offset-[0.4em] hover:underline md:block"
				>
					Résumé
				</a>
				<button
					type="button"
					className="-mr-2.5 flex size-11 items-center justify-center md:hidden"
					onClick={() => menu.current?.showModal()}
					aria-label="Open menu"
				>
					<Menu className="size-7" aria-hidden="true" />
				</button>
			</nav>

			<dialog
				ref={menu}
				onClick={closeOnBackdrop}
				aria-label="Menu"
				className="m-0 ml-auto h-dvh max-h-none w-full max-w-sm bg-pine text-cream md:hidden"
			>
				<div className="flex h-full flex-col px-5 pt-3.5 pb-8">
					<button
						type="button"
						className="-mr-2.5 ml-auto flex size-11 items-center justify-center"
						onClick={closeMenu}
						aria-label="Close menu"
					>
						<X className="size-7" aria-hidden="true" />
					</button>
					<ul className="mt-6 text-3xl font-bold">
						{navItems.map((item) => (
							<li key={item.href}>
								<Link
									to={item.href}
									onClick={closeMenu}
									aria-current={isCurrent(item) ? 'true' : undefined}
									className="sign-text block aria-[current]:text-straw"
								>
									{item.label}
								</Link>
							</li>
						))}
						<li>
							<a href={links.resume} className="sign-text block">
								Résumé
							</a>
						</li>
					</ul>
					<div className="mt-auto flex gap-8">
						<a href={links.email} className="text-link">
							Email
						</a>
						<a href={links.github} className="text-link">
							GitHub
						</a>
						<a href={links.linkedin} className="text-link">
							LinkedIn
						</a>
					</div>
				</div>
			</dialog>
		</header>
	);
}
