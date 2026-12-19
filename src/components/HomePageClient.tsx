"use client";

import { Fragment, useEffect, type MouseEvent, type ReactNode } from "react";
import { FiMapPin } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiGooglescholar, SiX } from "react-icons/si";
import { CvIcon, ResumeIcon } from "@/components/DocumentIcons";
import OrganizationLink from "@/components/OrganizationLink";
import PublicationResources from "@/components/PublicationResources";
import PublicationAuthors from "@/components/PublicationAuthors";
import TeachingSection from "@/components/TeachingSection";
import TextLink from "@/components/TextLink";
import ThemeToggle from "@/components/ThemeToggle";
import AnimatedLabel from "@/components/AnimatedLabel";
import Portrait from "@/components/Portrait";
import CopyEmail from "@/components/CopyEmail";
import ResearchMedia from "@/components/research/ResearchMedia";
import { researchPublications, type ResearchPublication } from "@/data/research";

type Experience = {
	title: string;
	href: string;
	iconSrc: string;
	role: string;
	date: string;
	description: ReactNode;
};

const irosId = "social-triangles";

function getPaperElements() {
	const paper = document.getElementById(irosId);
	const title = paper?.querySelector<HTMLAnchorElement>(".portfolio-work-title a");
	return { paper, title };
}

function followPaperReference(event: MouseEvent<HTMLAnchorElement>) {
	if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
	const keyboard = event.detail === 0;
	const { paper, title } = getPaperElements();
	if (!paper || !title) return;

	event.preventDefault();
	const { hash } = event.currentTarget;
	if (location.hash !== hash) {
		history.replaceState({ ...history.state, irosFocus: "reference" }, "");
		history.pushState({ irosFocus: keyboard ? "title" : "paper" }, "", hash);
	}
	const instant = keyboard || matchMedia("(prefers-reduced-motion: reduce)").matches;
	// Give keyboard users the actionable title, without leaving a focus ring after a tap.
	(keyboard ? title : paper).focus({ preventScroll: true });
	paper.scrollIntoView({ behavior: instant ? "instant" : "smooth" });
	if (instant) return;

	// Briefly underline the title once the scroll settles.
	const highlight = () => {
		if (document.activeElement !== paper) return;
		title.dataset.arrival = "true";
		window.setTimeout(() => delete title.dataset.arrival, 750);
	};
	// At the bottom of a tall viewport the paper may already be in place.
	if ("onscrollend" in document && Math.ceil(scrollY + innerHeight) < document.documentElement.scrollHeight) {
		document.addEventListener("scrollend", highlight, { once: true, signal: AbortSignal.timeout(1500) });
	} else {
		highlight();
	}
}

const experiences: Experience[] = [
	{
		title: "Microsoft",
		href: "https://www.microsoft.com/",
		iconSrc: "/images/organizations/microsoft.ico",
		role: "Software Engineer Intern",
		date: "May 2026 – Jul 2026",
		description: "Built a prototype AI agent in C# to investigate financial close delays. Increased its throughput approximately 22× in load tests.",
	},
	// Temporarily hidden from Experience; uncomment this entry to restore it.
	/* {
		title: "Washington State University",
		href: "https://wsu.edu/",
		iconSrc: "/images/organizations/washington-state.svg",
		role: "Undergraduate Research Assistant",
		date: "Jan 2024 – May 2025",
	}, */
	{
		title: "CMU Robotics Institute",
		href: "https://www.ri.cmu.edu/",
		iconSrc: "/images/organizations/cmu-ri.svg",
		role: "Summer Scholar",
		date: "Jun 2024 – Aug 2024",
		description: "Implemented Bayesian reward learning to infer dishwasher-loading preferences from human corrections and clarification questions in simulation.",
	},
	{
		title: "Google",
		href: "https://about.google/",
		iconSrc: "/images/organizations/google.png",
		role: "STEP Intern",
		date: "May 2023 – Aug 2023",
		description: "Automated database queue reporting in C++ and SQL, expanding dataset coverage from 1% to 100%. Collection took 66% less time than expected.",
	},
	{
		title: "Oregon State University",
		href: "https://oregonstate.edu/",
		iconSrc: "/images/organizations/oregon-state-crest.svg",
		role: "NSF REU Fellow",
		date: "Jun 2022 – Aug 2022",
		description: (
			<>
				Built a Python tool to configure robot formations and coauthored an{" "}
				<a href={`#${irosId}`} className="portfolio-link" onClick={followPaperReference}>
					<span className="portfolio-link-text">IROS 2023 paper</span>
				</a>{" "}
				on how people perceive and navigate around them.
			</>
		),
	},
];

