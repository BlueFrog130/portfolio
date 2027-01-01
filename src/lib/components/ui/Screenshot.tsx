import { ViewTransition } from 'react';
import type { Project } from '@/content/projects';

/** A project's screenshot. It moves between the billboard and the write-up. */
export function Screenshot({
	project,
	sizes,
	eager,
}: {
	project: Project;
	sizes: string;
	eager?: boolean;
}) {
	return (
		<ViewTransition name={`shot-${project.slug}`}>
			<img
				src={`/shots/${project.slug}-1280.webp`}
				srcSet={`/shots/${project.slug}-640.webp 640w, /shots/${project.slug}-1280.webp 1280w`}
				sizes={sizes}
				width={1280}
				height={800}
				alt={project.screenshotAlt}
				loading={eager ? 'eager' : 'lazy'}
				decoding="async"
				className="block aspect-[16/10] w-full bg-fog object-cover object-top"
			/>
		</ViewTransition>
	);
}
