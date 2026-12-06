"use client";

import { useEffect, useState } from "react";
import stats from "@/data/stats.json";
import { trackCTA, trackEvent } from "@/lib/analytics";

const NAV_ITEMS = [
  { href: "#desktop", label: "Desktop app" },
  { href: "#search", label: "Try it" },
  { href: "#features", label: "What you get" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#docs", label: "Docs" },
];

type Chapter = "stone" | "surface" | "blue" | "dark";

const CHAPTER_STYLE: Record<Chapter, { bg: string; fg: string; btnBg: string; btnFg: string }> = {
  stone: { bg: "var(--bg)", fg: "var(--ink)", btnBg: "var(--accent)", btnFg: "var(--accent-ink)" },
  surface: { bg: "var(--surface)", fg: "var(--ink)", btnBg: "var(--accent)", btnFg: "var(--accent-ink)" },
  blue: { bg: "var(--accent)", fg: "#ffffff", btnBg: "var(--pale)", btnFg: "var(--accent)" },
  dark: { bg: "var(--ink)", fg: "var(--pale)", btnBg: "var(--accent)", btnFg: "var(--accent-ink)" },
};

/**
 * A plain bar: wordmark, a few links, one action. It takes the colours of the
 * chapter passing beneath it, so the page's fields carry on under the header.
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [chapter, setChapter] = useState<Chapter>("stone");
  const version = stats.pypi?.version;

  useEffect(() => {
    let frame = 0;
    const probe = 32;
    const update = () => {
      frame = 0;
      const nodes = document.querySelectorAll<HTMLElement>("[data-chapter]");
      let current: Chapter = "stone";
      nodes.forEach((node) => {
        const r = node.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) current = node.dataset.chapter as Chapter;
      });
      setChapter(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const c = CHAPTER_STYLE[chapter];

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
      style={{ background: c.bg, color: c.fg }}
    >
      <div className="frame flex h-16 items-center justify-between gap-6">
        <a
          href="#top"
          data-event="nav_click"
          data-event-target="top"
          data-event-menu="desktop"
          className="whitespace-nowrap font-semibold tracking-tight"
        >
          humble-bundle-keys
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-event="nav_click"
              data-event-target={item.href.slice(1)}
              data-event-menu="desktop"
              className="navlink"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#install"
            onClick={() => trackCTA("nav", "install")}
            className="btn transition-colors duration-300"
            style={{ background: c.btnBg, color: c.btnFg }}
          >
            Install{version ? ` ${version}` : ""}
          </a>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            className="min-h-12 px-2 font-medium"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => {
              trackEvent("mobile_menu", { action: open ? "close" : "open" });
              setOpen(!open);
            }}
          >
            {open ? "Close" : "Menu"}
          </button>
          <a
            href="#install"
            onClick={() => trackCTA("nav-mobile", "install")}
            className="btn transition-colors duration-300"
            style={{ background: c.btnBg, color: c.btnFg }}
          >
            Install
          </a>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="frame flex flex-col pb-6 text-2xl font-medium lg:hidden"
          style={{ background: c.bg }}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-event="nav_click"
              data-event-target={item.href.slice(1)}
              data-event-menu="mobile"
              className="py-2"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
