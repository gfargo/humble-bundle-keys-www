"use client";

import { motion } from "motion/react";
import { trackDocsClick, trackSectionView, trackExternalLink } from "@/lib/analytics";

interface WikiItem {
  label: string;
  slug: string;
  href: string;
  description: string;
}

interface WikiSection {
  title: string;
  items: WikiItem[];
}

interface DocsGridProps {
  sections: WikiSection[];
  wikiUrl: string;
}

export function DocsGrid({ sections, wikiUrl }: DocsGridProps) {
  if (sections.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted text-sm">
          Documentation is being set up.{" "}
          <a
            href={wikiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber hover:text-amber-dim transition-colors"
          >
            Check the wiki →
          </a>
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        onViewportEnter={() => trackSectionView("docs")}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
          Documentation
        </h2>
        <p className="text-muted text-sm max-w-md mx-auto mb-6">
          Everything you need to know, from first install to contributing patches.
        </p>
        <a
          href={wikiUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackExternalLink(wikiUrl, "docs-wiki-overview")}
          className="inline-flex items-center gap-2 text-xs text-amber hover:text-amber-dim transition-colors"
        >
          <BookIcon />
          View full wiki on GitHub →
        </a>
      </motion.div>

      {/* Docs grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sections.map((section, sectionIdx) => (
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
                <li key={item.slug}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackDocsClick(section.title, item.label)}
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
    </>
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
