import type { ReactNode } from 'react';
import { Land, morningSky, type Layer } from './Land';

const fields: Layer[] = [
	[0, '#e6c667'],
	[30, '#e6bb52'],
	[66, '#dba946'],
];

/** The top of every page except the landing page: a title in the open sky */
export function PageTop({
	scene,
	children,
}: {
	scene: 'hills' | 'prairie';
	children: ReactNode;
}) {
	return (
		<div className="relative isolate overflow-hidden">
			<div className="absolute inset-0 -z-10">
				<Land layers={morningSky} />
			</div>
			<div className="page-width pt-28 pb-10 sm:pt-36">{children}</div>
			{scene === 'hills' ? (
				<img
					src="/scene/hills.svg"
					alt=""
					width={1920}
					height={640}
					className="h-[max(10rem,16vw)] w-full object-cover object-[78%_20%]"
				/>
			) : (
				<div className="relative mt-24 h-24 sm:h-28">
					<Land layers={fields} roll={3} />
					<div className="page-width relative flex items-end justify-end gap-8 sm:gap-14">
						<img
							src="/scene/bales.svg"
							alt=""
							width={260}
							height={130}
							className="w-28 translate-y-4 sm:w-40"
						/>
						<img
							src="/scene/barn.svg"
							alt=""
							width={236}
							height={126}
							className="-mt-16 w-32 sm:w-44"
						/>
						<img
							src="/scene/windmill.svg"
							alt=""
							width={100}
							height={176}
							className="-mt-24 hidden w-20 sm:block"
						/>
					</div>
				</div>
			)}
		</div>
	);
}
