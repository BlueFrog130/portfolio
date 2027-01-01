import { Plugin } from 'vite';
import { Resvg } from '@resvg/resvg-js';
import { createHash } from 'crypto';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const VIRTUAL_PREFIX = 'virtual:og-image';

// Font file paths
const FONTS_DIR = resolve(process.cwd(), 'fonts');

interface OgImageParams {
	title: string;
	description?: string;
	tags?: string[];
	/** Left out for the site's own image */
	type?: 'blog' | 'project';
	seriesPart?: number;
	seriesTotalParts?: number;
}

function escapeXml(text: string): string {
	return text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

function wrapText(text: string, maxChars: number): string[] {
	const words = text.split(' ');
	const lines: string[] = [];
	let currentLine = '';

	for (const word of words) {
		if ((currentLine + ' ' + word).trim().length <= maxChars) {
			currentLine = (currentLine + ' ' + word).trim();
		} else {
			if (currentLine) lines.push(currentLine);
			currentLine = word;
		}
	}
	if (currentLine) lines.push(currentLine);

	return lines.slice(0, 3);
}

/** A title in the sky over the Black Hills, like the top of the landing page */
export function generateSvg(params: OgImageParams): string {
	const { title, description, type, seriesPart, seriesTotalParts } = params;
	const titleLines = wrapText(title, 26);
	const descriptionLines = description
		? wrapText(description, 62).slice(0, titleLines.length > 2 ? 1 : 2)
		: [];
	const size = titleLines.length > 2 ? 62 : 74;
	const ink = '#12332c';

	// The drawing on its own, without the outer tag it has as a file
	const hills = readFileSync(resolve(process.cwd(), 'public/scene/hills.svg'))
		.toString()
		.replace(/^<svg[^>]*>|<\/svg>\s*$/g, '');

	const lines = [
		...titleLines.map(
			(line, i) =>
				`<text x="72" y="${118 + i * size * 1.08}" font-size="${size}" font-weight="700" letter-spacing="-1.5">${escapeXml(line)}</text>`,
		),
		...descriptionLines.map(
			(line, i) =>
				`<text x="72" y="${118 + (titleLines.length - 1) * size * 1.08 + 58 + i * 38}" font-size="28">${escapeXml(line)}</text>`,
		),
	].join('');
	const where =
		type === undefined
			? 'adamgrady.dev'
			: seriesPart && seriesTotalParts
				? `Adam Grady, part ${seriesPart} of ${seriesTotalParts}`
				: 'Adam Grady, adamgrady.dev';

	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" font-family="Overpass">
  <rect width="1200" height="630" fill="#bcd6dc"/>
  <path d="M0 110Q300 90 620 112T1200 104V630H0Z" fill="#ccddda"/>
  <path d="M0 210Q260 230 560 206T1200 214V630H0Z" fill="#dde2d3"/>
  <path d="M0 310Q320 290 640 312T1200 304V630H0Z" fill="#f4e0bd"/>
  <g transform="translate(-120 268) scale(.72)">${hills}</g>
  <g fill="${ink}">${lines}</g>
  <text x="72" y="590" font-size="26" font-weight="600" fill="#fff8e6">${where}</text>
</svg>`;
}

function parseParams(query: string): OgImageParams {
	const params = new URLSearchParams(query);
	const seriesPart = params.get('seriesPart');
	const seriesTotalParts = params.get('seriesTotalParts');

	return {
		title: params.get('title') || 'Untitled',
		description: params.get('description') || undefined,
		tags: params.get('tags')?.split(',').filter(Boolean) || undefined,
		type: (params.get('type') as 'blog' | 'project') || 'blog',
		seriesPart: seriesPart ? parseInt(seriesPart, 10) : undefined,
		seriesTotalParts: seriesTotalParts
			? parseInt(seriesTotalParts, 10)
			: undefined,
	};
}

function generateHash(params: OgImageParams): string {
	// Bump the version after changing the drawing, so caches pick it up
	const content = `v2${JSON.stringify(params)}`;
	return createHash('md5').update(content).digest('hex').slice(0, 8);
}

export function ogImagePlugin(): Plugin {
	let isDev = false;

	return {
		name: 'og-image',
		enforce: 'pre',

		configResolved(config) {
			isDev = config.command === 'serve';
		},

		resolveId(id) {
			if (id.startsWith(VIRTUAL_PREFIX)) {
				return '\0' + id;
			}
		},

		async load(id) {
			if (!id.startsWith('\0' + VIRTUAL_PREFIX)) {
				return;
			}

			const query = id.slice(('\0' + VIRTUAL_PREFIX).length);
			const params = parseParams(query);
			const hash = generateHash(params);
			const fileName = `og-${hash}.png`;

			// Generate the SVG
			const svg = generateSvg(params);

			// Convert to PNG using resvg-js with custom fonts
			// Falls back to system fonts if custom fonts aren't available
			const resvg = new Resvg(svg, {
				font: {
					fontDirs: [FONTS_DIR],
					loadSystemFonts: true,
					defaultFontFamily: 'Overpass',
				},
			});

			const pngData = resvg.render();
			const pngBuffer = pngData.asPng();

			if (isDev) {
				// In dev mode, return a data URL
				const base64 = Buffer.from(pngBuffer).toString('base64');
				return `export default "data:image/png;base64,${base64}"`;
			}

			// Emit the file as an asset with explicit filename
			// Using assets/ prefix to match Vite's default asset output
			const assetPath = `assets/${fileName}`;
			this.emitFile({
				type: 'asset',
				fileName: assetPath,
				source: pngBuffer,
			});

			// Return a relative URL path for web usage
			return `export default "/${assetPath}"`;
		},
	};
}
