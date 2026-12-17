import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

const siteUrl = "https://glow-bound.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "GlowBound — Free Neon Arcade Survival Game",
  description:
    "Play GlowBound free in your browser: steer a glowing orb through neon hazards, collect energy gems, and chain combos. No download, no sign-up.",
  applicationName: "GlowBound",
  keywords: ["GlowBound", "browser game", "neon arcade", "HTML5 canvas game", "free arcade game", "Next.js game"],
  openGraph: {
    title: "GlowBound — Neon Arcade Survival Game",
    description: "Play GlowBound free in your browser. Dodge hazards, collect gems, and chase a new high score.",
    url: siteUrl,
    siteName: "GlowBound",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "GlowBound neon arcade game" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GlowBound — Neon Arcade Survival Game",
    description: "Free neon browser arcade game. No download, no sign-up.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* Set theme before paint to prevent flash; defaults to dark for game aesthetic. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme'); if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';} document.documentElement.dataset.theme=t;}catch(e){}`,
          }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
