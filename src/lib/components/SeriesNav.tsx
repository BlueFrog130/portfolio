import { getSeriesPosts, type BlogPost } from '@/content/blog';
import { Link } from '@/lib/router';

/** Every part of a series, with the one being read marked */
export function SeriesNav({ post }: { post: BlogPost }) {
	if (!post.series) return null;
	const posts = getSeriesPosts(post.series.id);

	return (
		<nav aria-labelledby="series-heading">
			<h2 id="series-heading" className="text-2xl font-bold">
				{post.series.title}
			</h2>
			<ol className="mt-4 list-decimal space-y-1 pl-6 marker:text-moss">
				{posts.map((part) => (
					<li key={part.slug} className="pl-1">
						{part.slug === post.slug ? (
							<strong aria-current="page" className="block py-1">
								{part.title} (you’re here)
							</strong>
						) : (
							<Link
								to={`/blog/${part.slug}`}
								className="block w-fit py-1 underline decoration-1 underline-offset-[0.25em] hover:decoration-3"
							>
								{part.title}
							</Link>
						)}
					</li>
				))}
			</ol>
		</nav>
	);
}
