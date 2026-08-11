import Image from "next/image";

const skillGroups = [
	{
		label: "Core",
		items: [
			"TypeScript",
			"JavaScript",
			"React",
			"Next.js — App & Pages Router",
			"Tailwind CSS",
			"Shadcn/ui",
		],
	},
	{
		label: "Architecture & data",
		items: [
			"SSR / SSG / ISR",
			"React Server Components",
			"Zustand · Redux · Context",
			"WebSocket",
			"Server-Sent Events",
			"i18n / RTL",
		],
	},
	{
		label: "Quality & infra",
		items: [
			"Playwright E2E",
			"Cypress E2E",
			"Docker",
			"GitLab CI/CD",
			"GitHub Actions",
			"Nginx",
			"Go",
			"PostgreSQL",
			"Redis",
		],
	},
];

const projects = [
	{
		index: "01",
		name: "Mahoura",
		href: "https://mahourabeauty.ir",
		hrefLabel: "mahourabeauty.ir",
		stack: "Next.js · TypeScript · Docker · GitLab CI/CD · GitHub Actions",
		role: "Frontend Developer & Infrastructure",
		description:
			"Production cosmetics e-commerce platform. Own the Next.js frontend in production with real users — every UI feature, fix, and the deployment pipeline.",
		bullets: [
			"Containerized the frontend with Docker multi-stage builds inside a 7-stage GitLab CI/CD pipeline, mirrored by parallel GitHub Actions workflows",
			"Every deploy is gated on Playwright E2E tests against an isolated test database and container — nothing ships without passing tests",
			"Built a blue-green deployment strategy: new container health-checked on an alternate port before Nginx swaps upstream, with automatic rollback — ≈1ms switchover, zero downtime",
		],
	},
	{
		index: "02",
		name: "PixelCinema",
		href: null,
		stack: "Next.js · TypeScript · WebSocket · SSE · Shadcn · i18n",
		role: "Frontend Developer",
		description:
			"Local frontend for cinema server management, built around a custom video player controller talking to a server-side media process over REST.",
		bullets: [
			"WebSocket for real-time bidirectional player state sync, SSE for live progress on downloads and device copy operations — no polling",
			"Multi-language localization with dynamic locale switching and RTL-aware layouts",
			"Custom drag-and-drop interface for reordering cinema content with backend state sync",
		],
	},
	{
		index: "03",
		name: "BargheNo",
		href: null,
		stack: "Next.js · TypeScript · Shadcn · Docker · Go",
		role: "Frontend Team Lead, 7-person team",
		description:
			"Solar panel installation and monitoring platform — Software Design course capstone.",
		bullets: [
			"Led the frontend sub-team: component architecture, task division, code review",
			"Owned frontend containerization and CI/CD: Dockerized the app and built the automated deploy pipeline",
		],
	},
	{
		index: "04",
		name: "AghaAnsari",
		href: null,
		stack: "Next.js · TypeScript · Go Microservices · Cypress",
		role: "Frontend & CI/CD",
		description:
			"Team project consuming a Go microservices API gateway through clean-architecture boundaries.",
		bullets: [
			"Built pages, data-fetching logic, and a component library against the Go backend",
			"Set up the CI/CD pipeline with Cypress E2E gating every deployment",
		],
	},
];