const profileLinks = [
	{ label: "CV", icon: CvIcon, href: "/data/EthanVillalovoz-CV.pdf" },
	{ label: "GitHub", icon: SiGithub, href: "https://github.com/ethanvillalovoz" },
	{
		label: "Scholar",
		icon: SiGooglescholar,
		href: "https://scholar.google.com/citations?user=CavKFp4AAAAJ&hl=en",
	},
	{
		label: "LinkedIn",
		icon: FaLinkedin,
		href: "https://www.linkedin.com/in/ethanvillalovoz/",
	},
	{ label: "X", icon: SiX, href: "https://x.com/ethanvillalovoz" },
];


function ProfileLink({ label, href, icon: Icon }: (typeof profileLinks)[number]) {
	return (
		<a key={label} href={href} target="_blank" rel="noopener noreferrer" className="portfolio-link" aria-label={label} title={label === "X" ? "X" : undefined}>
			{label === "X" ? (
				<span className="portfolio-link-text"><Icon className="portfolio-profile-mark portfolio-profile-mark-only" aria-hidden="true" /></span>
			) : (
				<><Icon className="portfolio-profile-mark" data-profile={label} aria-hidden="true" /><AnimatedLabel arrow={false}>{label}</AnimatedLabel></>
			)}
		</a>
	);
}

function ExperienceRow({
	title,
	href,
	iconSrc,
	role,
	date,
	description,
}: Experience) {
	const stints = [{ role, date }];
	return (
		<article className="portfolio-experience-group">
			<h3 className="portfolio-row-title">
				<OrganizationLink href={href} iconSrc={iconSrc}>
					{title}
				</OrganizationLink>
			</h3>
			<div className="portfolio-experience-stints">
				{stints.map((stint) => (
					<div className="portfolio-experience-row" key={stint.date}>
						<p className="portfolio-row-role">{stint.role}</p>
						<p className="portfolio-row-date">{stint.date}</p>
					</div>
				))}
			</div>
			<div className="portfolio-experience-details">
				<p className="portfolio-experience-description">{description}</p>
			</div>
		</article>
	);
}

function PublicationRow({
	publication,
	index,
}: {
	publication: ResearchPublication;
	index: number;
}) {
	const title = publication.shortTitle === "BODE-GEN"
		? publication.title
			.replace("Prompt Optimization", "Prompt\u00a0Optimization")
			.replace("Language Models", "Language\u00a0Models")
			// Allow a break after a nonbreaking space only at very large text sizes.
			.split("\u00a0")
			.map((part, i, parts) => i === parts.length - 1 ? part : (
				<Fragment key={part}>{part + "\u00a0"}<wbr /></Fragment>
			))
		: publication.title;

	const id = publication.shortTitle === "Social Triangles" ? irosId : undefined;
	return (
		<article className="portfolio-work-item" id={id} tabIndex={id ? -1 : undefined}>
			<ResearchMedia publication={publication} index={index} />
			<div className="portfolio-work-copy">
				<h3 className="portfolio-work-title">
					<TextLink href={publication.href}>{title}</TextLink>
				</h3>
				<PublicationAuthors
					authors={publication.authors}
					className="portfolio-work-authors"
				/>
				<p className="portfolio-work-venue">
					<span className="portfolio-venue-label">{publication.venue} {publication.date}</span>
				</p>
				<PublicationResources resources={publication.resources} label={`${publication.shortTitle} resources`} shortTitle={publication.shortTitle} />
				<p className="portfolio-work-description">{publication.description}</p>
			</div>
		</article>
	);
}

