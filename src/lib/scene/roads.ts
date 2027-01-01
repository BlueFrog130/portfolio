type Point = [x: number, y: number];

/**
 * A road through one section: a start, then curves of two control points and
 * an end. Both numbers are percentages of the section, so the road bends to fit
 * any size. Roads always head down the page and enter and leave straight, which
 * is what lets one section's road join the next.
 */
export interface Road {
	start: Point;
	curves: [Point, Point, Point][];
}

/** `wide` is for screens with room beside the text, `narrow` for phones */
export interface RoadPair {
	wide: Road;
	narrow: Road;
}

const straight = (x: number): Road => ({
	start: [x, 0],
	curves: [
		[
			[x, 33],
			[x, 66],
			[x, 100],
		],
	],
});

export const roads = {
	foothills: {
		wide: {
			start: [50, 0],
			curves: [
				[
					[50, 11],
					[88, 5],
					[88, 27],
				],
				[
					[88, 66],
					[50, 62],
					[50, 100],
				],
			],
		},
		narrow: {
			start: [50, 0],
			curves: [
				[
					[50, 8],
					[100, 2],
					[100, 12],
				],
				[
					[100, 40],
					[100, 70],
					[100, 100],
				],
			],
		},
	},
	prairie: {
		wide: {
			start: [50, 0],
			curves: [
				[
					[50, 12],
					[48.7, 18],
					[48.7, 32],
				],
				[
					[48.7, 48],
					[51.3, 50],
					[51.3, 66],
				],
				[
					[51.3, 82],
					[50, 88],
					[50, 100],
				],
			],
		},
		narrow: {
			start: [100, 0],
			curves: [
				[
					[100, 7],
					[26, 5],
					[26, 17],
				],
				[
					[26, 29],
					[74, 27],
					[74, 41],
				],
				[
					[74, 55],
					[26, 53],
					[26, 67],
				],
				[
					[26, 83],
					[50, 86],
					[50, 100],
				],
			],
		},
	},
	dusk: {
		wide: {
			start: [50, 0],
			curves: [
				[
					[50, 10],
					[85, 6],
					[85, 23],
				],
				[
					[85, 50],
					[85, 75],
					[85, 100],
				],
			],
		},
		narrow: {
			start: [50, 0],
			curves: [
				[
					[50, 5],
					[100, 2],
					[100, 8],
				],
				[
					[100, 40],
					[100, 70],
					[100, 100],
				],
			],
		},
	},
	arrival: {
		wide: {
			start: [85, 0],
			curves: [
				[
					[85, 20],
					[50, 13],
					[50, 38],
				],
				[
					[50, 60],
					[50, 80],
					[50, 100],
				],
			],
		},
		narrow: {
			start: [100, 0],
			curves: [
				[
					[100, 30],
					[100, 60],
					[100, 78],
				],
				[
					[100, 93],
					[50, 84],
					[50, 100],
				],
			],
		},
	},
	city: { wide: straight(50), narrow: straight(50) },
} satisfies Record<string, RoadPair>;

export function toPath({ start, curves }: Road) {
	return `M${start.join(' ')}${curves
		.map((curve) => `C${curve.map((p) => p.join(' ')).join(' ')}`)
		.join('')}`;
}

/** How far across the road is at a given height. Both are 0 to 100. */
export function roadAt(road: Road, y: number) {
	let from = road.start;
	for (const [a, b, to] of road.curves) {
		if (y <= to[1]) {
			const at = (t: number, axis: 0 | 1) => {
				const u = 1 - t;
				return (
					u * u * u * from[axis] +
					3 * u * u * t * a[axis] +
					3 * u * t * t * b[axis] +
					t * t * t * to[axis]
				);
			};
			// The road only goes down, so halving the range finds the right spot
			let [low, high] = [0, 1];
			for (let i = 0; i < 18; i++) {
				const middle = (low + high) / 2;
				if (at(middle, 1) < y) low = middle;
				else high = middle;
			}
			return at(low, 0);
		}
		from = to;
	}
	return from[0];
}
