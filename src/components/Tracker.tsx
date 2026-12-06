"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent, trackRaw, urlLabel } from "@/lib/analytics";

const SCROLL_MARKS = [25, 50, 75, 100];
const ENGAGED_MARKS = [30, 60, 120, 300];
const COMMAND = /^\s*(\$\s*)?(humble-bundle-keys|uv|pip|pipx|playwright|python)\b/;

/** The page area an element sits in: its [data-track] section, header or footer. */
export function locationOf(el: Element | null): string {
  if (!el) return "page";
  const own = el.closest<HTMLElement>("[data-location]")?.dataset.location;
  if (own) return own;
  const section = el.closest<HTMLElement>("[data-track]")?.dataset.track;
  if (section) return section;
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  return "page";
}

/** `data-event-page-name="x"` → `{ pageName: "x" }`, at most two, plus location if room. */
function propsOf(el: HTMLElement) {
  const props: Record<string, string> = {};
  for (const [key, value] of Object.entries(el.dataset)) {
    if (key.startsWith("event") && key !== "event" && value != null) {
      const name = key.slice(5);
      props[name.charAt(0).toLowerCase() + name.slice(1)] = value;
    }
  }
  if (!("location" in props) && Object.keys(props).length < 2) props.location = locationOf(el);
  return props;
}

/**
 * One listener per kind of interaction, for the whole site:
 *
 * - clicks on any `[data-event]` element send that event with its
 *   `data-event-*` properties;
 * - clicks on links to another site send `outbound_click`;
 * - text copied by hand sends `text_copy` (commands vs terminal vs prose);
 * - `scroll_depth` at 25/50/75/100 % and `engaged` after 30 s, 1, 2 and 5 min
 *   with the tab visible, once each per page.
 */
export function Tracker() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const tagged = target?.closest<HTMLElement>("[data-event]");
      if (tagged?.dataset.event) {
        trackRaw(tagged.dataset.event, propsOf(tagged));
        return;
      }
      const link = target?.closest<HTMLAnchorElement>("a[href]");
      if (!link || !/^https?:$/.test(link.protocol) || link.host === window.location.host) return;
      trackEvent("outbound_click", { url: urlLabel(link.href), location: locationOf(link) });
    };

    const onCopy = () => {
      const selection = window.getSelection();
      const text = selection?.toString() ?? "";
      if (!text.trim() || !selection?.anchorNode) return;
      const node = selection.anchorNode;
      const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
      const inCode = !!el?.closest("pre, code");
      const kind = !inCode ? "text" : COMMAND.test(text) ? "command" : "terminal";
      trackEvent("text_copy", { location: locationOf(el), kind });
    };

    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("copy", onCopy);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("copy", onCopy);
    };
  }, []);

  useEffect(() => {
    const scrolled = new Set<number>();
    let frame = 0;
    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable < 200) return; // a page that barely scrolls says nothing
      const pct = ((window.scrollY + window.innerHeight) / doc.scrollHeight) * 100;
      for (const mark of SCROLL_MARKS) {
        if (pct >= mark - 1 && !scrolled.has(mark)) {
          scrolled.add(mark);
          trackEvent("scroll_depth", { percent: mark });
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    let visibleSeconds = 0;
    let next = 0;
    const tick = setInterval(() => {
      if (document.visibilityState !== "visible" || next >= ENGAGED_MARKS.length) return;
      visibleSeconds += 1;
      if (visibleSeconds >= ENGAGED_MARKS[next]) {
        trackEvent("engaged", { seconds: ENGAGED_MARKS[next] });
        next += 1;
      }
    }, 1000);

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      clearInterval(tick);
    };
  }, [pathname]);

  return null;
}
