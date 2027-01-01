/** Draws the default share image, public/og-image.png. Run `pnpm generate:og`. */
import { writeFileSync } from 'fs';
import { resolve } from 'path';
import { Resvg } from '@resvg/resvg-js';
import { profile } from '../src/lib/data';
import { generateSvg } from '../vite-plugin-og-image';

const svg = generateSvg({
	title: profile.tagline,
	description: `${profile.name}, senior software engineer from South Dakota`,
});
const png = new Resvg(svg, {
	font: { fontDirs: [resolve('fonts')], defaultFontFamily: 'Overpass' },
})
	.render()
	.asPng();

writeFileSync(resolve('public/og-image.png'), png);
console.log(`Generated public/og-image.png (${png.length} bytes)`);
