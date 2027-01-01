import type { Heading } from '@/content/blog';

/** Links to each section of a long page */
export function Contents({ headings }: { headings: Heading[] }) {
	if (headings.length < 3) return null;

	return (
		<nav aria-labelledby="contents-heading">
			<h2 id="contents-heading" className="text-xl font-bold">
				On this page
			</h2>
			<ul className="mt-2">
				{headings.map(({ id, text }) => (
					<li key={id}>
						<a
							href={`#${id}`}
							className="inline-block py-1 decoration-2 underline-offset-[0.25em] hover:underline"
						>
							{text}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
}
