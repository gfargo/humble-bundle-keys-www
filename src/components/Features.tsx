"use client";

import { motion } from "motion/react";
import { trackSectionView } from "@/lib/analytics";

const features = [
  {
    icon: "🔑",
    title: "Reveal Hidden Keys",
    description:
      "Automatically clicks Redeem on every pre-allocated but unrevealed key in your library. Same action a human would perform, just faster.",
    accent: "amber",
  },
  {
    icon: "📦",
    title: "Full Library Walk",
    description:
      "Hits Humble's private JSON API to enumerate every order you've ever made. Hundreds of bundles, one command.",
    accent: "green",
  },
  {
    icon: "🎮",
    title: "Choice Claiming",
    description:
      "Claims Humble Choice subscription games via API or browser-driven flows. Even handles legacy \"pick N of M\" months.",
    accent: "amber",
  },
  {
    icon: "📄",
    title: "Structured CSV",
    description:
      "One row per key with game title, platform, bundle name, deadline, and direct Humble URL. Sort, filter, bulk-paste into Steam.",
    accent: "green",
  },
  {
    icon: "🔒",
    title: "Safe by Design",
    description:
      "Never logs into Steam. Never makes purchases. Never gifts games. Never stores your password. Read-only preview with --dry-run.",
    accent: "amber",
  },
  {
    icon: "🔄",
    title: "Smart Merge",
    description:
      "Merge with existing CSVs from previous runs. Identity based on (URL, title, platform) — never loses keys across runs.",
    accent: "green",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onViewportEnter={() => trackSectionView("features")}
          className="text-center mb-20"
        >
          <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
            What it does
          </h2>
          <p className="text-muted text-sm max-w-md mx-auto">
            Three extraction modes, one unified output. Most users want all three.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative p-6 rounded-lg border border-border bg-surface/50 hover:border-border-bright hover:bg-elevated/50 transition-all duration-300"
            >
              {/* Hover glow */}
              <div
                className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  feature.accent === "amber"
                    ? "bg-amber/2"
                    : "bg-green/2"
                }`}
              />

              <div className="relative z-10">
                <div className="text-2xl mb-4">{feature.icon}</div>
                <h3
                  className={`font-bold text-sm mb-2 ${
                    feature.accent === "amber" ? "text-amber" : "text-green"
                  }`}
                >
                  {feature.title}
                </h3>
                <p className="text-muted text-xs leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
