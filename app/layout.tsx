import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CodeHurdle — Master DSA, Crack Technical Interviews",
  description:
    "CodeHurdle is a structured DSA and competitive programming platform built for aspiring software engineers. Master algorithmic patterns, practice with curated problem sets, and ace your technical interviews with AI mock sessions.",
  keywords: [
    "DSA preparation",
    "coding interview",
    "competitive programming",
    "algorithm patterns",
    "technical interview",
    "mock interview",
    "LeetCode alternative",
    "software engineer",
    "FAANG prep",
  ],
  authors: [{ name: "CodeHurdle" }],
  openGraph: {
    title: "CodeHurdle — Master DSA, Crack Technical Interviews",
    description:
      "Structured DSA and algorithmic pattern prep. AI mock interviews, visual execution traces, and a 30-day path to clearing technical rounds at top tech companies.",
    url: "https://codehurdle.com",
    siteName: "CodeHurdle",
    type: "website",
    // og:image should be placed at /public/og-image.png (1200×630) — see README.md
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "CodeHurdle — DSA & Technical Interview Prep Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeHurdle — Master DSA, Crack Technical Interviews",
    description:
      "Pattern-based DSA prep + AI mock interviews. Clear your technical interview hurdle in 30 days.",
    images: ["/og-image.png"],
  },
  metadataBase: new URL("https://codehurdle.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body h-full antialiased dark`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-full flex flex-col bg-ink text-foreground">
        {children}
      </body>
    </html>
  );
}
