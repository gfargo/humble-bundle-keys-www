"use client";

import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";
import { trackTerminalDemo, trackSectionView } from "@/lib/analytics";
const TERMINAL_LINES = [
  { text: "$ humble-bundle-keys --browser-claim -v", type: "command" as const, delay: 0 },
  { text: "", type: "blank" as const, delay: 800 },
  { text: "▸ Logging in via saved session...", type: "info" as const, delay: 1200 },
  { text: "✓ Authenticated as gamer@example.com", type: "success" as const, delay: 2000 },
  { text: "", type: "blank" as const, delay: 2200 },
  { text: "▸ Fetching orders (247 found)...", type: "info" as const, delay: 2800 },
  { text: "▸ Revealing pre-allocated keys...", type: "info" as const, delay: 3600 },
  { text: "", type: "blank" as const, delay: 4000 },
  { text: "  AAAAA-BBBBB-CCCCC  Like a Dragon Gaiden         steam", type: "key" as const, delay: 4400 },
  { text: "  DDDDD-EEEEE-FFFFF  Hollow Knight: Silksong      steam", type: "key" as const, delay: 4800 },
  { text: "  GGGGG-HHHHH-IIIII  Celeste                      steam", type: "key" as const, delay: 5200 },
  { text: "  JJJJJ-KKKKK-LLLLL  Hades II                     steam", type: "key" as const, delay: 5600 },
  { text: "  MMMMM-NNNNN-OOOOO  Balatro                      steam", type: "key" as const, delay: 6000 },
  { text: "", type: "blank" as const, delay: 6200 },
  { text: "▸ Claiming Humble Choice (May 2026)...", type: "info" as const, delay: 6600 },
  { text: "  ✓ Claimed: Elden Ring: Nightreign", type: "success" as const, delay: 7200 },
  { text: "  ✓ Claimed: Metaphor: ReFantazio", type: "success" as const, delay: 7800 },
  { text: "", type: "blank" as const, delay: 8200 },
  { text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", type: "divider" as const, delay: 8600 },
  { text: "  Keys extracted: 1,247  |  Revealed: 38  |  Choice claimed: 12", type: "summary" as const, delay: 9000 },
  { text: "  Written to: ./humble-bundle-keys.csv", type: "summary" as const, delay: 9400 },
  { text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", type: "divider" as const, delay: 9800 },
];

export function TerminalDemo() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const trackedStart = useRef(false);
  const trackedComplete = useRef(false);

  useEffect(() => {
    if (!hasStarted) return;

    if (!trackedStart.current) {
      trackTerminalDemo("started");
      trackSectionView("terminal-demo");
      trackedStart.current = true;
    }

    const timers: NodeJS.Timeout[] = [];
    TERMINAL_LINES.forEach((line, i) => {
      const timer = setTimeout(() => {
        setVisibleLines(i + 1);
        if (i === TERMINAL_LINES.length - 1 && !trackedComplete.current) {
          trackTerminalDemo("completed");
          trackedComplete.current = true;
        }
      }, line.delay);
      timers.push(timer);
    });

    return () => timers.forEach(clearTimeout);
  }, [hasStarted]);

  return (
    <section className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          onViewportEnter={() => setHasStarted(true)}
          className="relative"
        >
          {/* Terminal window chrome */}
          <div className="rounded-xl border border-border-bright overflow-hidden shadow-2xl shadow-black/50">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-elevated border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="ml-3 text-xs text-dim font-mono">
                humble-bundle-keys — bash
              </span>
            </div>

            {/* Terminal body */}
            <div className="bg-background p-6 min-h-[420px] font-mono text-xs md:text-sm leading-6 overflow-hidden noise-bg">
              <div className="relative z-10">
                {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
                  <TerminalLine key={i} line={line} index={i} />
                ))}
                {visibleLines < TERMINAL_LINES.length && (
                  <span className="inline-block w-2 h-4 bg-amber cursor-blink" />
                )}
              </div>
            </div>
          </div>

          {/* Glow effect behind terminal */}
          <div
            className="absolute -inset-4 rounded-2xl bg-amber/5 blur-xl -z-10"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}

function TerminalLine({ line, index }: { line: (typeof TERMINAL_LINES)[number]; index: number }) {
  if (line.type === "blank") return <div className="h-4" />;

  const colorMap = {
    command: "text-amber glow-amber",
    info: "text-muted",
    success: "text-green glow-green",
    key: "text-foreground",
    divider: "text-dim",
    summary: "text-amber-dim",
  };

  return (
    <div
      className={`key-reveal ${colorMap[line.type]}`}
      style={{ animationDelay: `${index * 20}ms` }}
    >
      {line.text}
    </div>
  );
}
