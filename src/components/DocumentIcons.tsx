import type { SVGProps } from "react";

export function CvIcon(props: SVGProps<SVGSVGElement>) {
	return (
		<svg viewBox="0 0 15 15" fill="currentColor" {...props}>
			<path d="M3 0h6a2 2 0 0 1 2 2H6a3 3 0 0 0-3 3v7a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Z" />
			<path fillRule="evenodd" d="
				M6 3h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z
				M6.65 6.5h4.7a.65.65 0 0 1 0 1.3h-4.7a.65.65 0 0 1 0-1.3Z
				M6.65 9.5h3.2a.65.65 0 0 1 0 1.3h-3.2a.65.65 0 0 1 0-1.3Z
			" />
		</svg>
	);
}

export function ResumeIcon(props: SVGProps<SVGSVGElement>) {
	return (
		<svg viewBox="0 0 15 15" fill="currentColor" {...props}>
			<path fillRule="evenodd" d="
				M4 .5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z
				M5 3h2.5a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z
				M4.65 7h5.7a.65.65 0 0 1 0 1.3h-5.7a.65.65 0 0 1 0-1.3Z
				M4.65 10h4.2a.65.65 0 0 1 0 1.3h-4.2a.65.65 0 0 1 0-1.3Z
			" />
		</svg>
	);
}
