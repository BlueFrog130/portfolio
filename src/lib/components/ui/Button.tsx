import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

const tones = {
	pine: 'bg-ink text-cream hover:bg-pine',
	lamp: 'bg-lamp text-night hover:bg-cream',
};

const base =
	'inline-flex items-center justify-center gap-2 rounded-[5px] px-7 pt-[0.95rem] pb-[0.7rem] text-lg leading-tight font-bold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60';

interface Tone {
	tone?: keyof typeof tones;
}

export function ButtonLink({
	tone = 'pine',
	className,
	...props
}: Tone & AnchorHTMLAttributes<HTMLAnchorElement>) {
	return <a className={clsx(base, tones[tone], className)} {...props} />;
}

export function Button({
	tone = 'pine',
	className,
	type = 'button',
	...props
}: Tone & ButtonHTMLAttributes<HTMLButtonElement>) {
	return (
		<button
			type={type}
			className={clsx(base, tones[tone], className)}
			{...props}
		/>
	);
}
