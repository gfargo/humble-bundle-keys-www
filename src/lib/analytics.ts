import { track } from "@vercel/analytics";

/**
 * Every custom event the site sends to Vercel Web Analytics, in one place.
 *
 * Vercel's limits shape this: custom events need a Pro (or Enterprise) plan,
 * values must be flat (string, number, boolean or null) and at most 255
 * characters, and Pro keeps only two custom properties per event. So every
 * event here has at most two properties; `location` is always the page
 * section (or header / footer) the action happened in.
 *
 * Clicks are mostly declarative: put `data-event="cta_click"` and
 * `data-event-<prop>="…"` on any element and <Tracker> sends it, which keeps
 * server components server components. External links send `outbound_click`
 * without any markup. See ANALYTICS.md for the full catalogue.
 */

export type DesktopPlatform = "macos" | "windows" | "linux";
export type InstallMethod = "uv" | "pip" | "pipx";

type Props = Record<string, string | number | boolean | null>;

export interface Events {
  /** A call to action: hero, nav, install section, 404 page. */
  cta_click: { location: string; variant: string };
  /** A header link to a section of the page. */
  nav_click: { target: string; menu: "desktop" | "mobile" };
  /** The phone menu opened or closed. */
  mobile_menu: { action: "open" | "close" };
  /** A download card in the desktop app section. */
  desktop_download: { platform: DesktopPlatform; location: string };
  /** The install section's copy button. */
  install_copy: { method: InstallMethod; location: string };
  /** The install section's package manager tabs. */
  install_tab_switch: { method: InstallMethod };
  /** Text copied by hand (select + copy): a command, terminal output, or prose. */
  text_copy: { location: string; kind: "command" | "terminal" | "text" };
  /** A wiki page from the docs section. */
  docs_link_click: { section: string; page: string };
  /** Any link off the site, with host and path (no query string). */
  outbound_click: { url: string; location: string };
  /** A search typed into the sample-CSV box, sent once typing pauses. */
  sample_search: { query: string; results: number };
  /** One of the "Try another" examples under the sample search. */
  sample_search_example: { example: string };
  /** A stage of "How it works", once the reader settles on it. */
  stage_view: { stage: string; via: "button" | "slider" };
  /** A [data-track] section, the first time a quarter of it is on screen. */
  section_view: { section: string };
  /** How far down the page a visitor got: 25, 50, 75, 100. */
  scroll_depth: { percent: number };
  /** Seconds spent with the page visible: 30, 60, 120, 300. */
  engaged: { seconds: number };
  /** A visit to a page that doesn't exist. */
  not_found: { path: string };
}

export type EventName = keyof Events;

const MAX = 255;

/**
 * <Analytics> sets up window.va in an effect, and effects of the page's own
 * components run first, so an event sent on mount (not_found, a section
 * already on screen) would be dropped. This is the library's own queue stub:
 * the script replays window.vaq once it loads.
 */
function ensureQueue() {
  if (typeof window === "undefined" || window.va) return;
  window.va = (event, properties) => {
    (window.vaq ??= []).push([event, properties]);
  };
}

function clean(props?: Props): Props | undefined {
  if (!props) return undefined;
  const out: Props = {};
  for (const [k, v] of Object.entries(props)) {
    out[k] = typeof v === "string" ? v.slice(0, MAX) : v;
  }
  return out;
}

/** Type-safe track(): the name picks the property shape. */
export function trackEvent<N extends EventName>(name: N, properties: Events[N]) {
  ensureQueue();
  track(name, clean(properties as unknown as Props));
}

/** For <Tracker>: a name and properties read from data attributes. */
export function trackRaw(name: string, properties?: Props) {
  ensureQueue();
  track(name, clean(properties));
}

/** `https://github.com/a/b?x=1#y` → `github.com/a/b`. */
export function urlLabel(href: string): string {
  try {
    const u = new URL(href, window.location.href);
    return (u.host + u.pathname).replace(/\/$/, "");
  } catch {
    return href;
  }
}

export const trackCTA = (location: string, variant: string) =>
  trackEvent("cta_click", { location, variant });

export const trackInstallCopy = (method: InstallMethod, location: string) =>
  trackEvent("install_copy", { method, location });

export const trackInstallTabSwitch = (method: InstallMethod) =>
  trackEvent("install_tab_switch", { method });

export const trackDocsClick = (section: string, page: string) =>
  trackEvent("docs_link_click", { section, page });

export const trackSectionView = (section: string) => trackEvent("section_view", { section });

export const trackDownload = (platform: DesktopPlatform, location = "desktop") =>
  trackEvent("desktop_download", { platform, location });
