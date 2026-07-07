import type React from "react";

export const LogoIcon = (props: React.ComponentProps<"svg">) => (
	<svg fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
		<rect height="22" rx="6" stroke="currentColor" strokeWidth="2" width="22" x="1" y="1" />
		<path d="M8 16V8l4 8 4-8v8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
	</svg>
);

export const Logo = (props: React.ComponentProps<"svg">) => (
	<svg fill="none" viewBox="0 0 96 24" xmlns="http://www.w3.org/2000/svg" {...props}>
		<rect height="22" rx="6" stroke="currentColor" strokeWidth="2" width="22" x="1" y="1" />
		<path d="M8 16V8l4 8 4-8v8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
		<text fill="currentColor" fontSize="16" fontWeight="600" x="30" y="17">
			App
		</text>
	</svg>
);
