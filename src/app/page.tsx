import Image from "next/image";

const skillGroups = [
	{
		label: "Frontend & product",
		items: [
			"TypeScript",
			"React",
			"Next.js — App & Pages Router",
			"Tailwind CSS",
			"Shadcn/ui",
		],
	},
	{
		label: "Systems & infra",
		items: [
			"Go",
			"Docker",
			"GitLab CI/CD",
			"GitHub Actions",
			"PostgreSQL",
			"Redis",
			"Nginx",
		],
	},
	{
		label: "Data & research",
		items: [
			"Python",
			"pandas",
			"NLP / LLM pipelines",
			"Statistical regression",
			"Financial ML",
		],
	},
];

const work = [
	{
		index: "01",
		name: "Belief-Dispersion",
		href: "https://github.com/AminFiroozi/Belief-Dispersion",
		hrefLabel: "github.com/.../Belief-Dispersion",
		stack: "Python · NLP · Multi-LLM Pipeline · pandas · Regression",
		role: "Research, IUST Algorithmic Trading Lab",
		description:
			"Undergraduate research measuring belief dispersion in financial news and whether it predicts market behavior, under IUST's Algorithmic Trading Lab.",
		bullets: [
			"Built a 4-dimensional LLM scoring pipeline — sentiment, time horizon, index relatability, surprise — across ~1.8M financial news articles, rotating API keys across Gemini, OpenAI, and Groq to run at scale",
			"Ran regression analysis against S&P 500 returns, reversal, and historical volatility to test the belief-dispersion signal",
			"Ongoing since May 2025",
		],
	},
	{
		index: "02",
		name: "Mahoura",
		href: "https://mahourabeauty.ir",
		hrefLabel: "mahourabeauty.ir",
		stack: "Next.js · TypeScript · Docker · GitLab CI/CD · GitHub Actions",
		role: "Frontend & Infrastructure",
		description:
			"Production cosmetics e-commerce platform — own the Next.js frontend in production with real users, plus the deployment pipeline.",
		bullets: [
			"Every deploy is gated on Playwright E2E tests against an isolated test database and container",
			"Blue-green deploys: new container health-checked on an alternate port before Nginx swaps upstream, with automatic rollback — ≈1ms switchover, zero downtime",
		],
	},
	{
		index: "03",
		name: "PixelCinema",
		href: null,
		stack: "Next.js · TypeScript · WebSocket · SSE · Shadcn · i18n",
		role: "Frontend Developer",
		description:
			"Local frontend for cinema server management, built around a custom video player controller talking to a server-side media process over REST.",
		bullets: [
			"WebSocket for real-time bidirectional player state sync, SSE for live download and device-copy progress — no polling",
			"Multi-language localization with dynamic locale switching and RTL-aware layouts",
		],
	},
	{
		index: "04",
		name: "BargheNo",
		href: "https://github.com/BargheNo/Frontend",
		hrefLabel: "github.com/BargheNo/Frontend",
		stack: "Next.js · TypeScript · Shadcn · Docker · Go",
		role: "Frontend Team Lead, 7-person team",
		description:
			"Solar panel installation and monitoring platform — Software Design course capstone. Led the 7-person frontend sub-team.",
		bullets: [
			"Owned component architecture, task division, and code review across the frontend",
			"Dockerized the app and built its CI/CD deploy pipeline",
		],
	},
	{
		index: "05",
		name: "AghaAnsari",
		href: null,
		stack: "Next.js · TypeScript · Go Microservices · Cypress",
		role: "Frontend & CI/CD",
		description:
			"Team project consuming a Go microservices API gateway through clean-architecture boundaries.",
		bullets: [
			"Built pages, data-fetching logic, and a component library against the Go backend",
			"Set up CI/CD with Cypress E2E gating every deployment",
		],
	},
	{
		index: "06",
		name: "BombFunding",
		href: "https://github.com/BombFunding/Frontend",
		hrefLabel: "github.com/BombFunding/Frontend",
		stack: "Next.js · TypeScript",
		role: "Dev Team Lead — Sep 2024 – Feb 2025",
		description:
			"Crowdfunding platform, built with a small student team. Led frontend development and coordinated the team end to end.",
		bullets: [],
	},
	{
		index: "07",
		name: "Trok",
		href: null,
		stack: "AutoGen · ChromaDB · SentenceTransformer",
		role: "LLM agent hackathon",
		description:
			"Built for an LLM agent hackathon — a Telegram bot for RAG search over my own chat history — ask it what someone said months ago and it finds it.",
		bullets: [
			"AutoGen agent + ChromaDB vector store + SentenceTransformer embeddings",
			"Integrated an Iranian LLM provider (Metis) for local access",
		],
	},
];

