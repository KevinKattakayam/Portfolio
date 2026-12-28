import { RevealOnScroll } from "@/components/fx/RevealOnScroll";
import { Shortcuts } from "@/components/fx/Shortcuts";
import { LazyCommandPalette } from "@/components/ui/LazyCommandPalette";
import { LazyTerminal } from "@/components/ui/LazyTerminal";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Toaster } from "@/components/fx/Toaster";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/providers/Providers";
import { site } from "@/data/site";
import "./globals.css";
import "./portfolio-theme.css";

// Free, open-source (OFL) variable fonts, self-hosted from /src/app/fonts via
// next/font: preloaded, subset to Latin, zero requests to third parties, and the
// build works offline. Bricolage Grotesque carries weight, width and optical-size axes,
// subset to Latin characters (all three axes kept) to save bytes.
const bricolage = localFont({
  src: "./fonts/BricolageGrotesque-Variable.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-bricolage",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const jetbrains = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-jetbrains",
  preload: false, // only used inside blog code blocks
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Software Engineering Portfolio`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Kevin Kattakayam",
    "software engineer",
    "AI engineer",
    "backend engineer",
    "LangGraph",
    "multi-agent systems",
    "Go",
    "Rust",
    "Kafka",
    "Next.js",
    "portfolio",
  ],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/feed.xml", title: `${site.name}: Writing` }] },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name}, ${site.role}`,
    description: site.tagline,
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}, ${site.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}, ${site.role}`,
    description: site.tagline,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef3fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1222" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jetbrains.variable}`}
    >
      <body>
        <a
          href="#main"
          className="bg-ink text-bg fixed top-3 left-3 z-[110] -translate-y-24 rounded-full px-5 py-3 transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          <div className="site-reading-progress" aria-hidden="true" />
          <RevealOnScroll />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <LazyCommandPalette />
          <LazyTerminal />
          <Shortcuts />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
