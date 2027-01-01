/**
 * Draws the South Dakota artwork for the landing page into public/scene/.
 * Run with `pnpm generate:scene` after changing anything here.
 *
 * The whole page shares one viewpoint: looking down at the land from the west,
 * with the Black Hills furthest away at the top and the falls nearest at the
 * bottom. Things lower on the page stand in front of things above them.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../public/scene');
mkdirSync(OUT, { recursive: true });

// Seeded so the drawing is the same every time it's generated
function random(seed) {
	let a = seed;
	const next = () => {
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	return {
		next,
		range: (min, max) => min + (max - min) * next(),
		pick: (list) => list[Math.floor(next() * list.length)],
	};
}

const channels = (hex) =>
	[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, k) => {
	const [x, y] = [channels(a), channels(b)];
	return (
		'#' +
		x
			.map((v, i) =>
				Math.round(v * (1 - k) + y[i] * k)
					.toString(16)
					.padStart(2, '0'),
			)
			.join('')
	);
};
const n = (v) => String(Math.round(v * 10) / 10);
const points = (list) => list.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
const shape = (list, fill) => `<path fill="${fill}" d="M${points(list)}Z"/>`;

function save(name, width, height, body) {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${body}</svg>\n`;
	writeFileSync(join(OUT, `${name}.svg`), svg);
	console.log(`  ${name}.svg  ${(svg.length / 1024).toFixed(1)} kB`);
}

/** A ridge line built by splitting a few peaks over and over */
function ridge({
	base,
	height,
	step,
	seed,
	width = 1920,
	depth = 3,
	rough = 0.16,
}) {
	const r = random(seed);
	let line = [];
	let peak = false;
	for (let x = -80; x < width + 80; x += step * r.range(0.6, 1.4)) {
		line.push([x, base - height * (peak ? r.range(0.5, 1) : r.range(0, 0.3))]);
		peak = !peak;
	}
	line.push([width + 90, base]);
	for (let i = 0; i < depth; i++) {
		line = line.flatMap((p, k) => {
			if (k === 0) return [p];
			const q = line[k - 1];
			const d = p[0] - q[0];
			return [
				[q[0] + d / 2, (q[1] + p[1]) / 2 + r.range(-rough, rough) * d],
				p,
			];
		});
	}
	return line;
}
const heightAt = (line, x) => {
	const i = Math.max(
		1,
		line.findIndex((p) => p[0] >= x),
	);
	const [a, b] = [line[i - 1], line[i]];
	return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1);
};
const fillBelow = (line, bottom, fill) =>
	shape(
		[[line[0][0], bottom], ...line, [line[line.length - 1][0], bottom]],
		fill,
	);

const TIERS = [
	[1, 0.52, 0.56],
	[0.72, 0.27, 0.8],
	[0.46, 0.06, 1],
];
function pine(x, y, h, fill, shade) {
	const w = h * 0.36;
	let tree = '';
	let dark = '';
	for (const [top, bottom, k] of TIERS) {
		tree += `M${n(x)} ${n(y - h * top)}L${n(x + (w * k) / 2)} ${n(y - h * bottom)}H${n(x - (w * k) / 2)}Z`;
		dark += `M${n(x)} ${n(y - h * top)}L${n(x + (w * k) / 2)} ${n(y - h * bottom)}H${n(x)}Z`;
	}
	tree += `M${n(x - h * 0.03)} ${n(y - h * 0.08)}h${n(h * 0.06)}v${n(h * 0.1)}h${n(-h * 0.06)}Z`;
	return (
		`<path d="${tree}" fill="${fill}"/>` +
		(shade ? `<path d="${dark}" fill="${shade}"/>` : '')
	);
}

