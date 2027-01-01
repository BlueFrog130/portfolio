import { useState, useCallback, useEffect, useRef } from 'react';
import { useAnalytics } from '@/lib/analytics';

export interface ChatMessage {
	role: 'user' | 'assistant';
	content: string;
}

interface UseProjectChatOptions {
	slug: string;
	onStreamCompleted?: (
		responseLength: number,
		streamDurationMs: number,
	) => void;
	onStreamErrored?: (
		errorMessage: string,
		partialResponseLength?: number,
	) => void;
	onClear?: (messageCount: number) => void;
}

interface UseProjectChatReturn {
	messages: ChatMessage[];
	sendMessage: (content: string) => Promise<void>;
	/** Ask the last question again after it failed */
	retry: () => Promise<void>;
	isLoading: boolean;
	error: string | null;
	clearMessages: () => void;
}

const TOO_MANY = 'Too many questions';

const STORAGE_KEY_PREFIX = 'chat_messages_';

function getStorageKey(slug: string): string {
	return `${STORAGE_KEY_PREFIX}${slug}`;
}

function loadMessages(slug: string): ChatMessage[] {
	try {
		const stored = sessionStorage.getItem(getStorageKey(slug));
		if (stored) {
			return JSON.parse(stored);
		}
	} catch {
		// Invalid JSON, reset
	}
	return [];
}

function saveMessages(slug: string, messages: ChatMessage[]): void {
	sessionStorage.setItem(getStorageKey(slug), JSON.stringify(messages));
}

export function useProjectChat({
	slug,
	onStreamCompleted,
	onStreamErrored,
	onClear,
}: UseProjectChatOptions): UseProjectChatReturn {
	const [messages, setMessages] = useState<ChatMessage[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const abortControllerRef = useRef<AbortController | null>(null);
	const { sessionId } = useAnalytics();

	// Read the saved chat after hydration, since the pre-rendered page can't
	useEffect(() => {
		setMessages(loadMessages(slug));
	}, [slug]);

	// Clearing the chat removes the saved copy itself, so skip empty chats here
	useEffect(() => {
		if (messages.length > 0) saveMessages(slug, messages);
	}, [slug, messages]);

	const ask = useCallback(
		async (newMessages: ChatMessage[]) => {
			setError(null);
			setIsLoading(true);
			setMessages(newMessages);

			// Cancel any existing request
			abortControllerRef.current?.abort();
			abortControllerRef.current = new AbortController();

			const streamStartTime = Date.now();
			let assistantContent = '';

			try {
				const response = await fetch(`/api/chat/projects/${slug}`, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({
						sessionId,
						messages: newMessages,
					}),
					signal: abortControllerRef.current.signal,
				});

				if (response.status === 429) {
					throw new Error(TOO_MANY);
				}

				if (!response.ok) {
					throw new Error(`Request failed: ${response.status}`);
				}

				if (!response.body) {
					throw new Error('No response body');
				}

				// Process SSE stream
				const reader = response.body.getReader();
				const decoder = new TextDecoder();
				let buffer = '';

				// Add placeholder assistant message
				setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

				while (true) {
					const { done, value } = await reader.read();
					if (done) break;

					buffer += decoder.decode(value, { stream: true });
					const lines = buffer.split('\n');

					// Keep the last (potentially incomplete) line in the buffer
					buffer = lines.pop() || '';

					for (const line of lines) {
						if (line.startsWith('data: ')) {
							const data = line.slice(6);
							if (data === '[DONE]') continue;

							try {
								const parsed = JSON.parse(data);
								if (parsed.response) {
									assistantContent += parsed.response;
									// Update the assistant message in place
									setMessages((prev) => {
										const updated = [...prev];
										const lastIdx = updated.length - 1;
										if (updated[lastIdx]?.role === 'assistant') {
											updated[lastIdx] = {
												role: 'assistant',
												content: assistantContent,
											};
										}
										return updated;
									});
								}
							} catch {
								// Skip non-JSON lines
							}
						}
					}
				}

				if (!assistantContent.trim()) {
					throw new Error('Empty reply');
				}

				// Track successful stream completion
				const streamDurationMs = Date.now() - streamStartTime;
				onStreamCompleted?.(assistantContent.length, streamDurationMs);
			} catch (err) {
				if (err instanceof Error && err.name === 'AbortError') {
					// Request was cancelled, don't show error
					return;
				}

				const errorMessage =
					err instanceof Error ? err.message : 'An error occurred';
				setError(
					errorMessage === TOO_MANY
						? 'That’s a lot of questions at once. Give it a minute.'
						: 'That didn’t go through.',
				);

				// Track stream error
				onStreamErrored?.(errorMessage, assistantContent.length || undefined);

				// Remove the failed assistant message placeholder
				setMessages((prev) => {
					const lastMsg = prev[prev.length - 1];
					if (lastMsg?.role === 'assistant' && lastMsg.content === '') {
						return prev.slice(0, -1);
					}
					return prev;
				});
			} finally {
				setIsLoading(false);
			}
		},
		[slug, sessionId, onStreamCompleted, onStreamErrored],
	);

	const sendMessage = useCallback(
		async (content: string) => {
			if (!content.trim() || isLoading) return;
			await ask([...messages, { role: 'user', content: content.trim() }]);
		},
		[ask, messages, isLoading],
	);

	const retry = useCallback(async () => {
		const last = messages.findLastIndex((m) => m.role === 'user');
		if (isLoading || last === -1) return;
		await ask(messages.slice(0, last + 1));
	}, [ask, messages, isLoading]);

	const clearMessages = useCallback(() => {
		const count = messages.length;
		setMessages([]);
		setError(null);
		sessionStorage.removeItem(getStorageKey(slug));
		onClear?.(count);
	}, [slug, messages.length, onClear]);

	// Cleanup on unmount
	useEffect(() => {
		return () => {
			abortControllerRef.current?.abort();
		};
	}, []);

	return {
		messages,
		sendMessage,
		retry,
		isLoading,
		error,
		clearMessages,
	};
}
