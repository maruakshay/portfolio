import type { Metadata, Viewport } from "next";
import { Anton, IBM_Plex_Mono, Inter_Tight, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import { CommandPalette } from "@/components/command-palette";
import { profile, siteUrl } from "@/lib/content";
import Script from "next/script";

// Claude-style pairing with free near-matches: Inter Tight (for Styrene) sets
// all normal text and headlines; Source Serif 4 bold italic (for Tiempos) is
// reserved for highlighted words that make the point. Plex Mono annotates.
const sans = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["italic"],
  display: "swap",
  // Only inner pages use it: don't preload it on every route.
  preload: false,
});

// Heavy condensed poster face for the big display lines (2026-12 revamp).
const poster = Anton({
  variable: "--font-poster",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#fffdf6",
};

const TITLE = "Akshay Maru | Senior creative AI developer";
const DESCRIPTION =
  "I'm Akshay, a senior creative AI developer with six years of shipping AI products: enterprise assistants at JupiterOne, an AI startup I founded and sold, and 14 products of my own, from a 3D city to a food label scanner used by 1 lakh+ people. Available for freelance work.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: TITLE,
    template: "%s · Akshay Maru",
  },
  description: DESCRIPTION,
  applicationName: "Akshay Maru",
  keywords: [
    "Akshay Maru",
    "AI production engineer",
    "Creative AI developer",
    "Senior AI developer",
    "Freelance AI engineer",
    "AI app security audit",
    "OWASP LLM Top 10",
    "AI cost optimization",
    "Hire AI developer",
    "AI product engineer",
    "AI chatbot developer",
    "RAG",
    "AI agents",
    "LLM security",
    "Prompt injection",
    "Next.js",
    "React",
    "Content creator",
    "akshaay.lifts",
    "akshaay.builds",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Akshay Maru",
    locale: "en_US",
    type: "profile",
    firstName: "Akshay",
    lastName: "Maru",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Structured data so search engines can show a proper person / profile result.
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    jobTitle: "AI Production Engineer",
    description: DESCRIPTION,
    email: `mailto:${profile.email}`,
    image: `${siteUrl}/opengraph-image`,
    homeLocation: { "@type": "Country", name: profile.location },
    sameAs: [profile.github, profile.linkedin, profile.instagramLifts, profile.instagramBuilds, "https://miii.in/"],
    knowsAbout: [
      "Large language models",
      "Retrieval-augmented generation",
      "AI agents",
      "LLM security",
      "OWASP LLM Top 10",
      "LLMOps",
      "React",
      "Next.js",
      "TypeScript",
      "Python",
      "AWS Bedrock",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[#fffdf6]" suppressHydrationWarning>
      <body
        className={`${sans.variable} ${serif.variable} ${poster.variable} ${plexMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
        />
        {/* Hide reveal blocks only when JS runs. If the app code does not start
            within 2.5 s, show everything, so no visitor ever sees a blank page. */}
        <Script id="reveal-gate" strategy="beforeInteractive">
          {"(function(){var d=document.documentElement;d.classList.add('js-reveal');setTimeout(function(){if(!window.__revealReady)d.classList.remove('js-reveal')},2500)})();"}
        </Script>
        {children}
        <CommandPalette />
        <Toaster position="bottom-right" theme="light" />
        <Analytics />
      </body>
    </html>
  );
}
