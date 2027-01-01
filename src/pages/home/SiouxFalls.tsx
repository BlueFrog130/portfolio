import { blogPosts, groupPosts } from '@/content/blog';
import { Link } from '@/lib/router';
import { ButtonLink } from '@/lib/components/ui';
import { links, profile } from '@/lib/data';
import { Land, type Layer } from '@/lib/scene/Land';
import { Road } from '@/lib/scene/Road';
import { roads } from '@/lib/scene/roads';

const nightfall: Layer[] = [
	[0, '#4b3565'],
	[20, '#473a68'],
	[38, '#41406a'],
	[56, '#3a4567'],
	[73, '#344961'],
	[88, '#2d4a58'],
];

export function Arrival() {
	const { series, others } = groupPosts(blogPosts);
	const posts = [...others.slice(0, 2), ...series.slice(0, 1)];

	return (
		<section
			data-road="arrival"
			data-header="plum"
			className="relative text-cream"
		>
			<Land layers={nightfall} roll={1.5} />
			<Road road={roads.arrival} />
			<div className="page-width relative z-20 grid gap-x-[calc(var(--road)*2.6)] gap-y-20 pt-20 pb-40 lg:grid-cols-2 lg:pt-52 lg:pb-10">
				<div className="pr-14 lg:pr-0">
					<h2
						id="contact"
						className="text-4xl leading-[1.1] font-bold tracking-[-0.015em] sm:text-5xl lg:text-6xl"
					>
						Made it to Sioux Falls. Let’s talk.
					</h2>
					<p className="mt-5 max-w-[44ch] text-xl">
						The best way to reach me is{' '}
						<a href={links.email} className="text-link">
							{profile.email}
						</a>
						. I’m happy to talk about a role, a project or the drive.
					</p>
					<p className="mt-4 max-w-[44ch] text-xl">
						I live in {profile.location}, for now and plan to move back to South
						Dakota.
					</p>
					<div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
						<ButtonLink tone="lamp" href={links.email}>
							Email Adam
						</ButtonLink>
						<a href={links.resume} className="text-link inline-block py-2">
							Résumé (PDF)
						</a>
						<a href={links.linkedin} className="text-link inline-block py-2">
							LinkedIn
						</a>
						<a href={links.github} className="text-link inline-block py-2">
							GitHub
						</a>
					</div>
				</div>
				<div className="pr-14 lg:pt-40 lg:pr-0">
					<h2 className="text-3xl font-bold">I also write things down</h2>
					<ul className="mt-5 space-y-5">
						{posts.map((post) => (
							<li key={post.slug}>
								<Link
									to={`/blog/${post.slug}`}
									className="text-link text-xl leading-snug"
								>
									{post.title}
								</Link>
								<p className="mt-1 max-w-[52ch]">
									{post.series
										? `Part 1 of ${series.length} on building this site without a framework.`
										: post.description}
								</p>
							</li>
						))}
					</ul>
					<Link to="/blog" className="text-link mt-5 inline-block py-2">
						All posts
					</Link>
				</div>
			</div>
		</section>
	);
}

export function City() {
	return (
		<section
			data-road="city"
			data-header="night"
			className="relative bg-suburb"
			aria-hidden="true"
		>
			<img
				src="/scene/city.svg"
				alt=""
				width={1920}
				height={920}
				loading="lazy"
				className="h-[29.5rem] w-full object-cover object-[49%_100%] sm:h-auto"
			/>
			<Road road={roads.city} />
			<div className="absolute inset-x-0 bottom-0 flex h-[calc(var(--road)*0.9)] items-center border-y-[3px] border-[#ecdcb0] bg-[#414b57]">
				<div className="h-[calc(var(--road)*0.06)] w-full bg-[repeating-linear-gradient(90deg,var(--color-straw)_0_26px,transparent_26px_46px)]" />
			</div>
		</section>
	);
}

export function Falls() {
	return (
		<img
			data-header="night"
			src="/scene/falls.svg"
			alt="The Big Sioux River falling over ledges of pink quartzite in Sioux Falls"
			width={1920}
			height={620}
			loading="lazy"
			className="block h-80 w-full bg-river object-cover object-[49%_100%] sm:h-auto"
		/>
	);
}
