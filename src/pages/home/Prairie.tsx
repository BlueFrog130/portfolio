import { useState } from 'react';
import clsx from 'clsx';
import { projects, type Project } from '@/content/projects';
import { ChatDialog } from '@/lib/chat/ChatDialog';
import { Land, type Layer } from '@/lib/scene/Land';
import { Road } from '@/lib/scene/Road';
import { roads } from '@/lib/scene/roads';
import { Billboard } from './Billboard';

const edgeOfTheFields: Layer[] = [
	[0, '#c0af4e'],
	[30, '#d3b550'],
	[68, '#e6bb52'],
];
const fields: Layer[] = [
	[0, '#e6bb52'],
	[17, '#e2b54b'],
	[33, '#e8c05c'],
	[50, '#dfb04a'],
	[66, '#e5b654'],
	[82, '#e0a954'],
];

// Written out in full so Tailwind can find them
const rows = [
	'lg:row-start-1',
	'lg:row-start-2',
	'lg:row-start-3',
	'lg:row-start-4',
	'lg:row-start-5',
	'lg:row-start-6',
	'lg:row-start-7',
	'lg:row-start-8',
];

export function Prairie() {
	const [asking, setAsking] = useState<Project | null>(null);

	return (
		<section data-road="prairie" data-header="wheat" className="relative">
			<Land layers={fields} roll={0.5} />
			<div className="absolute inset-x-0 top-0 h-44">
				<Land layers={edgeOfTheFields} roll={4} />
			</div>
			<div
				className="absolute inset-0 top-44 bg-[url(/scene/grass.svg)] bg-[length:720px_600px]"
				aria-hidden="true"
			/>
			<Road road={roads.prairie} />
			<div className="page-width relative z-20 pt-24 pb-28 lg:pt-20 lg:pb-36">
				<div className="grid gap-y-16 lg:grid-cols-2 lg:gap-x-[calc(var(--road)*2.5)] lg:gap-y-0">
					<div
						id="projects"
						className="pr-10 lg:col-start-1 lg:row-start-1 lg:pr-0"
					>
						<h2 className="text-5xl leading-[1.05] font-bold tracking-[-0.02em] lg:text-7xl">
							Things I’ve built
						</h2>
						<img
							src="/scene/bales.svg"
							alt=""
							width={260}
							height={130}
							className="mt-10 hidden w-48 lg:block"
						/>
					</div>
					{projects.map((project, index) => (
						<div
							key={project.slug}
							className={clsx(
								'lg:row-span-2',
								index % 2 ? 'lg:col-start-1' : 'lg:col-start-2',
								rows[index],
							)}
						>
							<Billboard project={project} onAsk={setAsking} />
						</div>
					))}
					<div
						className={clsx(
							'hidden items-end gap-16 self-end pb-16 lg:flex',
							projects.length % 2 ? 'lg:col-start-1' : 'lg:col-start-2',
							rows[projects.length],
						)}
						aria-hidden="true"
					>
						<img
							src="/scene/barn.svg"
							alt=""
							width={236}
							height={126}
							className="w-64"
						/>
						<img
							src="/scene/windmill.svg"
							alt=""
							width={100}
							height={176}
							className="w-24"
						/>
					</div>
				</div>
			</div>
			{asking && (
				<ChatDialog project={asking} onClose={() => setAsking(null)} />
			)}
		</section>
	);
}
