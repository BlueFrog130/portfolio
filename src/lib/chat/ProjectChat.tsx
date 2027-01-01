import { useEffect, useRef, useState, type FormEvent } from 'react';
import { RotateCcw, Send } from 'lucide-react';
import Markdown from 'react-markdown';
import clsx from 'clsx';
import type { Project } from '@/content/projects';
import { Button } from '@/lib/components/ui';
import { links } from '@/lib/data';
import { useProjectChat } from '.';
import { useChatAnalytics } from './analytics';

/** Ask the AI about one project. It answers from that project's write-up. */
export function ProjectChat({
	project,
	onMessageCountChange,
	className,
}: {
	project: Project;
	onMessageCountChange?: (count: number) => void;
	className?: string;
}) {
	const {
		trackMessageSent,
		trackStarterQuestionClicked,
		trackChatCleared,
		trackStreamCompleted,
		trackStreamErrored,
	} = useChatAnalytics({ projectSlug: project.slug });
	const { messages, sendMessage, retry, isLoading, error, clearMessages } =
		useProjectChat({
			slug: project.slug,
			onStreamCompleted: trackStreamCompleted,
			onStreamErrored: trackStreamErrored,
			onClear: trackChatCleared,
		});
	const [input, setInput] = useState('');
	const log = useRef<HTMLDivElement>(null);
	const field = useRef<HTMLInputElement>(null);

	// Follow the reply as it arrives, without moving the page itself
	useEffect(() => {
		log.current?.scrollTo({ top: log.current.scrollHeight });
		onMessageCountChange?.(messages.length);
	}, [messages, onMessageCountChange]);

	const ask = (question: string, starter: number | null) => {
		if (!question.trim() || isLoading) return;
		if (starter !== null) trackStarterQuestionClicked(starter, question);
		trackMessageSent(
			question.trim().length,
			starter !== null,
			messages.filter((m) => m.role === 'user').length,
		);
		sendMessage(question);
		setInput('');
		field.current?.focus({ preventScroll: true });
	};
	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
		ask(input, null);
	};

	const starterQuestions = [
		'What was the hardest part?',
		'How does it work?',
		'What would you do differently?',
	];
	const last = messages[messages.length - 1];
	const thinking = isLoading && (last?.role === 'user' || last?.content === '');

	return (
		<div className={clsx('flex min-h-0 flex-col', className)}>
			<div
				ref={log}
				role="log"
				aria-label={`Chat about ${project.title}`}
				tabIndex={0}
				className="min-h-40 flex-1 space-y-3 overflow-y-auto overscroll-contain"
			>
				{messages.length === 0 && (
					<ul className="space-y-2">
						{starterQuestions.map((question, index) => (
							<li key={question}>
								<button
									type="button"
									onClick={() => ask(question, index)}
									className="w-full rounded-[5px] border-2 border-[#9dbcb3] px-4 pt-2.5 pb-1.5 text-left font-semibold transition-colors hover:border-ink hover:bg-fog"
								>
									{question}
								</button>
							</li>
						))}
					</ul>
				)}
				{messages.map((message, index) =>
					message.content === '' ? null : (
						<div
							key={index}
							className={clsx(
								'w-fit max-w-[88%] rounded-[5px] px-4 pt-2.5 pb-2',
								message.role === 'user'
									? 'ml-auto bg-ink text-cream'
									: 'bg-fog [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5',
							)}
						>
							<span className="sr-only">
								{message.role === 'user' ? 'You asked: ' : 'The AI answered: '}
							</span>
							{message.role === 'assistant' ? (
								<Markdown>{message.content}</Markdown>
							) : (
								message.content
							)}
						</div>
					),
				)}
				{thinking && (
					<p className="w-fit rounded-[5px] bg-fog px-4 pt-2.5 pb-2 text-moss">
						Thinking…
					</p>
				)}
			</div>

			{error && (
				<p role="alert" className="mt-3 font-semibold text-barn">
					{error}{' '}
					<button type="button" onClick={retry} className="text-link">
						Try again
					</button>{' '}
					or{' '}
					<a href={links.email} className="text-link">
						email me
					</a>
					.
				</p>
			)}

			<form onSubmit={handleSubmit} className="mt-4 flex gap-2">
				<input
					ref={field}
					type="text"
					value={input}
					onChange={(e) => setInput(e.target.value)}
					aria-label={`Ask about ${project.title}`}
					placeholder="Ask a question"
					className="min-w-0 flex-1 rounded-[5px] border-2 border-moss bg-white px-4 pt-2.5 pb-1.5 caret-barn placeholder:text-moss"
				/>
				<Button
					type="submit"
					className="px-4.5"
					disabled={isLoading || !input.trim()}
					aria-label="Send question"
				>
					<Send className="-mt-1 size-5" aria-hidden="true" />
				</Button>
			</form>
			<div className="mt-3 flex items-start justify-between gap-4 text-base text-moss">
				<p>An AI answers from my project notes. Questions are logged.</p>
				{messages.length > 0 && (
					<button
						type="button"
						onClick={clearMessages}
						className="text-link inline-flex shrink-0 items-center gap-1.5 text-ink"
					>
						<RotateCcw className="size-4" aria-hidden="true" />
						Clear
					</button>
				)}
			</div>
		</div>
	);
}
