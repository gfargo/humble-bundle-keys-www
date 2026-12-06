"use client";

import { useEffect } from "react";
import { trackSectionView } from "@/lib/analytics";

/**
 * Brings each [data-reveal] element in once as it enters the viewport, and
 * records a section view for each [data-track] section. Content is hidden
 * only under html.js, so a page without script shows everything.
 */
export function Reveal() {
  useEffect(() => {
    const show = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            show.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => show.observe(el));

    const seen = new Set<string>();
    const track = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const name = (entry.target as HTMLElement).dataset.track;
          if (entry.isIntersecting && name && !seen.has(name)) {
            seen.add(name);
            trackSectionView(name);
            track.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25 }
    );
    document.querySelectorAll("[data-track]").forEach((el) => track.observe(el));

    return () => {
      show.disconnect();
      track.disconnect();
    };
  }, []);

  return null;
}
