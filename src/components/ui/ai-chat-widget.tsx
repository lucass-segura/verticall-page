import * as React from 'react';
import {
	CheckCheck,
	Expand,
	Minus,
	Plus,
	SendHorizontal,
	X,
} from 'lucide-react';

type ChatMessage = {
	id: number;
	author: 'assistant' | 'user';
	text: string;
	time: string;
};

const avatarSrc =
	'https://agente.tojisoft.com/storage/bubbles/29/style/rtny41kBVGR3wRt6AnV4hGFpX9q1XOD6.gif';

const initialMessages: ChatMessage[] = [
	{
		id: 1,
		author: 'assistant',
		text: '¡Hola! Soy Verticall S.A. ¿En qué puedo ayudarte hoy?',
		time: '10:30',
	},
	{
		id: 2,
		author: 'user',
		text: 'hola',
		time: '10:31',
	},
	{
		id: 3,
		author: 'assistant',
		text: '¡Hola! ¿En qué puedo ayudarte hoy?',
		time: '10:31',
	},
];

export function AiChatWidget() {
	const [open, setOpen] = React.useState(false);
	const [expanded, setExpanded] = React.useState(false);
	const [messages, setMessages] = React.useState(initialMessages);
	const [draft, setDraft] = React.useState('');
	const messagesRef = React.useRef<HTMLDivElement>(null);
	const widgetRef = React.useRef<HTMLElement>(null);

	React.useEffect(() => {
		if (!open) return;
		messagesRef.current?.scrollTo({
			top: messagesRef.current.scrollHeight,
			behavior: 'smooth',
		});
	}, [messages, open]);

	React.useEffect(() => {
		if (!open) return;

		function handlePointerDown(event: PointerEvent) {
			const target = event.target;
			if (!(target instanceof Node)) return;
			if (widgetRef.current?.contains(target)) return;
			setOpen(false);
		}

		document.addEventListener('pointerdown', handlePointerDown);
		return () => document.removeEventListener('pointerdown', handlePointerDown);
	}, [open]);

	function sendMessage(event?: React.FormEvent<HTMLFormElement>) {
		event?.preventDefault();
		const text = draft.trim();
		if (!text) return;

		const now = new Intl.DateTimeFormat('es-AR', {
			hour: '2-digit',
			minute: '2-digit',
		}).format(new Date());

		setMessages((current) => [
			...current,
			{
				id: Date.now(),
				author: 'user',
				text,
				time: now,
			},
		]);
		setDraft('');
	}

	return (
		<>
			<button
				type="button"
				className={[
					'fixed bottom-4 right-4 z-[60] grid size-12 place-items-center rounded-full transition duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#435ED3]/25 sm:bottom-6 sm:right-6 sm:size-14',
					open ? 'pointer-events-none opacity-0' : 'opacity-100',
				].join(' ')}
				onClick={() => setOpen(true)}
				aria-label="Abrir chat de Verticall S.A."
			>
				<img
					src={avatarSrc}
					alt="Asistente virtual de Verticall S.A."
					className="size-full rounded-full object-contain shadow-[0_14px_32px_rgba(31,41,51,0.2),0_0_0_5px_rgba(244,81,30,0.08)]"
				/>
			</button>

			{open && (
				<section
					ref={widgetRef}
					className={[
						'fixed right-4 top-1/2 z-[70] flex h-[min(620px,calc(100dvh-2rem))] w-[min(calc(100vw-2rem),400px)] -translate-y-1/2 flex-col overflow-hidden rounded-[32px] border border-white/70 bg-white/88 font-sans shadow-[0_28px_80px_rgba(31,41,51,0.22)] backdrop-blur-2xl',
						'animate-[chat-widget-in_240ms_cubic-bezier(0.22,1,0.36,1)_both]',
						expanded ? 'sm:h-[min(760px,calc(100dvh-2rem))] sm:w-[min(calc(100vw-2rem),520px)]' : '',
						'max-sm:inset-x-3 max-sm:bottom-3 max-sm:top-auto max-sm:h-[min(560px,calc(100dvh-1.5rem))] max-sm:w-auto max-sm:translate-y-0 max-sm:rounded-3xl',
					].join(' ')}
					aria-label="Chat de Verticall S.A."
				>
					<header className="flex items-center justify-between border-b border-[#E7EAF0] bg-[#FBFCFD] px-4 py-3 sm:px-5 sm:py-4">
						<div className="flex min-w-0 items-center gap-3">
							<div className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white shadow-sm ring-1 ring-[#E7EAF0] sm:size-12">
								<img
									src={avatarSrc}
									alt="Asistente virtual de Verticall S.A."
									className="size-8 rounded-full object-contain sm:size-10"
								/>
							</div>
							<div className="min-w-0">
								<h2 className="truncate text-sm font-black text-[#1F2933] sm:text-base">
									Verticall S.A.
								</h2>
								<p className="mt-0.5 flex items-center gap-1.5 truncate text-xs font-semibold text-[#667085]">
									<span className="inline-flex items-center gap-1 text-[#16A34A]">
										<span className="size-1.5 rounded-full bg-[#16A34A]" />
										En línea
									</span>
									<span aria-hidden="true">•</span>
									<span>responde en minutos</span>
								</p>
							</div>
						</div>

						<div className="flex items-center gap-1">
							<button
								type="button"
								className="grid size-9 place-items-center rounded-full text-[#667085] transition hover:bg-[#F1F3F5] hover:text-[#1F2933] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#435ED3]/25"
								onClick={() => setExpanded((value) => !value)}
								aria-label="Expandir chat"
							>
								<Expand className="size-4" />
							</button>
							<button
								type="button"
								className="grid size-9 place-items-center rounded-full text-[#667085] transition hover:bg-[#F1F3F5] hover:text-[#1F2933] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#435ED3]/25"
								onClick={() => setOpen(false)}
								aria-label="Cerrar chat"
							>
								<X className="size-4" />
							</button>
						</div>
					</header>

					<div className="relative flex min-h-0 flex-1 flex-col bg-[#F7F8FA]">
						<div className="absolute right-4 top-4 z-10 flex rounded-full border border-[#E2E8F0] bg-white/88 p-1 shadow-sm backdrop-blur">
							<button
								type="button"
								className="grid size-7 place-items-center rounded-full text-[#667085] transition hover:bg-[#F1F3F5] hover:text-[#1F2933]"
								aria-label="Reducir vista"
							>
								<Minus className="size-3.5" />
							</button>
							<button
								type="button"
								className="grid size-7 place-items-center rounded-full text-[#667085] transition hover:bg-[#F1F3F5] hover:text-[#1F2933]"
								aria-label="Ampliar vista"
							>
								<Plus className="size-3.5" />
							</button>
						</div>

						<div
							ref={messagesRef}
							className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 pb-5 pt-14 sm:space-y-7 sm:px-5 sm:pb-6 sm:pt-16"
						>
							{messages.map((message, index) => (
								<MessageBubble
									key={message.id}
									message={message}
									index={index}
								/>
							))}
						</div>
					</div>

					<form
						className="flex items-center gap-2 border-t border-[#E7EAF0] bg-white px-3 py-3 sm:gap-3 sm:px-4 sm:py-4"
						onSubmit={sendMessage}
					>
						<button
							type="button"
							className="grid size-10 shrink-0 place-items-center rounded-2xl border border-dashed border-[#CBD5E1] bg-[#FAFBFC] text-[#435ED3] transition hover:border-[#435ED3] hover:bg-[#EEF2FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#435ED3]/15 sm:size-12"
							aria-label="Adjuntar archivo"
						>
							<Plus className="size-5" />
						</button>
						<input
							value={draft}
							onChange={(event) => setDraft(event.target.value)}
							placeholder="Escribí tu mensaje..."
							className="min-w-0 flex-1 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-sm font-semibold text-[#1F2933] outline-none transition placeholder:text-[#98A2B3] focus:border-[#435ED3] focus:bg-white focus:shadow-[0_0_0_4px_rgba(67,94,211,0.12)] sm:px-4 sm:py-3"
						/>
						<button
							type="submit"
							className="grid size-10 shrink-0 place-items-center rounded-full bg-[#435ED3] text-white shadow-lg shadow-[#435ED3]/25 transition hover:scale-105 hover:bg-[#344BC2] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#435ED3]/25 sm:size-12"
							aria-label="Enviar mensaje"
						>
							<SendHorizontal className="size-5" />
						</button>
					</form>
				</section>
			)}
		</>
	);
}

function MessageBubble({
	message,
	index,
}: {
	message: ChatMessage;
	index: number;
}) {
	const isUser = message.author === 'user';

	return (
		<div
			className={[
				'flex animate-[chat-message-in_300ms_cubic-bezier(0.22,1,0.36,1)_both]',
				isUser ? 'justify-end' : 'justify-start',
			].join(' ')}
			style={{ animationDelay: `${Math.min(index * 70, 240)}ms` }}
		>
			<div className={isUser ? 'max-w-[82%]' : 'max-w-[84%]'}>
				<div
					className={[
						'rounded-[20px] px-3.5 py-2.5 text-sm font-semibold leading-6 shadow-sm sm:rounded-[24px] sm:px-4 sm:py-3',
						isUser
							? 'rounded-br-lg bg-[#435ED3] text-white shadow-[#435ED3]/15'
							: 'rounded-bl-lg bg-[#F1F3F5] text-[#1F2933] shadow-black/[0.04]',
					].join(' ')}
				>
					{message.text}
				</div>
				<div
					className={[
						'mt-2 flex items-center gap-1 text-[11px] font-semibold text-[#98A2B3]',
						isUser ? 'justify-end' : 'justify-start',
					].join(' ')}
				>
					<span>{message.time}</span>
					{isUser && <CheckCheck className="size-3.5 text-[#435ED3]" />}
				</div>
			</div>
		</div>
	);
}
