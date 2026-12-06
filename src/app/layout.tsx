import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, JetBrains_Mono } from "next/font/google"; // taste-skill-ignore: mono for commands only
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Tracker } from "@/components/Tracker";
import "./globals.css";

const barlowText = Barlow({
  variable: "--font-barlow-text",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["700"],
});

// Only for literal commands and terminal output inside <pre>/<code>.
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://humble-bundle-keys.griffen.codes";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "humble-bundle-keys — Extract every Steam key from your Humble Bundle account",
    template: "%s | humble-bundle-keys",
  },
  description:
    "A free desktop app and command-line tool that copies every game key in your Humble Bundle library into one CSV and warns you before unrevealed keys pass Humble's reveal deadline. Works with Humble's redesigned library. Open source, MIT licensed.",
  keywords: [
    "humble bundle",
    "steam keys",
    "game keys",
    "csv export",
    "cli tool",
    "desktop app",
    "humble choice",
    "key extractor",
    "humble bundle keys",
    "steam key manager",
    "humble bundle csv",
    "game key extractor",
    "humble monthly",
    "python cli",
  ],
  authors: [{ name: "gfargo", url: "https://github.com/gfargo" }],
  creator: "gfargo",
  publisher: "gfargo",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "humble-bundle-keys",
    title: "humble-bundle-keys — Every key. One CSV.",
    description:
      "Copy every game key in your Humble Bundle library into one CSV, with a warning before unrevealed keys expire. Works with Humble's redesigned library.",
  },
  twitter: {
    card: "summary_large_image",
    title: "humble-bundle-keys — Every key. One CSV.",
    description:
      "Copy every game key in your Humble Bundle library into one CSV. Free, open-source desktop app and command-line tool.",
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${barlowText.variable} ${barlow.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        {/* Entrance animations hide content only once we know script runs. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <StructuredData />
      </head>
      <body className="min-h-svh bg-bg text-ink font-sans antialiased">
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
        <Tracker />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "humble-bundle-keys",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Windows, macOS, Linux",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "A desktop app and command-line tool that copies every game key in a Humble Bundle library into a single CSV file.",
    url: SITE_URL,
    author: {
      "@type": "Person",
      name: "gfargo",
      url: "https://github.com/gfargo",
    },
    license: "https://opensource.org/licenses/MIT",
    programmingLanguage: "Python",
    codeRepository: "https://github.com/gfargo/humble-bundle-keys",
    downloadUrl: "https://pypi.org/project/humble-bundle-keys/",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
