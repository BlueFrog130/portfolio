import {
	blogPosts,
	formatDate,
	groupPosts,
	type BlogPost,
} from '@/content/blog';
import { Contents } from '@/lib/components/Contents';
import { Layout } from '@/lib/components/Layout';
import { SeriesNav } from '@/lib/components/SeriesNav';
import { Link } from '@/lib/router';
import { PageTop } from '@/lib/scene/PageTop';
import NotFound from '@/pages/404/+Page';

interface BlogPostPageProps {
	post?: BlogPost;
	prev: BlogPost | null;
	next: BlogPost | null;
}

/** What to read after a post: the next part, or something outside the series */
function getNextRead(post: BlogPost, next: BlogPost | null) {
	if (next) return { label: 'Next in the series', post: next };
	const { series, others } = groupPosts(blogPosts);
	const other =
		others.find((p) => p.slug !== post.slug) ??
		series.find((p) => p.slug !== post.slug);
	return other && { label: 'Read next', post: other };
}

export default function BlogPostPage({ post, next }: BlogPostPageProps) {
	if (!post) return <NotFound />;

	const nextRead = getNextRead(post, next);

	return (
		<Layout>
			<PageTop scene="hills">
				<Link to="/blog" className="text-link inline-block py-2">
					All posts
				</Link>
				<h1 className="mt-3 max-w-[22ch] text-4xl leading-[1.08] font-bold tracking-[-0.02em] sm:text-6xl">
					{post.title}
				</h1>
				<p className="mt-5 max-w-[60ch] text-xl">{post.description}</p>
				<p className="mt-5">
					{formatDate(post.publishedAt)}, {post.readTime} minute read
					{post.series &&
						`, part ${post.series.part} of ${post.series.totalParts}`}
				</p>
			</PageTop>

			<div className="page-width grid gap-x-16 gap-y-10 py-14 lg:grid-cols-[minmax(0,42rem)_minmax(0,1fr)] lg:py-20">
				<aside className="lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:max-h-[calc(100svh-7rem)] lg:self-start lg:overflow-y-auto">
					<Contents headings={post.headings} />
				</aside>
				<div className="min-w-0 lg:col-start-1 lg:row-start-1">
					<article className="prose prose-lg">
						<post.Content />
					</article>
					{post.series && (
						<div className="mt-16 rounded-[6px] bg-fog p-6 sm:p-8">
							<SeriesNav post={post} />
						</div>
					)}
				</div>
			</div>

			{nextRead && (
				<nav aria-label={nextRead.label} className="bg-pine text-cream">
					<div className="page-width py-14">
						<p>{nextRead.label}</p>
						<Link
							to={`/blog/${nextRead.post.slug}`}
							className="text-link text-3xl leading-tight font-bold sm:text-4xl"
						>
							{nextRead.post.title}
						</Link>
					</div>
				</nav>
			)}
		</Layout>
	);
}
