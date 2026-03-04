import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import "./globals.css";

import { businessName, heroImage, websiteDomain } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${websiteDomain}`),
  title: "Goldstar Plumbing | Plumber in Merrylands NSW",
  description:
    "Fast, reliable plumbing in Merrylands NSW. Emergency callouts, leak detection, blocked drains, hot water systems, and trusted local service.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Goldstar Plumbing | Plumber in Merrylands NSW",
    description:
      "Fast, reliable plumbing in Merrylands NSW. Emergency callouts, leak detection, blocked drains, and hot water repairs.",
    url: `https://${websiteDomain}`,
    siteName: businessName,
    type: "website",
    locale: "en_AU",
    images: [
      {
        url: heroImage,
        width: 1200,
        height: 800,
        alt: "Professional plumber working in a residential kitchen"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Goldstar Plumbing | Plumber in Merrylands NSW",
    description:
      "Fast, reliable plumbing in Merrylands NSW. Emergency callouts, blocked drains, leak detection, and hot water systems.",
    images: [heroImage]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <body className={`${inter.variable} ${spaceGrotesk.variable} bg-canvas text-slate-800 antialiased`}>
        {children}
      </body>
    </html>
  );
}
