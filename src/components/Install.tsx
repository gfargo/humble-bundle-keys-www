"use client";

import { useState } from "react";
import { trackInstallCopy, trackInstallTabSwitch, type InstallMethod as Method } from "@/lib/analytics";

const METHODS: { id: Method; label: string; commands: string[] }[] = [
  { id: "uv", label: "uv", commands: ["uv tool install humble-bundle-keys"] },
  { id: "pip", label: "pip", commands: ["pip install humble-bundle-keys"] },
  { id: "pipx", label: "pipx", commands: ["pipx install humble-bundle-keys"] },
];

/**
 * The close, with the page's colours flipped: ink becomes the ground. The
 * hero's line returns with the deadline in it, and the install command
 * sit on the baseline with one button that copies them.
 */
export function Install() {
  const [active, setActive] = useState<Method>("uv");
  const [copied, setCopied] = useState(false);
  const current = METHODS.find((m) => m.id === active)!;

  const copy = async () => {
    try {
      await navigator.clipboard?.writeText(current.commands.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard refused: the commands are on screen to select by hand.
    }
    trackInstallCopy(active, "install");
  };

  return (
    <section
      id="install"
      data-chapter="dark"
      data-track="install"
      className="on-dark frame flex min-h-[90svh] flex-col justify-between gap-16 bg-ink pt-[calc(var(--header-h)+96px)] pb-10 text-pale"
      aria-labelledby="install-title"
    >
      <h2 id="install-title" data-reveal className="display text-[length:var(--step-display)] leading-[0.9]">
        Every key,
        <br />
        before expiry.
      </h2>

      <div className="grid grid-cols-12 items-end gap-x-6 gap-y-8">
        <div data-reveal className="col-span-12 md:col-span-7 lg:col-span-6">
          <p className="max-w-[44ch] text-[length:var(--step-lead)] leading-snug">
            Free and open source under the MIT licence. Needs Python 3.10 or newer, and drives the
            Chrome or Edge you already have (with neither, run{" "}
            <code className="term text-[0.8em]">playwright install chromium</code> once). Start with{" "}
            <code className="term text-[0.8em]">--dry-run -v</code> for a preview that changes nothing.
            Rather not use a terminal?{" "}
            <a
              href="#desktop"
              data-event="cta_click"
              data-event-location="install"
              data-event-variant="desktop-app"
              className="link"
            >
              Get the desktop app
            </a>
            .
          </p>

          <div className="mt-8 flex gap-6" role="group" aria-label="Package manager">
            {METHODS.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={active === m.id}
                onClick={() => {
                  setActive(m.id);
                  trackInstallTabSwitch(m.id);
                }}
                className={`min-h-11 underline-offset-[6px] transition-colors ${
                  active === m.id
                    ? "font-medium text-pale underline decoration-2"
                    : "text-pale-muted hover:text-pale"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <pre className="term mt-3 overflow-hidden whitespace-pre-wrap break-words bg-[#34332b] p-5 text-[0.875rem] text-pale">
            {current.commands.map((c) => (
              <span key={c} className="block">
                <span className="select-none text-pale-muted">$ </span>
                {c}
              </span>
            ))}
          </pre>
        </div>

        <div data-reveal style={{ ["--i" as string]: 1 }} className="col-span-12 md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-10">
          <button type="button" onClick={copy} className="btn h-14 w-full text-[length:var(--step-body)]">
            {copied ? "Copied to clipboard" : "Copy install command"}
          </button>
          <p className="sr-only" aria-live="polite">
            {copied ? "Install command copied" : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
