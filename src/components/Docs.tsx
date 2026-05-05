"use client";

import { motion } from "motion/react";

const WIKI_BASE = "https://github.com/gfargo/humble-bundle-keys/wiki";

const docSections = [
  {
    title: "Getting Started",
    items: [
      { label: "Installation", href: `${WIKI_BASE}/Installation`, description: "Install the tool and its dependencies" },
      { label: "Quick Start", href: `${WIKI_BASE}/Quick-Start`, description: "Your first run, from login to CSV" },
      { label: "Authentication", href: `${WIKI_BASE}/Authentication`, description: "Sessions, CI usage, troubleshooting login" },
    ],
  },
  {
    title: "Usage",
    items: [
      { label: "Extraction Modes", href: `${WIKI_BASE}/Extraction-Modes`, description: "The three modes and when to use each" },
      { label: "CLI Reference", href: `${WIKI_BASE}/CLI-Reference`, description: "All flags, subcommands, and options" },
      { label: "Output Format", href: `${WIKI_BASE}/Output-Format`, description: "CSV columns and what they mean" },
    ],
  },
  {
    title: "Understanding Results",
    items: [
      { label: "What's Claimable", href: `${WIKI_BASE}/What's-Claimable`, description: "Key categories and what's auto-recoverable" },
      { label: "Troubleshooting", href: `${WIKI_BASE}/Troubleshooting`, description: "Common errors and how to fix them" },
    ],
  },
  {
    title: "Internals",
    items: [
      { label: "Architecture", href: `${WIKI_BASE}/Architecture`, description: "How the three modes fit together" },
      { label: "Choice Claim Flow", href: `${WIKI_BASE}/Choice-Claim-Flow`, description: "Reverse-engineered API contract" },
      { label: "Contributing", href: `${WIKI_BASE}/Contributing`, description: "Dev setup, running tests, filing bugs" },
    ],
  },
];

export function Docs() {
  return (
    <section id="docs" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
            Documentation
          </h2>
          <p className="text-muted text-sm max-w-md mx-auto mb-6">
            Everything you need to know, from first install to contributing patches.
          </p>
          <a
            href={WIKI_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs text-amber hover:text-amber-dim transition-colors"
          >
            <BookIcon />
            View full wiki on GitHub →
          </a>
        </motion.div>

        {/* Docs grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {docSections.map((section, sectionIdx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: sectionIdx * 0.1 }}
              className="p-6 rounded-lg border border-border bg-surface/30"
            >
              <h3 className="text-xs font-bold text-amber uppercase tracking-wider mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 p-2 -mx-2 rounded-md hover:bg-elevated/50 transition-colors"
                    >
                      <span className="mt-0.5 text-dim group-hover:text-amber transition-colors">
                        <ChevronIcon />
                      </span>
                      <div>
                        <span className="text-sm font-medium text-foreground group-hover:text-amber transition-colors">
                          {item.label}
                        </span>
                        <p className="text-xs text-muted mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}
