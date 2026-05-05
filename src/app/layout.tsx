import type { Metadata } from "next";
import { JetBrains_Mono, Playfair_Display } from "next/font/google";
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

export const metadata: Metadata = {
  title: "humble-bundle-keys — Extract every Steam key from your Humble Bundle account",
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
  ],
  openGraph: {
    title: "humble-bundle-keys",
    description: "Pull every Steam key out of your Humble Bundle account into a single CSV.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jetbrains.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-background text-foreground font-mono antialiased">
        <div className="crt-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