export default function Home() {
	return (
		<main className="min-h-screen">
			<div className="mx-auto max-w-6xl px-6 md:px-10">
				<header className="pt-20 pb-12 md:pt-28 md:pb-16 border-b border-border">
					<p className="animate-fade-in-up font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-accent mb-5">
						Frontend Developer — IUST
					</p>
					<h1 className="animate-fade-in-up delay-100 font-display italic font-normal text-6xl md:text-8xl leading-[0.95] text-balance">
						Amin Firoozi
					</h1>
					<div className="animate-fade-in-up delay-200 mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-sm text-muted-foreground">
						<a
							href="mailto:afiroozi83@gmail.com"
							className="hover:text-accent transition-colors underline decoration-border underline-offset-4"
						>
							afiroozi83@gmail.com
						</a>
						<span aria-hidden>·</span>
						<a
							href="https://github.com/AminFiroozi"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-accent transition-colors underline decoration-border underline-offset-4"
						>
							github.com/AminFiroozi
						</a>
						<span aria-hidden>·</span>
						<a
							href="https://www.linkedin.com/in/amin-firouzi"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-accent transition-colors underline decoration-border underline-offset-4"
						>
							linkedin.com/in/amin-firouzi
						</a>
						<span aria-hidden>·</span>
						<span>Shiraz, Iran</span>
					</div>
				</header>

				<div className="grid md:grid-cols-12 gap-x-12 gap-y-16 py-16 md:py-20">
					<aside className="md:col-span-4">
						<div className="md:sticky md:top-16 space-y-12">
							<div>
								<div className="relative w-full max-w-[280px] aspect-square overflow-hidden border border-border">
									<Image
										src="/amin.jpg"
										alt="Amin Firoozi"
										fill
										sizes="280px"
										className="object-cover grayscale contrast-[1.05]"
										priority
									/>
								</div>
								<p className="mt-3 font-display italic text-sm text-muted-foreground">
									Computer Engineering, IUST
								</p>
							</div>

							<div>
								<h2 className="font-sans text-xs tracking-[0.25em] uppercase text-accent mb-3">
									Summary
								</h2>
								<p className="font-sans text-[0.95rem] leading-relaxed text-foreground/90">
									Computer Engineering student at IUST with hands-on
									production frontend experience — real-time interfaces
									over WebSocket and SSE, multi-language localization,
									custom media player controls, and E2E-gated CI/CD.
									TypeScript-first and comfortable owning the full frontend
									surface, from component architecture to deployment.
								</p>
							</div>

							<div className="border border-border p-5">
								<p className="font-display italic text-4xl text-accent leading-none">
									≈1ms
								</p>
								<p className="mt-2 font-sans text-xs text-muted-foreground leading-relaxed">
									blue-green deploy switchover on Mahoura — health-checked
									on an alternate port, zero downtime for users
								</p>
							</div>

							<div className="space-y-7">
								<h2 className="font-sans text-xs tracking-[0.25em] uppercase text-accent">
									Skills
								</h2>
								{skillGroups.map((group) => (
									<div key={group.label}>
										<p className="font-sans text-sm font-medium mb-1.5">
											{group.label}
										</p>
										<p className="font-sans text-sm text-muted-foreground leading-relaxed">
											{group.items.join(" · ")}
										</p>
									</div>
								))}
							</div>
						</div>
					</aside>

					<div className="md:col-span-8">
						<section id="projects">
							<h2 className="font-sans text-xs tracking-[0.25em] uppercase text-accent mb-8">
								Projects
							</h2>
							<div className="space-y-14">
								{projects.map((project) => (
									<article
										key={project.index}
										className="grid grid-cols-[2.5rem_1fr] gap-x-4 md:gap-x-6"
									>
										<span className="font-display italic text-2xl text-muted-foreground pt-1">
											{project.index}
										</span>
										<div>
											<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-3">
												<h3 className="font-display text-2xl md:text-[1.75rem]">
													{project.name}
												</h3>
												{project.href ? (
													<a
														href={project.href}
														target="_blank"
														rel="noopener noreferrer"
														className="font-sans text-sm text-accent hover:underline underline-offset-4"
													>
														{project.hrefLabel}
													</a>
												) : (
													<span className="font-sans text-sm text-muted-foreground">
														{project.role}
													</span>
												)}
											</div>
											<p className="mt-3 font-sans text-xs tracking-wide text-muted-foreground">
												{project.stack}
											</p>
											<p className="mt-3 font-sans text-[0.95rem] leading-relaxed text-foreground/90">
												{project.description}
											</p>
											<ul className="mt-3 space-y-1.5">
												{project.bullets.map((bullet) => (
													<li
														key={bullet}
														className="font-sans text-sm leading-relaxed text-foreground/80 pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-muted-foreground"
													>
														{bullet}
													</li>
												))}
											</ul>
										</div>
									</article>
								))}
							</div>
						</section>

						<section id="studies" className="mt-20 pt-12 border-t border-border">
							<h2 className="font-sans text-xs tracking-[0.25em] uppercase text-accent mb-5">
								Self-directed study
							</h2>
							<p className="font-sans text-[0.95rem] leading-relaxed text-foreground/90 max-w-[52ch]">
								Ongoing focus on frontend performance and architecture:
								choosing SSR, SSG, ISR, or client rendering per route based
								on data freshness and SEO cost; route-level code splitting,
								dynamic imports, and image optimization; SEO/AEO through
								semantic HTML, Open Graph, and structured data; and picking
								the minimal state scope — context, URL, or server state —
								for each piece of UI.
							</p>
						</section>

						<section
							id="education"
							className="mt-16 pt-12 border-t border-border"
						>
							<h2 className="font-sans text-xs tracking-[0.25em] uppercase text-accent mb-5">
								Education
							</h2>
							<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
								<h3 className="font-display text-xl">
									Iran University of Science and Technology
								</h3>
								<span className="font-sans text-sm text-muted-foreground">
									2022 — Present
								</span>
							</div>
							<p className="mt-1 font-sans text-sm text-muted-foreground">
								B.Sc. Computer Engineering
							</p>
						</section>
					</div>
				</div>

				<footer className="py-10 border-t border-border flex flex-wrap items-center justify-between gap-4">
					<p className="font-sans text-xs text-muted-foreground">
						Amin Firoozi — aminfiroozi.ir
					</p>
					<p className="font-sans text-xs text-muted-foreground">
						Next.js, deployed on Cloudflare Pages
					</p>
				</footer>
			</div>
		</main>
	);
}
