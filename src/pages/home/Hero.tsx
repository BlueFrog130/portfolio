import { ButtonLink } from '@/lib/components/ui';
import { links, profile } from '@/lib/data';
import { Land, morningSky } from '@/lib/scene/Land';

export function Hero() {
	return (
		<section
			data-header="sky"
			className="relative flex min-h-svh flex-col justify-between overflow-hidden"
		>
			<Land layers={morningSky} />
			<div className="page-width relative z-10 pt-28 sm:pt-32">
				<h1 className="max-w-[17ch] text-[clamp(2.6rem,10.5vw,3.75rem)] leading-[1.04] font-bold tracking-[-0.025em] md:max-w-none md:text-[clamp(3.25rem,5.7vw,6rem)]">
					{'Front\u00a0end, back\u00a0end, '}
					<span className="block">and the people in between.</span>
				</h1>
				<p className="mt-5 max-w-[56ch] text-lg text-pretty sm:text-xl">
					{profile.summary}
				</p>
				<div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
					<ButtonLink href={links.email}>Email Adam</ButtonLink>
					<a href={links.resume} className="text-link inline-block py-2">
						Résumé (PDF)
					</a>
				</div>
			</div>
			<img
				src="/scene/hills.svg"
				alt=""
				width={1920}
				height={640}
				fetchPriority="high"
				className="relative mt-2 h-[max(33.4vw,46svh)] w-full object-cover object-[82%_100%] sm:-mt-6"
			/>
		</section>
	);
}