// ---------------------------------------------------------------- Black Hills
function spires(cx, base, count, tallest, seed) {
	const r = random(seed);
	const middle = (count - 1) / 2;
	return Array.from({ length: count }, (_, i) => [Math.abs(i - middle), i])
		.sort((a, b) => b[0] - a[0])
		.map(([distance, i]) => {
			const w = r.range(38, 58);
			const x = cx + (i - middle) * 36;
			const h = tallest * (1 - distance / (count * 0.72)) * r.range(0.8, 1.06);
			const t = base - h;
			const at = (k) => n(x + w * k);
			const down = (k) => n(t + h * k);
			return (
				`<path fill="#d6cdc2" d="M${at(-0.5)} ${base}L${at(-0.42)} ${down(0.35)}L${at(-0.3)} ${down(0.1)}Q${at(-0.16)} ${n(t - 7)} ${at(0.06)} ${n(t)}L${at(0.28)} ${down(0.13)}L${at(0.38)} ${down(0.42)}L${at(0.5)} ${base}Z"/>` +
				`<path fill="#a89f9b" d="M${at(0.06)} ${n(t)}L${at(0.28)} ${down(0.13)}L${at(0.38)} ${down(0.42)}L${at(0.5)} ${base}H${at(0.1)}L${at(0.16)} ${down(0.5)}L${at(0.02)} ${down(0.24)}Z"/>` +
				`<path stroke="#b9afa7" stroke-width="3" d="M${at(-0.16)} ${down(0.3)}l-4 ${n(h * 0.3)}"/>`
			);
		})
		.join('');
}

function hills() {
	let art = fillBelow(
		ridge({ base: 250, height: 125, step: 200, seed: 4 }),
		700,
		'#9dbcc0',
	);
	art += fillBelow(
		ridge({ base: 320, height: 150, step: 180, seed: 5 }),
		700,
		'#739f9f',
	);
	art += spires(1390, 420, 9, 345, 3) + spires(330, 410, 5, 190, 9);
	for (const [base, height, step, seed, fill, size, trees] of [
		[395, 100, 220, 12, '#4d8177', 46, 200],
		[462, 92, 240, 21, '#2f6357', 66, 160],
		[540, 72, 270, 33, '#1c4a40', 92, 125],
	]) {
		const line = ridge({ base, height, step, seed, depth: 2, rough: 0.08 });
		const r = random(seed);
		for (let i = 0; i < trees; i++) {
			const x = r.range(-20, 1940);
			art += pine(x, heightAt(line, x) + 10, size * r.range(0.6, 1.15), fill);
		}
		art += fillBelow(line, 700, fill);
	}
	save('hills', 1920, 640, art);
}

/** Pines that stand in front of the road where it leaves the hills */
function treeline() {
	const r = random(8);
	const trees = Array.from({ length: 26 }, (_, i) => [
		20 + i * 23 + r.range(-9, 9),
		150 + r.range(-12, 44) * (1 - Math.abs(i - 12.5) / 16),
		r.range(84, 138),
	]).sort((a, b) => a[1] - b[1]);
	save(
		'treeline',
		620,
		210,
		trees.map(([x, y, h]) => pine(x, y, h, '#143a32', '#0f2e28')).join(''),
	);
}

/** A stand of pines that thins out downhill */
function pines() {
	const r = random(17);
	const trees = [];
	for (let i = 0; i < 150; i++) {
		const y = r.range(110, 1180);
		const x = r.range(24, 396);
		if (r.next() > 1.05 - y / 1250) continue;
		trees.push([x, y, r.range(70, 128)]);
	}
	trees.sort((a, b) => a[1] - b[1]);
	save(
		'pines',
		420,
		1200,
		trees
			.map(([x, y, h]) => {
				const k = y / 1200;
				return pine(
					x,
					y,
					h,
					mix('#14392f', '#39602f', k),
					mix('#0f2d27', '#2c4f2a', k),
				);
			})
			.join(''),
	);
}

// -------------------------------------------------------------------- Prairie
function grass() {
	const r = random(23);
	let art = '';
	for (let i = 0; i < 46; i++) {
		const [x, y] = [r.range(14, 706), r.range(24, 596)];
		const colour = r.pick(['#fff1c0', '#7a5a1c', '#8f7a2c']);
		art += `<path stroke="${colour}" d="M${n(x)} ${n(y)}q-2-9-8-15M${n(x)} ${n(y)}q0-12 1-20M${n(x)} ${n(y)}q3-9 9-14"/>`;
	}
	save(
		'grass',
		720,
		600,
		`<g fill="none" stroke-width="2.2" stroke-linecap="round" opacity=".55">${art}</g>`,
	);
}

