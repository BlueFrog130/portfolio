import { Layout } from '@/lib/components/Layout';
import { ButtonLink } from '@/lib/components/ui';
import { Link } from '@/lib/router';
import { PageTop } from '@/lib/scene/PageTop';

export default function NotFound() {
	return (
		<Layout>
			<PageTop scene="prairie">
				<div className="min-h-[calc(100svh-33.5rem)] sm:min-h-[calc(100svh-31rem)]">
					<h1 className="max-w-[16ch] text-5xl leading-[1.05] font-bold tracking-[-0.02em] sm:text-7xl">
						The road ends here
					</h1>
					<p className="mt-5 max-w-[50ch] text-xl">
						There’s no page at this address. It may have moved, or the link may
						have a typo.
					</p>
					<div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
						<ButtonLink href="/">Go to the home page</ButtonLink>
						<Link to="/#projects" className="text-link inline-block py-2">
							Projects
						</Link>
						<Link to="/blog" className="text-link inline-block py-2">
							Blog
						</Link>
					</div>
				</div>
			</PageTop>
		</Layout>
	);
}
