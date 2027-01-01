import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout({ children }: { children: ReactNode }) {
	return (
		<div className="relative flex min-h-screen flex-col">
			<a
				href="#main-content"
				className="sign-text fixed top-3 left-3 z-50 -translate-y-24 rounded-[5px] bg-ink px-5 font-semibold text-cream focus:translate-y-0"
			>
				Skip to main content
			</a>
			<Header />
			<main id="main-content" tabIndex={-1} className="flex-1">
				{children}
			</main>
			<Footer />
		</div>
	);
}
