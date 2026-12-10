"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import { Cmd, Dim, Ok, Terminal, Warn } from "./Terminal";

interface Stage {
  name: string;
  clause: string;
  note: ReactNode;
  fragment: ReactNode;
}

const STAGES: Stage[] = [
  {
    name: "Install",
    clause: "First, install it with uv or pip.",
    note: "Python 3.10 or newer. It drives the Chrome or Edge you already have; with neither, run playwright install chromium once. Or skip all this and use the desktop app.",
    fragment: (
      <>
        <Cmd>uv tool install humble-bundle-keys</Cmd>
        {"\n"}
        <Dim>Installed 1 executable: humble-bundle-keys</Dim>
      </>
    ),
  },
  {
    name: "Sign in",
    clause: "Then sign in to Humble once.",
    note: "A real browser window opens on Humble's own sign-in page. Two-factor works as usual; the session is saved for the next run.",
    fragment: (
      <>
        <Cmd>humble-bundle-keys</Cmd>
        {"\n"}
        <Dim>A browser window opens on auth.humblebundle.com.</Dim>
        {"\n"}
        <Dim>Sign in there, with 2FA if you use it.</Dim>
        {"\n\n"}
        <Ok>Signed in.</Ok> Session saved to{"\n"}~/.humble-bundle-keys/storage_state.json
      </>
    ),
  },
  {
    name: "Read",
    clause: "Next, read the whole library.",
    note: "Read-only: every key in the library lands in the CSV, and the run ends with the expiry warning.",
    fragment: (
      <>
        <Cmd>humble-bundle-keys --merge</Cmd>
        {"\n"}
        <Dim>Reading the redesigned library pages...</Dim>
        {"\n"}
        <Ok>Library path succeeded</Ok> — 1521 keys (1384 revealed){"\n\n"}
        <Warn>Unrevealed keys expiring within 30 days</Warn>
        {"\n2026-12-16     9  Pentiment\n2026-12-30    23  Like a Dragon Gaiden"}
      </>
    ),
  },
  {
    name: "Reveal",
    clause: "Last, reveal the months that need it.",
    note: "One Choice month per run, named the way the URL names it: may-2025, december-2019.",
    fragment: (
      <>
        <Cmd>humble-bundle-keys --browser-claim --membership-only may-2025</Cmd>
        {"\n"}
        <Dim>Found 8 item(s) for May 2025 Humble Choice</Dim>
        {"\n\n"}
        {"Keys revealed this run   2\n"}
        {"Keys already revealed    6\n"}
        <Ok>CSV:</Ok> ~/humble-bundle-keys.csv
      </>
    ),
  },
];

/**
 * Two fields and one slider that drives both: the stage as a clause on the
 * left, the terminal in that state on the right. Arrow keys work; nothing
 * depends on scroll.
 */
export function Stages() {
  const [i, setI] = useState(0);
  const stage = STAGES[i];
  const pct = (i / (STAGES.length - 1)) * 100;
  const via = useRef<"button" | "slider" | null>(null);

  // Sent once the reader settles on a stage, so dragging the slider across
  // all four counts once, for where it stopped.
  useEffect(() => {
    if (!via.current) return;
    const how = via.current;
    const t = setTimeout(() => trackEvent("stage_view", { stage: STAGES[i].name, via: how }), 700);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section
      id="how-it-works"
      data-chapter="stone"
      data-track="how-it-works"
      className="relative grid min-h-[88svh] grid-cols-1 md:grid-cols-2"
      aria-labelledby="stage-title"
    >
      {/* Fragment field: first on a phone */}
      <div className="on-blue order-1 flex min-h-[46svh] items-center justify-center bg-accent px-[var(--margin)] pt-[calc(var(--header-h)+24px)] pb-10 md:order-2 md:min-h-0 md:pb-32">
        <div key={i} className="swap w-full max-w-[28rem]">
          <Terminal label={`Terminal at the ${stage.name} stage`}>{stage.fragment}</Terminal>
        </div>
      </div>

      {/* Clause field */}
      <div className="order-3 bg-bg px-[var(--margin)] pt-8 pb-16 md:order-1 md:pt-[calc(var(--header-h)+64px)] md:pb-36">
        <h2
          id="stage-title"
          key={stage.clause}
          className="display swap max-w-[16ch] text-[length:var(--step-head)]"
          aria-live="polite"
        >
          {stage.clause}
        </h2>
        <p className="mt-6 max-w-[38ch]">{stage.note}</p>
      </div>

      {/* The slider crosses both fields */}
      <div className="order-2 bg-accent px-[var(--margin)] pb-6 md:absolute md:inset-x-0 md:bottom-0 md:bg-transparent md:pb-10">
        <div className="relative">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 bg-pale-muted md:bg-surface" />
          <div
            className="pointer-events-none absolute left-0 top-1/2 h-2 -translate-y-1/2 bg-ink transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          />
          <input
            type="range"
            min={0}
            max={STAGES.length - 1}
            step={1}
            value={i}
            onChange={(e) => {
              via.current = "slider";
              setI(Number(e.target.value));
            }}
            aria-label="Stage"
            aria-valuetext={stage.name}
            className="stage-range"
          />
        </div>
        <ol className="mt-2 grid grid-cols-2 gap-y-1 md:grid-cols-4">
          {STAGES.map((s, k) => (
            <li key={s.name} className={k % 2 ? "text-right md:text-left" : ""}>
              <button
                type="button"
                onClick={() => {
                  via.current = "button";
                  setI(k);
                }}
                className={`min-h-11 text-[length:var(--step-body)] transition-colors ${tone(k, k === i)}`}
                aria-current={k === i ? "step" : undefined}
              >
                {s.name}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Stage names sit on stone (left half) or blue (right half, and on phones). */
function tone(k: number, current: boolean) {
  const phone = current ? "text-pale font-medium" : "text-pale/75 hover:text-pale";
  const onStone = current ? "md:text-ink" : "md:text-ink/65 md:hover:text-ink";
  const onBlue = current ? "md:text-pale" : "md:text-pale/75 md:hover:text-pale";
  return `${phone} ${k < 2 ? onStone : onBlue}`;
}