export default function Home() {
	return (
		<main className="min-h-screen">
			<div className="mx-auto max-w-6xl px-6 md:px-10">
				<header className="pt-20 pb-12 md:pt-28 md:pb-16 border-b border-border">
					<p className="animate-fade-in-up font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-accent mb-5">
						Computer Engineering — IUST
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
									Computer Engineering student at IUST, split between
									production frontend work and undergraduate research on
									financial market sentiment. Comfortable owning a problem
									end to end — shipping a Next.js app to real users, building
									an NLP pipeline over a few million news articles, or
									teaching the fundamentals to the next cohort of students.
								</p>
							</div>

							<div className="border border-border p-5">
								<p className="font-display italic text-4xl text-accent leading-none">
									1.8M
								</p>
								<p className="mt-2 font-sans text-xs text-muted-foreground leading-relaxed">
									financial news articles scored across 4 dimensions for the
									Belief-Dispersion research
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
						<section id="work">
							<h2 className="font-sans text-xs tracking-[0.25em] uppercase text-accent mb-8">
								Selected work
							</h2>
							<div className="space-y-14">
								{work.map((item) => (
									<article
										key={item.index}
										className="grid grid-cols-[2.5rem_1fr] gap-x-4 md:gap-x-6"
									>
										<span className="font-display italic text-2xl text-muted-foreground pt-1">
											{item.index}
										</span>
										<div>
											<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-3">
												<h3 className="font-display text-2xl md:text-[1.75rem]">
													{item.name}
												</h3>
												{item.href ? (
													<a
														href={item.href}
														target="_blank"
														rel="noopener noreferrer"
														className="font-sans text-sm text-accent hover:underline underline-offset-4"
													>
														{item.hrefLabel}
													</a>
												) : (
													<span className="font-sans text-sm text-muted-foreground">
														{item.role}
													</span>
												)}
											</div>
											<p className="mt-3 font-sans text-xs tracking-wide text-muted-foreground">
												{item.stack}
											</p>
											<p className="mt-3 font-sans text-[0.95rem] leading-relaxed text-foreground/90">
												{item.description}
											</p>
											{item.bullets.length > 0 && (
												<ul className="mt-3 space-y-1.5">
													{item.bullets.map((bullet) => (
														<li
															key={bullet}
															className="font-sans text-sm leading-relaxed text-foreground/80 pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-muted-foreground"
														>
															{bullet}
														</li>
													))}
												</ul>
											)}
										</div>
									</article>
								))}
							</div>
						</section>

						<section id="teaching" className="mt-20 pt-12 border-t border-border">
							<h2 className="font-sans text-xs tracking-[0.25em] uppercase text-accent mb-5">
								Teaching
							</h2>
							<p className="font-sans text-[0.95rem] leading-relaxed text-foreground/90 max-w-[52ch]">
								Head TA at IUST since 2023, across Basic Programming,
								algorithms, AI, databases, software design, and theory of
								automata — currently leading sections for three courses.
								Grading is the least interesting part; explaining a stuck
								concept a second, clearer way is the part that sticks.
							</p>
						</section>

						<section id="studies" className="mt-16 pt-12 border-t border-border">
							<h2 className="font-sans text-xs tracking-[0.25em] uppercase text-accent mb-5">
								Self-directed study
							</h2>
							<p className="font-sans text-[0.95rem] leading-relaxed text-foreground/90 max-w-[52ch]">
								Two tracks outside of coursework and client work: frontend
								performance and architecture — rendering strategy tradeoffs,
								bundle optimization, SEO/AEO, minimal state scope — and
								quantitative finance, working through López de Prado&apos;s{" "}
								<em className="font-display italic">
									Advances in Financial Machine Learning
								</em>{" "}
								and building supporting data pipelines for the research above.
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
