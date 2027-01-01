import {
	education,
	experiences,
	publications,
	research,
	skills,
} from '@/lib/data';
import { Land, type Layer } from '@/lib/scene/Land';
import { Road } from '@/lib/scene/Road';
import { roads } from '@/lib/scene/roads';

const sunset: Layer[] = [
	[0, '#e0a954'],
	[14, '#e09a5e'],
	[29, '#d3836a'],
	[44, '#b96a74'],
	[58, '#96577a'],
	[72, '#704474'],
	[86, '#4b3565'],
];

/** Keeps a short last word with the one before it, as in “Engineer II” */
const keepLastWord = (title: string) =>
	title.replace(/ (\S{1,3})$/, '\u00a0$1');

export function Dusk() {
	return (
		<section
			data-road="dusk"
			data-header="plum"
			className="relative bg-plum text-cream"
		>
			<div className="absolute inset-x-0 top-0 h-72 lg:h-96">
				<Land layers={sunset} roll={3} />
			</div>
			<Road road={roads.dusk} />
			<div className="page-width relative z-20 pt-80 pb-20 lg:pt-[27rem] lg:pb-28">
				<div className="max-w-[54rem] pr-14 lg:max-w-[min(54rem,66vw)] lg:pr-0">
					<h2
						id="experience"
						className="text-4xl leading-[1.1] font-bold tracking-[-0.015em] sm:text-5xl lg:text-6xl"
					>
						Where I’ve worked
					</h2>
					<ol className="mt-10 space-y-9">
						{experiences.map((job) => (
							<li
								key={`${job.company}-${job.role}`}
								className="grid gap-x-8 gap-y-1 md:grid-cols-[11.5rem_1fr]"
							>
								<p className="text-lamp md:pt-1">
									{job.period.replace(' - ', ' to ').replace('Present', 'now')}
								</p>
								<div>
									<h3 className="text-2xl leading-snug font-bold">
										{keepLastWord(job.role)}, {job.company}
									</h3>
									<p className="mt-1 max-w-[60ch]">{job.summary}</p>
								</div>
							</li>
						))}
					</ol>

					<h2 className="mt-24 text-4xl leading-[1.1] font-bold tracking-[-0.015em]">
						What I work with
					</h2>
					<dl className="mt-8 space-y-4">
						{skills.map((group) => (
							<div
								key={group.title}
								className="grid gap-x-8 md:grid-cols-[11.5rem_1fr]"
							>
								<dt className="font-bold text-lamp">{group.title}</dt>
								<dd className="max-w-[60ch]">{group.skills.join(', ')}</dd>
							</div>
						))}
					</dl>

					<h2 className="mt-24 text-4xl leading-[1.1] font-bold tracking-[-0.015em]">
						Education and research
					</h2>
					<dl className="mt-8 space-y-4">
						{research
							.filter((post) => post.role === 'Graduate Assistant')
							.map((post) => (
								<div
									key={post.role}
									className="grid gap-x-8 md:grid-cols-[11.5rem_1fr]"
								>
									<dt className="text-lamp">
										{post.period.replace(' - ', ' to ')}
									</dt>
									<dd className="max-w-[60ch]">
										<strong>{post.role}</strong>
										<br />
										{post.description}
									</dd>
								</div>
							))}
						{education.map((school) => (
							<div
								key={school.degree}
								className="grid gap-x-8 md:grid-cols-[11.5rem_1fr]"
							>
								<dt className="text-lamp">{school.endDate.slice(-4)}</dt>
								<dd>
									<strong>
										{school.degree}, {school.field}
									</strong>
									<br />
									{school.institution}
								</dd>
							</div>
						))}
						{publications.map((paper) => (
							<div
								key={paper.url}
								className="grid gap-x-8 md:grid-cols-[11.5rem_1fr]"
							>
								<dt className="text-lamp">{paper.date.slice(-4)}</dt>
								<dd className="max-w-[60ch]">
									<a href={paper.url} className="text-link">
										{paper.title}
									</a>
									<br />
									Published research, IEEE
								</dd>
							</div>
						))}
					</dl>
				</div>
			</div>
		</section>
	);
}