const bale = (x, y) =>
	`<g transform="translate(${x} ${y})"><path d="M0-44H46A22 22 0 0 1 46 0H0Z" fill="#b9832f"/><ellipse cy="-22" rx="17" ry="22" fill="#f0cf7a"/><path d="M0-22m-4 0a4 6 0 1 1 8 2a8 11 0 1 1-15-4a11 15 0 1 1 21 6" fill="none" stroke="#b9832f" stroke-width="2.4"/></g>`;

function farm() {
	save('bales', 260, 130, bale(24, 56) + bale(160, 78) + bale(74, 122));
	save(
		'barn',
		236,
		126,
		'<g transform="translate(70 120)"><path d="M-62 0V-62L-44-92 0-112 44-92 62-62V0Z" fill="#a63d33"/><path d="M62-62V0H98V-58L78-88 0-112 44-92Z" fill="#7c2b2a"/><path d="M-66-60L-46-94 0-115 78-91 102-56 96-54 76-86 0-109-43-90-60-58Z" fill="#f2ead8"/><path d="M-22 0V-44H22V0M-22-44L22 0M22-44L-22 0" stroke="#f2ead8" stroke-width="4" fill="#8f332c"/><path d="M118 0V-96a19 19 0 0 1 38 0V0Z" fill="#d9d5cb"/><path d="M137-115a19 19 0 0 1 19 19V0H142V-96q0-12-5-19Z" fill="#aaa7a2"/></g>',
	);
	const blades = Array.from(
		{ length: 8 },
		(_, i) =>
			`<path d="M-3-4L-7-34H7L3-4Z" transform="rotate(${i * 45})" fill="#f6efe0" stroke="#8a7a66"/>`,
	).join('');
	save(
		'windmill',
		100,
		176,
		`<g transform="translate(42 172)"><path d="M-20 0L-4-130M20 0L4-130M-15-40H15M-10-80H10M-15-40L10-80M15-40L-10-80" stroke="#5a4a3a" stroke-width="4" fill="none"/><path d="M4-136L44-146V-122Z" fill="#a63d33"/><g transform="translate(0 -134)">${blades}<circle r="5" fill="#5a4a3a"/></g></g>`,
	);
}

// ---------------------------------------------------------------- Sioux Falls
const LIT = '#ffd77e';

/** A block seen from slightly above: front, side and roof */
function building(x, base, w, h, fill, seed, { lit = 0.5, side = 26 } = {}) {
	const r = random(seed);
	const top = base - h;
	const lift = side * 0.5;
	let art =
		shape(
			[
				[x + w, top],
				[x + w + side, top - lift],
				[x + w + side, base - lift],
				[x + w, base],
			],
			mix(fill, '#14142e', 0.42),
		) +
		shape(
			[
				[x, top],
				[x + side, top - lift],
				[x + w + side, top - lift],
				[x + w, top],
			],
			mix(fill, '#e9dcff', 0.2),
		) +
		shape(
			[
				[x, top],
				[x + w, top],
				[x + w, base],
				[x, base],
			],
			fill,
		);
	const columns = Math.floor((w - 14) / 18);
	const inset = (w - columns * 18 + 9) / 2;
	let on = '';
	let off = '';
	for (let y = top + 15; y < base - 22; y += 21) {
		for (let c = 0; c < columns; c++) {
			const window = `M${n(x + inset + c * 18)} ${n(y)}h9v11h-9Z`;
			if (r.next() < lit) on += window;
			else off += window;
		}
	}
	art += `<path d="${off}" fill="${mix(fill, '#ffffff', 0.12)}"/><path d="${on}" fill="${LIT}"/>`;
	return art;
}

