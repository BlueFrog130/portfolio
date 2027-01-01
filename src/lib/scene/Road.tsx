import { toPath, type Road as RoadShape, type RoadPair } from './roads';

function Lane({ road, className }: { road: RoadShape; className: string }) {
	const d = toPath(road);
	return (
		<svg
			className={`road ${className}`}
			viewBox="0 0 100 100"
			preserveAspectRatio="none"
			aria-hidden="true"
		>
			<path className="shoulder" d={d} />
			<path className="asphalt" d={d} />
			<path className="centre-line" d={d} />
		</svg>
	);
}

/** A short patch of road over the line where this section meets the one above */
function Join({ road, className }: { road: RoadShape; className: string }) {
	return (
		<div
			className={`road-join ${className}`}
			style={{ left: `${road.start[0]}%` }}
			aria-hidden="true"
		/>
	);
}

export function Road({ road, first }: { road: RoadPair; first?: boolean }) {
	return (
		<>
			<Lane road={road.wide} className="hidden lg:block" />
			<Lane road={road.narrow} className="lg:hidden" />
			{!first && (
				<>
					<Join road={road.wide} className="hidden lg:block" />
					<Join road={road.narrow} className="lg:hidden" />
				</>
			)}
		</>
	);
}
