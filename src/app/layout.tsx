import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Fraunces, Work_Sans } from "next/font/google";

const fraunces = Fraunces({
	subsets: ["latin"],
	variable: "--font-display",
	weight: "variable",
	style: ["normal", "italic"],
	axes: ["opsz", "SOFT", "WONK"],
});

const workSans = Work_Sans({
	subsets: ["latin"],
	variable: "--font-sans",
	weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
	metadataBase: new URL("https://aminfiroozi.ir"),
	title: "Amin Firoozi",
	description:
		"Amin Firoozi — Computer Engineering student at IUST. Frontend engineering, financial NLP research, and teaching.",
	openGraph: {
		title: "Amin Firoozi",
		description:
			"Computer Engineering student at IUST. Frontend engineering, financial NLP research, and teaching.",
		url: "https://aminfiroozi.ir",
		siteName: "Amin Firoozi",
		images: ["/amin.jpg"],
		locale: "en_US",
		type: "website",
	},
	robots: {
		index: true,
		follow: true,
	},
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${fraunces.variable} ${workSans.variable} antialiased no-scrollbar`}
			>
				{children}
			</body>
		</html>
	);
}
