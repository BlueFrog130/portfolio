import { Suspense } from 'react';
import { getNextProject, type Project } from '@/content/projects';
import { ProjectChat } from '@/lib/chat/ProjectChat';
import { Contents } from '@/lib/components/Contents';
import { Layout } from '@/lib/components/Layout';
import { ButtonLink, Screenshot } from '@/lib/components/ui';
import { Link } from '@/lib/router';
import { PageTop } from '@/lib/scene/PageTop';
import NotFound from '@/pages/404/+Page';

export default function ProjectDetail({ project }: { project?: Project }) {
	if (!project) return <NotFound />;

	const next = getNextProject(project.slug);
	const extraLinks = [
		...(project.github
			? [{ label: 'Code on GitHub', href: project.github }]
			: []),
		...(project.moreLinks ?? []),
	];

	return (
		<Layout>
			<PageTop scene="prairie">
				<Link to="/#projects" className="text-link inline-block py-2">
					All projects
				</Link>
				<h1 className="mt-3 text-5xl leading-[1.05] font-bold tracking-[-0.02em] sm:text-7xl">
					{project.title}
				</h1>
				<p className="mt-5 max-w-[58ch] text-xl">{project.description}</p>
				<div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
					{project.link && (
						<ButtonLink href={project.link}>Visit the site</ButtonLink>
					)}
					<a
						href="#ask-heading"
						className="text-link inline-block py-2 lg:hidden"
					>
						Ask AI about it
					</a>
					{extraLinks.map(({ label, href }) => (
						<a key={href} href={href} className="text-link inline-block py-2">
							{label}
						</a>
					))}
				</div>
			</PageTop>

			<div className="page-width grid gap-x-16 gap-y-12 py-14 lg:grid-cols-[minmax(0,42rem)_minmax(0,1fr)] lg:py-20">
				<div className="min-w-0">
					<div className="border-[9px] border-post lg:border-[11px]">
						<Screenshot
							project={project}
							sizes="(min-width: 64rem) 42rem, 90vw"
							eager
						/>
					</div>
					<p className="mt-6">
						<strong>Built with</strong> {project.technologies.join(', ')}
					</p>
					<article className="prose prose-lg mt-10">
						<Suspense>
							<project.Content />
						</Suspense>
					</article>
				</div>
				<aside className="min-w-0 space-y-10 lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:self-start lg:overflow-y-auto lg:p-2">
					<section
						aria-labelledby="ask-heading"
						className="rounded-[6px] bg-sign p-5 sm:p-6"
					>
						<h2 id="ask-heading" className="mb-4 text-2xl font-bold">
							Ask about {project.title}
						</h2>
						<ProjectChat project={project} className="max-h-[32rem]" />
					</section>
					<div className="hidden lg:block">
						<Contents headings={project.headings} />
					</div>
				</aside>
			</div>

			<nav aria-label="Next project" className="bg-pine text-cream">
				<div className="page-width py-14">
					<p>Next project</p>
					<Link
						to={`/project/${next.slug}`}
						className="text-link text-4xl leading-tight font-bold sm:text-5xl"
					>
						{next.title}
					</Link>
				</div>
			</nav>
		</Layout>
	);
}