/** St. Joseph Cathedral, lit up on its hill */
function cathedral(x, base) {
	const stone = '#e8d3cf';
	let art =
		`<path d="M${x - 62} ${base}V${base - 120}L${x} ${base - 162}L${x + 62} ${base - 120}V${base}Z" fill="${mix(stone, '#8d6f92', 0.18)}"/>` +
		`<circle cx="${x}" cy="${base - 104}" r="18" fill="${LIT}"/><path d="M${x} ${base - 122}v36M${x - 18} ${base - 104}h36M${x - 13} ${base - 117}l26 26M${x + 13} ${base - 117}l-26 26" stroke="#8d6f92" stroke-width="2.5"/>` +
		`<path d="M${x - 16} ${base}V${base - 44}a16 16 0 0 1 32 0V${base}Z" fill="#4b3565"/>`;
	for (const d of [-1, 1]) {
		const c = x + d * 80;
		art +=
			`<path d="M${c - 26} ${base}V${base - 214}H${c + 26}V${base}Z" fill="${stone}"/><path d="M${c + 8} ${base}V${base - 214}H${c + 26}V${base}Z" fill="${mix(stone, '#8d6f92', 0.34)}"/>` +
			`<path d="M${c - 30} ${base - 212}L${c} ${base - 318}L${c + 30} ${base - 212}Z" fill="#4f8f83"/><path d="M${c} ${base - 318}L${c + 30} ${base - 212}H${c + 6}Z" fill="#35675f"/>` +
			`<path d="M${c} ${base - 318}v-22m-7 8h14" stroke="${stone}" stroke-width="3"/>` +
			[150, 80]
				.map(
					(y) =>
						`<path d="M${c - 9} ${base - y}v-26a9 9 0 0 1 18 0v26Z" fill="${y === 150 ? LIT : '#4b3565'}"/>`,
				)
				.join('');
	}
	return art;
}

/** The old quartzite courthouse and its clock tower */
function courthouse(x, base) {
	const stone = '#b9737b';
	const dark = mix(stone, '#2c2a50', 0.35);
	const arches = (y, count, from, gap) =>
		Array.from(
			{ length: count },
			(_, i) =>
				`<path d="M${from + i * gap} ${y}v-17a7 7 0 0 1 14 0v17Z" fill="${i % 3 === 1 ? '#4b3565' : LIT}"/>`,
		).join('');
	return (
		`<path d="M${x - 92} ${base}V${base - 92}H${x + 92}V${base}Z" fill="${stone}"/>` +
		`<path d="M${x - 98} ${base - 92}L${x - 74} ${base - 126}H${x + 74}L${x + 98} ${base - 92}Z" fill="#4a4468"/>` +
		arches(base - 14, 9, x - 84, 19.3) +
		arches(base - 56, 9, x - 84, 19.3) +
		`<path d="M${x - 27} ${base}V${base - 196}H${x + 27}V${base}Z" fill="${mix(stone, '#ffffff', 0.1)}"/><path d="M${x + 10} ${base}V${base - 196}H${x + 27}V${base}Z" fill="${dark}"/>` +
		`<path d="M${x - 33} ${base - 194}L${x} ${base - 250}L${x + 33} ${base - 194}Z" fill="#4a4468"/>` +
		`<circle cx="${x}" cy="${base - 166}" r="15" fill="#fff3d0"/><path d="M${x} ${base - 176}v10l7 5" stroke="#4b3565" stroke-width="2.6" fill="none"/>` +
		`<path d="M${x - 12} ${base}V${base - 30}a12 12 0 0 1 24 0V${base}Z" fill="#4b3565"/>`
	);
}

function bush(r, x, y, scale = 1) {
	const fill = r.pick(['#25423f', '#1f3a3b', '#2f4d46']);
	return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r.range(22, 36) * scale)}" ry="${n(r.range(16, 25) * scale)}" fill="${fill}"/>`;
}

