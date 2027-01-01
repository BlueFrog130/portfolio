import { links, profile } from '@/lib/data';

const footerLinks = [
	{ href: links.email, label: 'Email' },
	{ href: links.github, label: 'GitHub' },
	{ href: links.linkedin, label: 'LinkedIn' },
	{ href: '/feed.xml', label: 'RSS' },
	{ href: `${links.github}/portfolio`, label: 'Source code' },
];

export function Footer() {
	return (
		<footer className="bg-river text-cream">
			<div className="page-width flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-8">
				<p>
					{profile.name}, {profile.location.replace('SD', 'South Dakota')}
				</p>
				<ul className="flex flex-wrap gap-x-7 gap-y-1">
					{footerLinks.map(({ href, label }) => (
						<li key={href}>
							<a href={href} className="text-link inline-block py-1.5">
								{label}
							</a>
						</li>
					))}
				</ul>
			</div>
		</footer>
	);
}
