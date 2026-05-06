"use client";

import { motion } from "motion/react";
import { trackCTA, trackInstallCopy, trackExternalLink } from "@/lib/analytics";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-12">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border-bright bg-surface/50 text-xs text-muted mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
          Open source &middot; MIT Licensed
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight mb-6"
        >
          <span className="text-foreground">Every key.</span>
          <br />
          <span className="text-amber glow-amber">One CSV.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-muted text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-10"
        >
          Pull every Steam key out of your Humble Bundle account.
          Reveals hidden keys, claims Choice games, writes a structured CSV
          you can sort, search, and bulk-paste into Steam.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#install"
            onClick={() => trackCTA("hero", "get-started")}
            className="group relative px-6 py-3 bg-amber text-background font-bold text-sm rounded-md overflow-hidden transition-all hover:shadow-[0_0_30px_var(--amber-glow)]"
          >
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-amber-dim opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a
            href="https://github.com/gfargo/humble-bundle-keys"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackExternalLink("https://github.com/gfargo/humble-bundle-keys", "hero-github")}
            className="px-6 py-3 border border-border-bright text-muted font-medium text-sm rounded-md hover:border-amber/50 hover:text-amber transition-all"
          >
            View on GitHub →
          </a>
        </motion.div>

        {/* Quick install hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-surface border border-border font-mono text-xs text-muted"
        >
          <span className="text-amber">$</span>
          <span>pip install humble-bundle-keys</span>
          <button
            className="ml-2 text-dim hover:text-amber transition-colors"
            aria-label="Copy install command"
            onClick={() => {
              navigator.clipboard?.writeText("pip install humble-bundle-keys");
              trackInstallCopy("pip", "hero");
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
            </svg>
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 rounded-full border border-border-bright flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 rounded-full bg-amber/60"
          />
        </div>
      </motion.div>
    </section>
  );
}
