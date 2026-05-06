"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { trackInstallCopy, trackInstallTabSwitch, trackSectionView } from "@/lib/analytics";
const installMethods = [
  {
    id: "uv",
    label: "uv (recommended)",
    commands: ["uv tool install humble-bundle-keys", "playwright install chromium"],
  },
  {
    id: "pip",
    label: "pip",
    commands: ["pip install humble-bundle-keys", "playwright install chromium"],
  },
  {
    id: "pipx",
    label: "pipx",
    commands: ["pipx install humble-bundle-keys", "playwright install chromium"],
  },
];

export function Install() {
  const [active, setActive] = useState("uv");
  const [copied, setCopied] = useState(false);

  const current = installMethods.find((m) => m.id === active)!;

  const handleCopy = () => {
    const text = current.commands.join("\n");
    navigator.clipboard?.writeText(text);
    trackInstallCopy(active as "uv" | "pip" | "pipx", "install-section");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="install" className="relative py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onViewportEnter={() => trackSectionView("install")}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
            Ready to extract?
          </h2>
          <p className="text-muted text-sm max-w-md mx-auto">
            Requires Python 3.10+ and Chromium. Two commands and you&apos;re running.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-xl border border-border-bright overflow-hidden bg-surface"
        >
          {/* Tabs */}
          <div className="flex border-b border-border">
            {installMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => {
                  setActive(method.id);
                  trackInstallTabSwitch(method.id as "uv" | "pip" | "pipx");
                }}
                className={`px-5 py-3 text-xs font-medium transition-colors ${
                  active === method.id
                    ? "text-amber border-b-2 border-amber bg-elevated/50"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {method.label}
              </button>
            ))}
          </div>

          {/* Code block */}
          <div className="relative p-6 font-mono text-sm">
            {current.commands.map((cmd, i) => (
              <div key={i} className="flex items-center gap-2 leading-8">
                <span className="text-amber select-none">$</span>
                <span className="text-foreground">{cmd}</span>
              </div>
            ))}

            {/* Copy button */}
            <button
              onClick={handleCopy}
              className="absolute top-4 right-4 px-3 py-1.5 rounded-md border border-border text-xs text-muted hover:text-amber hover:border-amber/50 transition-all"
              aria-label="Copy commands"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </motion.div>

        {/* First run hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="text-dim text-xs">
            First run? Use{" "}
            <code className="px-1.5 py-0.5 rounded bg-surface border border-border text-amber-dim">
              --dry-run -v
            </code>{" "}
            for a safe read-only preview before anything mutates.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
