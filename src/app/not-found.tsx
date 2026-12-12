import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

// Next supplies noindex for missing routes. Omit the homepage's index directive.
export const metadata: Metadata = { title: "Page not found", robots: null };

export default function NotFound() {
	return (
		<main className="portfolio-site portfolio-not-found">
			<div className="portfolio-theme-corner">
				<ThemeToggle />
			</div>
			<h1 className="portfolio-h1">404</h1>
			<p className="portfolio-p portfolio-contact-copy">
				Page not found.{" "}
				<Link href="/" className="portfolio-link">
					<span className="portfolio-link-text">Back to home</span>
				</Link>
			</p>
		</main>
	);
}
