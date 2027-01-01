/** Where a colour sits, as a percentage of the way down */
export type Layer = [at: number, colour: string];

/** A gently rolling line from left to right, in a 100 by 100 box */
function rollingEdge(at: number, roll: number, index: number) {
	const phase = index * 1.9;
	const y = (x: number) =>
		at +
		roll * Math.sin(x / 17 + phase) +
		roll * 0.45 * Math.sin(x / 7.5 + phase * 2);
	let line = '';
	for (let x = 0; x <= 100; x += 2.5) line += `L${x} ${y(x).toFixed(2)}`;
	return line;
}

/**
 * The ground (or sky) behind a section, drawn as flat rolling layers.
 * It stretches to whatever height the content needs.
 */
export function Land({ layers, roll = 1 }: { layers: Layer[]; roll?: number }) {
	return (
		<svg
			// A pixel over, so no hairline shows where two sections meet
			className="absolute inset-x-0 top-0 h-[calc(100%+1px)] w-full"
			viewBox="0 0 100 100"
			preserveAspectRatio="none"
			aria-hidden="true"
		>
			<rect width="100" height="100" fill={layers[0][1]} />
			{layers.slice(1).map(([at, colour], index) => (
				<path
					key={at}
					fill={colour}
					d={`M0 100${rollingEdge(at, roll, index)}L100 100Z`}
				/>
			))}
		</svg>
	);
}

export const morningSky: Layer[] = [
	[0, '#bcd6dc'],
	[11, '#c4dadd'],
	[23, '#ccddda'],
	[35, '#d4e0d8'],
	[47, '#dde2d3'],
	[59, '#e5e1ca'],
	[70, '#ede1c2'],
	[80, '#f4e0bd'],
];
