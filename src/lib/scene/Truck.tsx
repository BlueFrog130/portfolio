import { useEffect, useRef } from 'react';
import { roadAt, roads } from './roads';

/**
 * A pickup that drives the road as you scroll. CSS keeps it at the same height
 * on screen (and parks it at either end). This only steers.
 *
 * Put it inside an element whose sections carry `data-road`.
 */
export function Truck() {
	const truck = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const element = truck.current;
		const journey = element?.parentElement?.parentElement;
		if (!element || !journey) return;

		const wideScreen = window.matchMedia('(min-width: 64rem)');
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		let legs: {
			top: number;
			height: number;
			name: keyof typeof roads;
		}[] = [];
		let frame = 0;

		const steer = () => {
			frame = 0;
			if (reduced.matches) {
				element.style.opacity = '0';
				return;
			}
			const y =
				element.getBoundingClientRect().top -
				journey.getBoundingClientRect().top;
			const across = (at: number) => {
				const leg =
					legs.find((l) => at < l.top + l.height) ?? legs[legs.length - 1];
				const road = roads[leg.name][wideScreen.matches ? 'wide' : 'narrow'];
				const local = ((at - leg.top) / leg.height) * 100;
				return (
					(roadAt(road, Math.min(100, Math.max(0, local))) / 100) *
					journey.clientWidth
				);
			};
			if (legs.length === 0) return;
			const x = across(y);
			// Look a little way ahead and behind so the turns are smooth
			const turn = Math.atan2(across(y - 14) - across(y + 14), 28);
			const leg = legs.find((l) => y < l.top + l.height);
			// It drives out from behind the trees, rather than waiting among them
			element.style.opacity = y > 60 ? '1' : '0';
			element.style.transform = `translateX(${x}px) rotate(${turn}rad)`;
			element.dataset.lights =
				!leg || ['dusk', 'arrival', 'city'].includes(leg.name) ? 'on' : 'off';
		};
		const queue = () => {
			frame ||= requestAnimationFrame(steer);
		};
		const measure = () => {
			const origin = journey.getBoundingClientRect().top;
			legs = [...journey.querySelectorAll<HTMLElement>('[data-road]')].map(
				(section) => {
					const box = section.getBoundingClientRect();
					return {
						top: box.top - origin,
						height: box.height,
						name: section.dataset.road as keyof typeof roads,
					};
				},
			);
			queue();
		};

		const resize = new ResizeObserver(measure);
		resize.observe(journey);
		window.addEventListener('scroll', queue, { passive: true });
		reduced.addEventListener('change', queue);
		return () => {
			cancelAnimationFrame(frame);
			resize.disconnect();
			window.removeEventListener('scroll', queue);
			reduced.removeEventListener('change', queue);
		};
	}, []);

	return (
		<div
			className="pointer-events-none absolute inset-x-0 top-0 bottom-[calc(var(--road)*1.3)] z-10"
			aria-hidden="true"
		>
			<div ref={truck} className="group sticky top-[58svh] h-0 w-0 opacity-0">
				{/* Sized to the road, and kept in the right-hand lane */}
				<svg
					viewBox="-64 -40 128 190"
					className="absolute top-0 left-0 w-[calc(var(--road)*1.29)] max-w-none"
					style={{ translate: '-50% -21.05%' }}
				>
					<g transform="translate(-24.5 0)">
						<g className="opacity-0 transition-opacity duration-500 group-data-[lights=on]:opacity-100">
							<path
								d="M-15 30L-38 138Q-14 150-3 138L-4 30Z"
								fill="#ffe9a8"
								opacity=".3"
							/>
							<path
								d="M15 30L38 138Q14 150 3 138L4 30Z"
								fill="#ffe9a8"
								opacity=".3"
							/>
						</g>
						<g fill="#1d2430">
							<rect x="-21" y="-25" width="6" height="14" rx="2" />
							<rect x="15" y="-25" width="6" height="14" rx="2" />
							<rect x="-21" y="12" width="6" height="14" rx="2" />
							<rect x="15" y="12" width="6" height="14" rx="2" />
						</g>
						<rect
							x="-18"
							y="-36"
							width="36"
							height="72"
							rx="7"
							fill="#a63d33"
						/>
						<rect
							x="-13.5"
							y="-32"
							width="27"
							height="31"
							rx="2"
							fill="#6f2724"
						/>
						<path
							d="M-7-31V-3M0-31V-3M7-31V-3"
							stroke="#8d332c"
							strokeWidth="2"
						/>
						<path d="M-14 2H14V5L12 9H-12L-14 5Z" fill="#26333f" />
						<rect x="-13" y="8" width="26" height="9" rx="2" fill="#c65347" />
						<path d="M-13 16H13L15 23H-15Z" fill="#26333f" />
						<path d="M-15 24H15" stroke="#84302a" strokeWidth="1.5" />
						<path
							d="M-15 34h8M7 34h8"
							stroke="#fff3c9"
							strokeWidth="3.5"
							strokeLinecap="round"
						/>
						<path d="M-15-35h7M8-35h7" stroke="#ffb09a" strokeWidth="2.5" />
					</g>
				</svg>
			</div>
		</div>
	);
}
