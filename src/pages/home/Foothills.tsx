import { introductions } from '@/lib/data';
import { Land, type Layer } from '@/lib/scene/Land';
import { Road } from '@/lib/scene/Road';
import { roads } from '@/lib/scene/roads';

const forest: Layer[] = [
	[0, '#1c4a40'],
	[22, '#214f40'],
	[48, '#27553f'],
];
const downhill: Layer[] = [
	[0, '#27553f'],
	[12, '#3a643f'],
	[30, '#587641'],
	[48, '#7a8a44'],
	[65, '#9d9f49'],
	[82, '#c0af4e'],
];

export function Foothills() {
	return (
		<section
			data-road="foothills"
			data-header="pine"
			className="relative text-cream"
		>
			<Land layers={forest} />
			<div className="absolute inset-x-0 bottom-0 h-72 lg:h-88">
				<Land layers={downhill} roll={3} />
			</div>
			<Road road={roads.foothills} first />
			<img
				src="/scene/treeline.svg"
				alt=""
				width={620}
				height={210}
				className="absolute -top-16 left-1/2 z-20 w-72 max-w-none -translate-x-1/2 lg:-top-24 lg:w-[30rem]"
			/>
			<img
				src="/scene/pines.svg"
				alt=""
				width={420}
				height={570}
				className="absolute top-[17%] left-[66%] hidden w-[13%] xl:block"
			/>
			<div className="page-width relative z-20 pt-52 pb-72 lg:pt-64 lg:pb-96">
				<div className="max-w-[46rem] pr-14 lg:max-w-[min(46rem,60vw)] lg:pr-0">
					<h2 className="text-4xl leading-[1.12] font-bold tracking-[-0.015em] sm:text-5xl">
						I find a better way to work, then get people using it.
					</h2>
					<dl className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2">
						{introductions.map(({ title, description }) => (
							<div key={title}>
								<dt className="text-2xl font-bold text-straw">{title}</dt>
								<dd className="mt-1.5 max-w-[34ch]">{description}</dd>
							</div>
						))}
					</dl>
				</div>
			</div>
		</section>
	);
}
