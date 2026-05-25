'use client';

import { ArrowRight } from 'lucide-react';

const stats = [
	{ value: '15+', label: 'Años en el mercado' },
	{ value: '18+', label: 'Clientes activos' },
	{ value: '6', label: 'Soluciones' },
	{ value: '100%', label: 'Local' },
];

export default function EtherealBeamsHero() {
	return (
		<section className="relative min-h-screen overflow-hidden bg-[#07111F] text-white" data-hero-entrance>
			<div className="absolute inset-0" data-hero-media>
				<img
					src="/assets/images/verticall-hero.jpg"
					alt="Equipo de atención y tecnología de Verticall trabajando con dashboards empresariales"
					className="h-full w-full object-cover object-center"
				/>
				<div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,17,31,0.96)_0%,rgba(7,17,31,0.82)_42%,rgba(7,17,31,0.22)_100%)]" />
				<div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,17,31,0.56)_0%,rgba(7,17,31,0.08)_40%,rgba(7,17,31,0.86)_100%)]" />
				<div className="absolute left-0 top-0 h-full w-2/3 bg-[radial-gradient(circle_at_20%_20%,rgba(244,81,30,0.24),transparent_30%),radial-gradient(circle_at_10%_80%,rgba(67,94,211,0.28),transparent_34%)]" />
			</div>

			<div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-4 pb-10 pt-24 md:px-8 md:pb-16 md:pt-28">
				<div className="max-w-3xl">
					<p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-[#F4511E] sm:text-sm sm:tracking-[0.24em]" data-hero-item style={{ '--hero-delay': '120ms' } as React.CSSProperties}>
						Software empresarial · Córdoba, Argentina
					</p>
					<h1 className="max-w-4xl text-[2.25rem] font-black uppercase leading-[0.98] tracking-normal text-white sm:text-6xl lg:text-7xl" data-hero-item style={{ '--hero-delay': '220ms' } as React.CSSProperties}>
						LLEVÁ TU EMPRESA AL <span className="text-[#F4511E]">PRÓXIMO NIVEL</span>
					</h1>
					<p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:mt-7 sm:text-xl sm:leading-8" data-hero-item style={{ '--hero-delay': '340ms' } as React.CSSProperties}>
						Somos Verticall. Desarrollamos software propio y brindamos servicios tecnológicos para que tu empresa gestione mejor sus clientes, procesos y comunicaciones. Soporte real, sin tecnicismos, sin vueltas.
					</p>

					<div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row" data-hero-item style={{ '--hero-delay': '460ms' } as React.CSSProperties}>
						<a
							href="#contacto"
							className="group inline-flex items-center justify-center rounded-md bg-[#F4511E] px-5 py-3 text-sm font-black text-white shadow-2xl shadow-[#F4511E]/20 transition hover:-translate-y-0.5 hover:bg-[#FF6A2A] sm:px-6 sm:text-base"
						>
							Quiero una demo
							<ArrowRight className="ml-2 size-5 transition group-hover:translate-x-1" />
						</a>
						<a
							href="#productos"
							className="inline-flex items-center justify-center rounded-md border border-white/18 bg-white/8 px-5 py-3 text-sm font-black text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/14 sm:px-6 sm:text-base"
						>
							Ver soluciones
						</a>
					</div>

					<div className="mt-8 grid max-w-3xl grid-cols-2 gap-3 border-t border-white/14 pt-5 sm:mt-12 sm:grid-cols-4 sm:gap-4 sm:pt-7" data-hero-item style={{ '--hero-delay': '580ms' } as React.CSSProperties}>
						{stats.map((stat, index) => (
							<div key={stat.label} data-hero-stat style={{ '--hero-delay': `${660 + index * 80}ms` } as React.CSSProperties}>
								<div className="text-2xl font-black text-white sm:text-3xl">{stat.value}</div>
								<div className="mt-1 text-[0.64rem] font-semibold uppercase tracking-[0.1em] text-white/48 sm:text-xs sm:tracking-[0.12em]">{stat.label}</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