function city() {
	const r = random(51);
	const ground = '#232648';
	let art = '';
	// Lit-up blocks at the back, then the front row. The middle is left open
	// because the road comes through it.
	const back = [
		[-20, 130, 110],
		[130, 96, 150],
		[300, 108, 190],
		[470, 92, 148],
		[1100, 96, 142],
		[1190, 118, 196],
		[1500, 108, 150],
		[1640, 96, 118],
		[1770, 150, 132],
	];
	back.forEach(([x, w, h], i) => {
		art += building(x, 430, w, h, '#4d4480', 40 + i, { lit: 0.42 });
	});
	art += `<path d="M-10 560V446Q300 404 620 430T1300 424T1930 440V560Z" fill="${mix(ground, '#4d4480', 0.2)}"/>`;
	art += cathedral(664, 462);
	const front = [
		[40, 112, 168],
		[216, 120, 248],
		[400, 126, 200],
		[1092, 124, 300],
		[1244, 104, 212],
		[1620, 120, 226],
		[1778, 118, 152],
	];
	front.forEach(([x, w, h], i) => {
		art += building(x, 506, w, h, i % 2 ? '#3f3a74' : '#5a4c92', 70 + i);
	});
	art += courthouse(1478, 510);
	art += `<path d="M0 560V504H1920V560Z" fill="${ground}"/>`;
	for (let x = -10; x < 1940; x += 34) {
		if (x > 810 && x < 1076) continue;
		art += bush(r, x + r.range(-8, 8), 512 + r.range(-5, 8), 0.86);
	}
	// Street lights down both sides of the road
	for (const [x, y] of [
		[842, 330],
		[1076, 330],
		[842, 420],
		[1076, 420],
		[842, 506],
		[1076, 506],
	]) {
		const arm = x < 960 ? 1 : -1;
		art += `<path d="M${x} ${y}v-62q0-10 ${10 * arm}-10h${8 * arm}" fill="none" stroke="#8c83b8" stroke-width="3.5"/><circle cx="${x + 20 * arm}" cy="${y - 70}" r="5.5" fill="${LIT}"/><circle cx="${x + 20 * arm}" cy="${y - 70}" r="17" fill="${LIT}" opacity=".16"/>`;
	}
	save('city', 1920, 560, art);
}

// ------------------------------------------------------------------ The falls
/**
 * One river coming down four ledges of pink quartzite. Every ledge has a top
 * you look down on and a broken front face. Water crosses the top of a ledge,
 * drops over its lip, and carries on from where it landed.
 */
