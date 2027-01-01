import { Link } from '@/lib/router';
import { Screenshot } from '@/lib/components/ui';
import type { Project } from '@/content/projects';

/** A project on a roadside billboard */
export function Billboard({
	project,
	onAsk,
}: {
	project: Project;
	onAsk: (project: Project) => void;
}) {
	return (
		<article>
			<div className="relative z-10 border-[9px] border-post bg-sign lg:border-[11px]">
				<Link to={`/project/${project.slug}`} tabIndex={-1} aria-hidden="true">
					<Screenshot project={project} sizes="(min-width: 64rem) 38vw, 88vw" />
				</Link>
				<div className="px-5 pt-6 pb-5 sm:px-7">
					<h3 className="text-3xl leading-tight font-bold tracking-[-0.01em]">
						<Link
							to={`/project/${project.slug}`}
							className="decoration-3 underline-offset-[0.2em] hover:underline"
						>
							{project.title}
						</Link>
					</h3>
					<p className="mt-2">{project.summary}</p>
					<div className="mt-4 flex flex-wrap gap-x-7 gap-y-1">
						<Link
							to={`/project/${project.slug}`}
							className="text-link inline-block py-2"
							aria-label={`How I built ${project.title}`}
						>
							How I built it
						</Link>
						<button
							type="button"
							onClick={() => onAsk(project)}
							className="text-link py-2"
							aria-label={`Ask AI about ${project.title}`}
						>
							Ask AI about it
						</button>
					</div>
				</div>
			</div>
			<div className="flex justify-between px-[16%]" aria-hidden="true">
				<span className="h-12 w-3 bg-post lg:h-16 lg:w-4" />
				<span className="h-12 w-3 bg-post lg:h-16 lg:w-4" />
			</div>
		</article>
	);
}
