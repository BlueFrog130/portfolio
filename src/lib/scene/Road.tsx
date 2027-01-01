import { toPath, type Road as RoadShape, type RoadPair } from './roads';

function Lane({ road, className }: { road: RoadShape; className: string }) {
	const d = toPath(road);
	const early = (by: number) =>
		`M${road.start[0]} ${-by}V0${d.slice(d.indexOf('C'))}`;
	return (
		<svg
			className={`road ${className}`}
			viewBox="0 0 100 100"
			preserveAspectRatio="none"
			aria-hidden="true"
		>
			{/* Each layer starts a hair early and covers the end of the one below,
			    so the join with the road above it doesn't show */}
			<path className="shoulder" d={early(0.15)} />
			<path className="asphalt" d={early(0.3)} />
			<path className="centre-line" d={d} />
		</svg>
	);
}

export function Road({ road }: { road: RoadPair }) {
	return (
		<>
			<Lane road={road.wide} className="hidden lg:block" />
			<Lane road={road.narrow} className="lg:hidden" />
		</>
	);
}