function falls() {
	const W = 1920;
	const H = 620;
	const r = random(97);
	const ROCK = ['#dba29c', '#cf918f', '#c38285', '#b5727b'];
	const FACE = ['#b46d77', '#a5606d', '#955463', '#85495a'];
	const CRACK = '#5d3048';

	const ledges = [
		{ y: 86, drop: 44, falls: [[900, 1180]] },
		{
			y: 176,
			drop: 56,
			falls: [
				[690, 850],
				[1010, 1300],
			],
		},
		{
			y: 288,
			drop: 64,
			falls: [
				[520, 700],
				[850, 985],
				[1150, 1440],
			],
		},
		{
			y: 412,
			drop: 74,
			falls: [
				[360, 610],
				[800, 1110],
				[1300, 1500],
			],
		},
	];
	// Which fall each stream came from, as [from, to]
	const streams = [
		null,
		[
			[0, 0],
			[0, 1],
		],
		[
			[0, 0],
			[1, 1],
			[1, 2],
		],
		[
			[0, 0],
			[1, 1],
			[2, 1],
			[2, 2],
		],
	];

	// Break every lip into blocks of uneven width and height
	for (const ledge of ledges) {
		ledge.blocks = [];
		for (let x = -30; x < W + 30; ) {
			const width = r.range(44, 128);
			ledge.blocks.push({
				a: x,
				b: x + width,
				left: r.range(-11, 9),
				right: r.range(-9, 11),
				foot: r.range(-10, 13),
			});
			x += width;
		}
		const sway = r.range(0, 6);
		ledge.lip = (x) => ledge.y + 15 * Math.sin(x / 310 + sway);
		ledge.foot = (x) => ledge.lip(x) + ledge.drop;
	}
	const along = (from, to, f) => {
		const list = [];
		for (let x = from; x < to; x += 40) list.push([x, f(x)]);
		list.push([to, f(to)]);
		return list;
	};

	function top(index) {
		const ledge = ledges[index];
		const above = index ? ledges[index - 1].foot : () => -10;
		const back = along(-30, W + 30, (x) => above(x) - 16);
		const front = along(-30, W + 30, (x) => ledge.lip(x) + 12).reverse();
		let art = shape([...back, ...front], ROCK[index]);
		// Joints in the stone, running the way the ledge does
		for (let i = 0; i < 34; i++) {
			const x = r.range(0, W);
			const y = above(x) + (ledge.lip(x) - above(x)) * r.range(0.2, 0.85);
			const long = r.range(24, 92);
			art += `<path d="M${n(x)} ${n(y)}l${n(long * 0.45)} ${n(r.range(-5, 3))}l${n(long * 0.55)} ${n(r.range(-2, 5))}" stroke="${mix(ROCK[index], r.next() < 0.5 ? CRACK : '#ffe3d6', 0.42)}" stroke-width="2.6" fill="none"/>`;
		}
		return art;
	}

	function stream(index, from, to) {
		const start = ledges[index - 1];
		const end = ledges[index];
		const [a, b] = start.falls[from];
		const [c, d] = end.falls[to];
		const [y0, y1] = [start.foot((a + b) / 2) - 8, end.lip((c + d) / 2) + 6];
		const m = (y0 + y1) / 2;
		let art = `<path fill="#a8cbdc" d="M${a - 12} ${n(y0)}C${a - 16} ${n(m)} ${c - 6} ${n(m)} ${c} ${n(y1)}H${d}C${d + 6} ${n(m)} ${b + 16} ${n(m)} ${b + 12} ${n(y0)}Z"/>`;
		for (let i = 0; i < 9; i++) {
			const k = r.range(0.06, 0.94);
			const [x0, x1] = [a + (b - a) * k, c + (d - c) * k];
			art += `<path d="M${n(x0)} ${n(y0 + 12)}C${n(x0)} ${n(m)} ${n(x1)} ${n(m)} ${n(x1)} ${n(y1)}" stroke="${r.pick(['#d9ebf1', '#eef7f9', '#86b2c9'])}" stroke-width="${r.pick([2.5, 3.5, 5])}" fill="none" stroke-linecap="round" stroke-dasharray="${n(r.range(26, 70))} ${n(r.range(10, 34))}"/>`;
		}
		return art;
	}

	function face(index) {
		const ledge = ledges[index];
		let art = '';
		for (const block of ledge.blocks) {
			const { a, b } = block;
			const tl = ledge.lip(a) + block.left;
			const tr = ledge.lip(b) + block.right;
			const bl = ledge.foot(a) + block.foot;
			const br = ledge.foot(b) + block.foot;
			const fill = mix(
				FACE[index],
				r.pick(['#e9b3a6', '#4b2440']),
				r.range(0, 0.16),
			);
			art += shape(
				[
					[a, tl],
					[b - 2, tr],
					[b + 1, br],
					[a + 3, bl],
				],
				fill,
			);
			// The lit edge along the top, and the shadow where it meets the next ledge
			art += shape(
				[
					[a, tl],
					[b - 2, tr],
					[b - 4, tr + 8],
					[a + 3, tl + 9],
				],
				mix(fill, '#ffdccb', 0.5),
			);
			const split = a + (b - a) * r.range(0.3, 0.7);
			art += `<path d="M${n(split)} ${n((tl + tr) / 2 + 12)}l${n(r.range(-5, 5))} ${n(ledge.drop * r.range(0.35, 0.72))}" stroke="${mix(fill, CRACK, 0.55)}" stroke-width="2.6" fill="none"/>`;
			art += `<path d="M${n(a + 1)} ${n(tl + 5)}L${n(a + 3)} ${n(bl)}" stroke="${mix(fill, CRACK, 0.75)}" stroke-width="3.4"/>`;
		}
		return art;
	}

	function drop(index) {
		const ledge = ledges[index];
		let art = '';
		for (const [a, b] of ledge.falls) {
			const spread = ledge.drop * 0.16;
			const lip = along(a, b, (x) => ledge.lip(x) + 3 + 4 * Math.sin(x / 17));
			const foot = along(a - spread, b + spread, (x) => ledge.foot(x) + 7);
			art += shape([...lip, ...foot.reverse()], '#dcecf2');
			for (let x = a + 5; x < b - 3; x += r.range(7, 15)) {
				const k = ((x - a) / (b - a) - 0.5) * 2;
				const y = ledge.lip(x) + r.range(4, 20);
				const length = (ledge.foot(x) - y) * r.range(0.45, 1);
				art += `<path d="M${n(x)} ${n(y)}q${n(k * 2)} ${n(length * 0.4)} ${n(k * spread * 0.9)} ${n(length)}" stroke="${r.pick(['#ffffff', '#ffffff', '#a8cbdc', '#bcd8e4', '#8ab4ca'])}" stroke-width="${r.pick([2.5, 4, 5.5])}" fill="none" stroke-linecap="round"/>`;
			}
			// A dry rock or two parting the water on the wider falls
			if (b - a > 240) {
				const x = a + (b - a) * r.range(0.32, 0.66);
				const y = ledge.lip(x);
				art += shape(
					[
						[x - 17, y + 5],
						[x + 12, y - 5],
						[x + 21, y + 13],
						[x + 13, y + ledge.drop * 0.8],
						[x - 12, y + ledge.drop * 0.86],
					],
					FACE[index],
				);
				art += shape(
					[
						[x - 17, y + 5],
						[x + 12, y - 5],
						[x + 21, y + 13],
						[x - 6, y + 17],
					],
					mix(FACE[index], '#ffdccb', 0.5),
				);
			}
			// Spray where it lands
			for (let x = a - spread - 4; x < b + spread + 8; x += r.range(13, 24)) {
				art += `<ellipse cx="${n(x)}" cy="${n(ledge.foot(x) + 8 + r.range(-4, 5))}" rx="${n(r.range(12, 24))}" ry="${n(r.range(5, 10))}" fill="${r.pick(['#ffffff', '#f3fafb', '#dcecf2'])}"/>`;
			}
		}
		return art;
	}

	function boulder(x, y, size) {
		const lump = [
			[-1, 0.1],
			[-0.72, -0.5],
			[-0.1, -0.72],
			[0.62, -0.56],
			[1, 0],
			[0.8, 0.42],
			[-0.7, 0.44],
		].map(([px, py]) => [
			x + px * size * r.range(0.88, 1.12),
			y + py * size * r.range(0.86, 1.1),
		]);
		const ridgeLine = [x + size * 0.1, y - size * 0.08];
		return (
			shape(lump, '#955463') +
			shape([lump[0], lump[1], lump[2], lump[3], lump[4], ridgeLine], '#cb8d8d')
		);
	}

	let art = top(0);
	// Upstream, the river comes round from behind the trees
	art += `<path fill="#a8cbdc" d="M1120-10C1150 30 900 40 900 ${n(ledges[0].lip(900) + 6)}H1180C1180 50 1400 30 1380-10Z"/><path d="M1180-4C1190 40 980 44 966 88M1280-4C1290 46 1090 50 1080 92M1330 2C1330 40 1150 56 1140 84" stroke="#dcecf2" stroke-width="4" stroke-dasharray="46 18" stroke-linecap="round" fill="none"/>`;
	ledges.forEach((_, i) => {
		if (i < ledges.length - 1) {
			art += top(i + 1);
			for (const [from, to] of streams[i + 1]) art += stream(i + 1, from, to);
		} else {
			// The pool below, which the footer sits on
			const shore = along(-30, W + 30, (x) => ledges[i].foot(x) - 14);
			art += shape([...shore, [W + 30, H], [-30, H]], '#264a68');
		}
		art += face(i) + drop(i);
	});
	for (const [x, y, s] of [
		[150, 512, 46],
		[226, 528, 28],
		[690, 506, 34],
		[742, 520, 22],
		[1196, 510, 30],
		[1610, 508, 44],
		[1684, 528, 26],
		[1820, 516, 36],
		[300, 402, 22],
		[1560, 274, 20],
		[470, 268, 24],
		[1700, 392, 26],
	])
		art += boulder(x, y, s);
	for (let i = 0; i < 46; i++) {
		art += `<path d="M${n(r.range(0, 1840))} ${n(r.range(522, 612))}h${n(r.range(30, 130))}" stroke="#5f8aa6" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
	}
	// Brush along the top of the rocks and down both banks
	for (let x = -10; x < W + 20; x += 30)
		if (x < 1090 || x > 1400) art += bush(r, x, 6 + r.range(-6, 10));
	for (const [x, y] of [
		[10, 74],
		[64, 60],
		[0, 168],
		[1850, 70],
		[1906, 84],
		[1912, 176],
		[1796, 52],
		[24, 282],
		[1900, 290],
	])
		art += bush(r, x, y, 1.25);
	save('falls', W, H, art);
}

console.log(`Drawing into ${OUT}`);
hills();
treeline();
pines();
grass();
farm();
city();
falls();
