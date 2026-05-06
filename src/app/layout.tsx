import type { Metadata } from "next";
import { JetBrains_Mono, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://humble-bundle-keys.griffen.codes";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "humble-bundle-keys — Extract every Steam key from your Humble Bundle account",
    template: "%s | humble-bundle-keys",
  },
  description:
    "A CLI tool that walks your entire Humble Bundle library, reveals hidden keys, claims Choice games, and writes everything to a single CSV. Open source, MIT licensed.",
  keywords: [
    "humble bundle",
    "steam keys",
    "game keys",
    "csv export",
    "cli tool",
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
      "Pull every Steam key out of your Humble Bundle account into a single CSV. Reveals hidden keys, claims Choice games, structured output.",
  },
  twitter: {
    card: "summary_large_image",
    title: "humble-bundle-keys — Every key. One CSV.",
    description:
      "Pull every Steam key out of your Humble Bundle account into a single CSV. Open source CLI tool.",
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
    <html lang="en" className={`${jetbrains.variable} ${playfair.variable}`}>
      <head>
        <StructuredData />
      </head>
      <body className="min-h-screen bg-background text-foreground font-mono antialiased">
        <div className="crt-overlay" aria-hidden="true" />
        {children}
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
      "A CLI tool that extracts every Steam key from a Humble Bundle account into a single CSV file.",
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
