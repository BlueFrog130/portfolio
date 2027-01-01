import { useCallback, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { Project } from '@/content/projects';
import { Link } from '@/lib/router';
import { ProjectChat } from './ProjectChat';
import { useChatAnalytics } from './analytics';

/** The project chat in a window of its own, for the landing page billboards */
export function ChatDialog({
	project,
	onClose,
}: {
	project: Project;
	onClose: () => void;
}) {
	const dialog = useRef<HTMLDialogElement>(null);
	const messageCount = useRef(0);
	const { trackChatOpened, trackChatClosed } = useChatAnalytics({
		projectSlug: project.slug,
	});

	useEffect(() => {
		const element = dialog.current;
		element?.showModal();
		trackChatOpened();
		document.documentElement.style.overflow = 'hidden';
		return () => {
			document.documentElement.style.overflow = '';
			element?.close();
		};
	}, [trackChatOpened]);

	const handleCount = useCallback((count: number) => {
		messageCount.current = count;
	}, []);

	return (
		<dialog
			ref={dialog}
			aria-labelledby="chat-heading"
			onClose={() => {
				trackChatClosed(messageCount.current);
				onClose();
			}}
			onClick={(e) => {
				if (e.target === dialog.current) dialog.current?.close();
			}}
			className="m-auto h-[min(40rem,calc(100dvh-2rem))] w-[min(36rem,calc(100vw-2rem))] max-w-none rounded-[6px] border-[10px] border-post bg-sign text-ink open:flex"
		>
			<div className="flex min-h-0 flex-1 flex-col p-5 sm:p-6">
				<div className="mb-5 flex items-start justify-between gap-4">
					<div>
						<h2 id="chat-heading" className="text-2xl leading-tight font-bold">
							Ask about {project.title}
						</h2>
						<Link
							to={`/project/${project.slug}`}
							className="text-link text-base"
						>
							Read the write-up instead
						</Link>
					</div>
					<button
						type="button"
						onClick={() => dialog.current?.close()}
						aria-label="Close chat"
						className="-mt-2 -mr-2 flex size-11 shrink-0 items-center justify-center"
					>
						<X className="size-6" aria-hidden="true" />
					</button>
				</div>
				<ProjectChat
					project={project}
					onMessageCountChange={handleCount}
					className="flex-1"
				/>
			</div>
		</dialog>
	);
}
