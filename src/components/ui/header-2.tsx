'use client';
import React from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { useScroll } from '@/components/ui/use-scroll';
import { MessageCircle } from 'lucide-react';

export function Header() {
	const [open, setOpen] = React.useState(false);
	const scrolled = useScroll(10);

	const links = [
		{
			label: 'Productos',
			href: '#productos',
		},
		{
			label: 'Servicios',
			href: '#servicios',
		},
		{
			label: 'Clientes',
			href: '#clientes',
		},
		{
			label: 'Nosotros',
			href: '#nosotros',
		},
		{
			label: 'Contacto',
			href: '#contacto',
		},
	];

	React.useEffect(() => {
		if (open) {
			// Disable scroll
			document.body.style.overflow = 'hidden';
		} else {
			// Re-enable scroll
			document.body.style.overflow = '';
		}

		// Cleanup when component unmounts (important for Next.js)
		return () => {
			document.body.style.overflow = '';
		};
	}, [open]);

	return (
		<header
			className={cn(
				'fixed inset-x-0 top-0 z-50 w-full border-b border-white/45 bg-white/[0.82] shadow-lg shadow-black/[0.06] backdrop-blur-2xl transition-all duration-500 ease-out',
				{
					'border-border bg-background/94 shadow-xl shadow-black/[0.08]': scrolled && !open,
				},
			)}
		>
			<nav
				className={cn(
					'mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:h-[72px] md:px-8 md:transition-all md:duration-500 md:ease-out',
					{
						'md:h-16': scrolled,
					},
				)}
			>
				<a href="#inicio" aria-label="Verticall Customer Solutions">
					<WordmarkIcon className="min-w-[10.5rem] md:min-w-[14.5rem]" />
				</a>
				<div className="hidden items-center gap-1 md:flex">
					{links.map((link, i) => (
						<a
							key={i}
							className={cn(
								buttonVariants({ variant: 'ghost' }),
								'rounded-full px-3 text-[#1F2933] transition-colors hover:bg-[#F5F7FA] hover:text-[#F4511E]',
							)}
							href={link.href}
						>
							{link.label}
						</a>
					))}
					<Button variant="outline" asChild>
						<a href="#contacto">Ver demo</a>
					</Button>
					<Button asChild>
						<a href="https://wa.me/5493516145386" target="_blank" rel="noreferrer">
							<MessageCircle className="mr-2 size-4" />
							WhatsApp
						</a>
					</Button>
				</div>
				<Button
					size="icon"
					variant="outline"
					onClick={() => setOpen(!open)}
					className="md:hidden"
					aria-label={open ? 'Cerrar menu principal' : 'Abrir menu principal'}
					aria-expanded={open}
				>
					<MenuToggleIcon open={open} className="size-5" duration={650} />
				</Button>
			</nav>

			<div
				className={cn(
					'fixed inset-x-0 top-16 z-50 h-[calc(100dvh-4rem)] flex-col overflow-hidden border-y bg-background md:hidden',
					open ? 'block' : 'hidden',
				)}
			>
				<div
					data-slot={open ? 'open' : 'closed'}
					className={cn(
						'data-[slot=open]:animate-in data-[slot=open]:zoom-in-95 data-[slot=closed]:animate-out data-[slot=closed]:zoom-out-95 ease-out',
						'flex h-full w-full flex-col justify-between gap-y-2 p-4',
					)}
				>
					<div className="grid gap-y-2">
						{links.map((link) => (
							<a
								key={link.label}
								className={buttonVariants({
									variant: 'ghost',
									className: 'justify-start',
								})}
								href={link.href}
							>
								{link.label}
							</a>
						))}
					</div>
					<div className="flex flex-col gap-2">
						<Button variant="outline" className="w-full" asChild>
							<a href="#contacto">Ver demo</a>
						</Button>
						<Button className="w-full" asChild>
							<a href="https://wa.me/5493516145386" target="_blank" rel="noreferrer">
								<MessageCircle className="mr-2 size-4" />
								WhatsApp
							</a>
						</Button>
					</div>
				</div>
			</div>
		</header>
	);
}

export const WordmarkIcon = ({ className, ...props }: React.ComponentProps<"div">) => (
	<div className={cn('flex items-center gap-3', className)} {...props}>
		<div className="leading-none drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]">
			<div className="text-[1.2rem] font-black tracking-[0.12em] text-[#1E2834] md:text-[1.7rem]">
				<span className="text-[#F4511E]">V</span>ERTICALL
			</div>
			<div className="mt-1 ml-1 text-[0.46rem] font-extrabold uppercase tracking-[0.16em] text-[#717E8C] md:text-[0.66rem]">
				Customer Solutions
			</div>
		</div>
		<svg className="h-9 w-7 shrink-0 drop-shadow-sm md:h-12 md:w-10" viewBox="0 0 38 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
			<polygon points="0,0 10,0 38,24 10,48 0,48 28,24" fill="#1E2834" />
			<polygon points="0,0 10,0 38,24 28,24" fill="#717E8C" />
			<polygon points="28,24 38,24 10,48 0,48" fill="#3E4C5A" />
		</svg>
	</div>
);
