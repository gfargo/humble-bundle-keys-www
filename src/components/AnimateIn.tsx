"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { trackSectionView } from "@/lib/analytics";

interface AnimateInProps {
  children: ReactNode;
  className?: string;
  /** Delay in ms before the animation triggers after becoming visible */
  delay?: number;
  /** Optional section name to track when it enters viewport */
  trackSection?: string;
  /** HTML tag to render */
  as?: "div" | "section";
}

/**
 * Lightweight intersection-observer-based reveal animation.
 * Uses pure CSS animations instead of shipping the Motion library.
 * ~1KB vs ~30KB for motion/react for simple fade-in-up effects.
 */
export function AnimateIn({
  children,
  className = "",
  delay = 0,
  trackSection,
  as: Tag = "div",
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const tracked = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (trackSection && !tracked.current) {
            trackSectionView(trackSection);
            tracked.current = true;
          }
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "-50px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [trackSection]);

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