export default function HomePageClient() {
	useEffect(() => {
		const restorePaperFocus = (event: PopStateEvent) => {
			const focus = event.state?.irosFocus;
			if (focus === "reference") {
				const link = document.querySelector<HTMLAnchorElement>(`a[href="#${irosId}"]`);
				if (!link) return;
				link.focus({ preventScroll: true });
				// Back during a smooth scroll can leave the link offscreen after native restoration.
				requestAnimationFrame(() => {
					if (document.activeElement !== link) return;
					const { top, bottom } = link.getBoundingClientRect();
					if (bottom <= 0 || top >= innerHeight) link.scrollIntoView({ block: "center", behavior: "instant" });
				});
			} else if (focus === "paper" || focus === "title") {
				const { paper, title } = getPaperElements();
				(focus === "title" ? title : paper)?.focus({ preventScroll: true });
			}
		};
		window.addEventListener("popstate", restorePaperFocus);
		return () => window.removeEventListener("popstate", restorePaperFocus);
	}, []);

	return (
		<main className="portfolio-site" id="top">
			<div className="portfolio-theme-corner">
				<ThemeToggle />
			</div>

			<div className="portfolio-container">
				<header className="portfolio-intro">
					<div className="portfolio-identity">
						<div className="portfolio-identity-copy">
							<h1 className="portfolio-h1"><span id="intro-heading" className="portfolio-top-target" tabIndex={-1}>Ethan Villalovoz</span></h1>
							<p className="portfolio-focus">Software engineering&nbsp;· <span className="portfolio-phrase">Machine learning&nbsp;·</span> Robotics</p>
							<p className="portfolio-location">
								<FiMapPin aria-hidden="true" />
								<span>Sacramento, California</span>
							</p>
						</div>
					</div>

					<nav className="portfolio-profile-links" aria-label="Ethan's profiles">
						{profileLinks.slice(0, -2).map((profile) => <ProfileLink key={profile.label} {...profile} />)}
						<span className="portfolio-profile-pair">
							{profileLinks.slice(-2).map((profile) => <ProfileLink key={profile.label} {...profile} />)}
						</span>
					</nav>

                    <Portrait />

					<div className="portfolio-intro-copy">
						<p className="portfolio-p">
							I&apos;m an M.S. student in Computer Science at{" "}
							<OrganizationLink
								href="https://www.gatech.edu/"
								iconSrc="/images/organizations/gatech.ico"
								eager
							>
								Georgia Tech
							</OrganizationLink>
							, specializing in Computational Perception &amp; Robotics. I’m interested in the foundations of how agents learn efficiently from experience, adapt, and collaborate with humans.
						</p>

						<p className="portfolio-p portfolio-contact-copy">
							You can reach me at{" "}
							<span className="portfolio-contact-actions">
								<CopyEmail punctuation={false} />
								<span className="portfolio-contact-resume">
									<span aria-hidden="true">·</span>{" "}
									<ProfileLink label="Resume" icon={ResumeIcon} href="/data/EthanVillalovoz-Resume.pdf" />
								</span>
							</span>
						</p>
					</div>
				</header>

				<section className="portfolio-section" id="experience" aria-labelledby="experience-heading">
					<h2
						id="experience-heading"
						className="portfolio-section-label"
					>
						Experience
					</h2>
					<div className="portfolio-experience-list">
						{experiences.map((item) => (
							<ExperienceRow key={item.title} {...item} />
						))}
					</div>
				</section>

				<section
					id="publications"
					className="portfolio-section portfolio-publications-section"
					aria-labelledby="publications-heading"
				>
					<h2
						id="publications-heading"
						className="portfolio-section-label"
					>
						Publications
					</h2>
					<div className="portfolio-work-list">
						{researchPublications.map((publication, index) => (
							<PublicationRow
								key={publication.title}
								publication={publication}
								index={index}
							/>
						))}
					</div>
				</section>

				<TeachingSection />

				<footer className="portfolio-footer" aria-label="Site footer">
					<p>© {new Date().getFullYear()} Ethan Villalovoz</p>
					<CopyEmail punctuation={false} />
					<a href="#top" className="portfolio-link" onClick={(event) => {
						event.preventDefault();
						if (location.hash) history.replaceState(null, "", location.pathname + location.search);
						const heading = document.getElementById("intro-heading");
						if (heading) {
							// Keyboard and assistive activation have no pointer click count.
							heading.dataset.focusOrigin = event.detail === 0 ? "keyboard" : "pointer";
							heading.focus({ preventScroll: true });
						}
						window.scrollTo({ top: 0, behavior: event.detail === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
					}}>
						<span className="portfolio-link-text">Back to top</span>
					</a>
				</footer>
			</div>
		</main>
	);
}
