import { type ComponentType } from 'react';
import {
	lazyWithPreload,
	type PreloadableComponent,
	type RouteMeta,
} from '@/lib/router';

/** A section heading, for the contents list */
export interface Heading {
	id: string;
	text: string;
}

export interface SeriesInfo {
	id: string;
	title: string;
	part: number;
	totalParts: number;
}

export interface BlogPostMetadata {
	slug: string;
	title: string;
	description: string;
	tags: string[];
	publishedAt: string;
	featuredImage?: string;
	featured?: boolean;
	draft?: boolean;
	readTime: number;
	headings: Heading[];
	series?: SeriesInfo;
}

export interface BlogPost extends BlogPostMetadata {
	Content: PreloadableComponent<ComponentType>;
}

// Eager load metadata using ?metadata query
const metadataModules = import.meta.glob<{ default: BlogPostMetadata }>(
	'./*.mdx',
	{
		eager: true,
		query: '?metadata',
	},
);

// Lazy load content
const contentModules = import.meta.glob<ComponentType>('./*.mdx', {
	import: 'default',
});

// Filter out drafts in production
const isDev = import.meta.env.DEV;

export const blogPosts: BlogPost[] = Object.entries(metadataModules)
	.map(([path, mod]) => {
		return {
			...mod.default,
			Content: lazyWithPreload(async () => ({
				default: await contentModules[path](),
			})),
		};
	})
	.filter((post) => isDev || !post.draft)
	.sort(
		(a, b) =>
			new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
	);

// Load and preload blog post content (for route loader pattern)
export async function loadBlogPostContent(
	slug: string,
): Promise<BlogPost | undefined> {
	const post = blogPosts.find((p) => p.slug === slug);
	if (post) {
		await post.Content.preload();
	}
	return post;
}

export function getBlogPost(slug: string): BlogPost | undefined {
	return blogPosts.find((p) => p.slug === slug);
}

export function getFeaturedBlogPosts(): BlogPost[] {
	return blogPosts.filter((p) => p.featured);
}

export function searchBlogPosts(query: string): BlogPost[] {
	const words = query.toLowerCase().split(/\s+/).filter(Boolean);

	return blogPosts.filter((post) => {
		const text =
			`${post.title} ${post.description} ${post.tags.join(' ')}`.toLowerCase();
		return words.every((word) => text.includes(word));
	});
}

/** The series posts in order, and every other post with the newest first */
export function groupPosts(posts: BlogPost[]) {
	return {
		series: posts
			.filter((post) => post.series)
			.sort((a, b) => a.series!.part - b.series!.part),
		others: posts.filter((post) => !post.series),
	};
}

export function formatDate(date: string): string {
	return new Date(date).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC',
	});
}

export function getSeriesPosts(seriesId: string): BlogPost[] {
	return blogPosts
		.filter((post) => post.series?.id === seriesId)
		.sort((a, b) => (a.series?.part ?? 0) - (b.series?.part ?? 0));
}

export function getAdjacentSeriesPosts(post: BlogPost): {
	prev: BlogPost | null;
	next: BlogPost | null;
} {
	if (!post.series) {
		return { prev: null, next: null };
	}

	const seriesPosts = getSeriesPosts(post.series.id);
	const currentIndex = seriesPosts.findIndex((p) => p.slug === post.slug);

	return {
		prev: currentIndex > 0 ? seriesPosts[currentIndex - 1] : null,
		next:
			currentIndex < seriesPosts.length - 1
				? seriesPosts[currentIndex + 1]
				: null,
	};
}

export function getBlogPostMeta(slug: string): RouteMeta {
	const post = blogPosts.find((p) => p.slug === slug);

	if (!post) {
		return {
			title: 'Post Not Found | Adam Grady',
			description: 'The requested blog post could not be found.',
		};
	}

	return {
		title: `${post.title} | Adam Grady`,
		description: post.description,
		ogImage: post.featuredImage,
		keywords: post.tags,
		type: 'article',
		publishedTime: new Date(post.publishedAt).toISOString(),
		schema: 'Article',
		sitemapPriority: 0.7,
		sitemapChangefreq: 'monthly',
	};
}
