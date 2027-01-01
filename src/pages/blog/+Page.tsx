import { useState, useSyncExternalStore } from 'react';
import {
	formatDate,
	groupPosts,
	searchBlogPosts,
	type BlogPost,
} from '@/content/blog';
import { Layout } from '@/lib/components/Layout';
import { Link, useSearchParams } from '@/lib/router';
import { PageTop } from '@/lib/scene/PageTop';

function PostSummary({ post }: { post: BlogPost }) {
	return (
		<article>
			<h3 className="text-2xl leading-snug font-bold">
				<Link to={`/blog/${post.slug}`} className="text-link">
					{post.title}
				</Link>
			</h3>
			<p className="mt-1.5 max-w-[65ch]">{post.description}</p>
			<p className="mt-1 text-moss">
				{formatDate(post.publishedAt)}, {post.readTime} minute read
			</p>
		</article>
	);
}

const subscribe = () => () => {};

/** False while matching the pre-rendered page, which can't see the address */
const useHydrated = () =>
	useSyncExternalStore(
		subscribe,
		() => true,
		() => false,
	);

export default function BlogPage() {
	const [searchParams, setSearchParams] = useSearchParams();
	const hydrated = useHydrated();
	const [typed, setTyped] = useState<string | null>(null);
	// The box is in charge once someone types. Until then, follow the address.
	const query = typed ?? (hydrated ? searchParams.get('query') : null) ?? '';

	const search = (value: string) => {
		setTyped(value);
		setSearchParams(
			(current) => {
				const params = new URLSearchParams(current);
				if (value.trim()) params.set('query', value);
				else params.delete('query');
				return params;
			},
			{ replace: true },
		);
	};

	const { series, others } = groupPosts(searchBlogPosts(query));
	const count = series.length + others.length;

	return (
		<Layout>
			<PageTop scene="hills">
				<h1 className="text-5xl leading-[1.05] font-bold tracking-[-0.02em] sm:text-7xl">
					Blog
				</h1>
				<p className="mt-5 max-w-[58ch] text-xl">
					How I build things for the web, and what I’d do differently.
				</p>
				<label className="mt-7 block max-w-md font-semibold">
					Search posts
					<input
						type="search"
						value={query}
						onChange={(e) => search(e.target.value)}
						className="mt-1.5 block w-full rounded-[5px] border-2 border-ink bg-white px-4 pt-2.5 pb-1.5 font-normal caret-barn"
					/>
				</label>
			</PageTop>

			<div className="page-width space-y-16 py-14 lg:py-20">
				<p role="status" className={query.trim() ? '' : 'sr-only'}>
					{query.trim() &&
						(count === 0
							? 'No posts match that. Try a shorter word, like “React”.'
							: `${count} ${count === 1 ? 'post matches' : 'posts match'}.`)}
				</p>
				{others.length > 0 && (
					<section aria-label="Posts" className="space-y-9">
						{others.map((post) => (
							<PostSummary key={post.slug} post={post} />
						))}
					</section>
				)}
				{series.length > 0 && (
					<section aria-labelledby="series-heading">
						<h2
							id="series-heading"
							className="max-w-[24ch] text-4xl leading-[1.1] font-bold tracking-[-0.015em]"
						>
							{series[0].series!.title}
						</h2>
						<p className="mt-3 max-w-[60ch] text-lg">
							Nine parts on how this site works, from the router to the hosting.
							Start at the top, or pick the piece you need.
						</p>
						<ol className="mt-10 space-y-9">
							{series.map((post) => (
								<li
									key={post.slug}
									className="grid grid-cols-[2.5rem_1fr] gap-x-3"
								>
									<span
										className="text-2xl leading-snug font-bold text-spruce"
										aria-hidden="true"
									>
										{post.series!.part}
									</span>
									<PostSummary post={post} />
								</li>
							))}
						</ol>
					</section>
				)}
			</div>
		</Layout>
	);
}
