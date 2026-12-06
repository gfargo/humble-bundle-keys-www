import { track } from "@vercel/analytics";

/**
 * Custom event names for tracking user engagement on the landing page.
 *
 * These events help understand:
 * - Which CTAs drive installs
 * - How far users scroll / which sections they engage with
 * - What install method is most popular
 * - Whether docs links are useful
 */

export type DesktopPlatform = "macos" | "windows" | "linux";

export type AnalyticsEvent =
  | { name: "cta_click"; properties: { location: string; variant: string } }
  | { name: "install_copy"; properties: { method: "uv" | "pip" | "pipx"; location: string } }
  | { name: "install_tab_switch"; properties: { method: "uv" | "pip" | "pipx" } }
  | { name: "docs_link_click"; properties: { section: string; page: string } }
  | { name: "external_link_click"; properties: { href: string; label: string } }
  | { name: "section_view"; properties: { section: string } }
  | { name: "desktop_download"; properties: { platform: DesktopPlatform } }
  | { name: "terminal_demo_started"; properties?: Record<string, never> }
  | { name: "terminal_demo_completed"; properties?: Record<string, never> };

/**
 * Type-safe wrapper around Vercel Analytics track().
 * Provides autocomplete for event names and enforces correct property shapes.
 */
export function trackEvent<T extends AnalyticsEvent>(
  event: T["name"],
  properties?: T["properties"]
) {
  track(event, properties);
}

/**
 * Track a CTA button click.
 */
export function trackCTA(location: string, variant: string) {
  trackEvent<Extract<AnalyticsEvent, { name: "cta_click" }>>("cta_click", {
    location,
    variant,
  });
}

/**
 * Track when a user copies an install command.
 */
export function trackInstallCopy(method: "uv" | "pip" | "pipx", location: string) {
  trackEvent<Extract<AnalyticsEvent, { name: "install_copy" }>>("install_copy", {
    method,
    location,
  });
}

/**
 * Track install tab switches to understand preferred package managers.
 */
export function trackInstallTabSwitch(method: "uv" | "pip" | "pipx") {
  trackEvent<Extract<AnalyticsEvent, { name: "install_tab_switch" }>>("install_tab_switch", {
    method,
  });
}

/**
 * Track docs/wiki link clicks.
 */
export function trackDocsClick(section: string, page: string) {
  trackEvent<Extract<AnalyticsEvent, { name: "docs_link_click" }>>("docs_link_click", {
    section,
    page,
  });
}

/**
 * Track external link clicks (GitHub, PyPI, etc).
 */
export function trackExternalLink(href: string, label: string) {
  trackEvent<Extract<AnalyticsEvent, { name: "external_link_click" }>>("external_link_click", {
    href,
    label,
  });
}

/**
 * Track section visibility (scroll depth engagement).
 */
export function trackSectionView(section: string) {
  trackEvent<Extract<AnalyticsEvent, { name: "section_view" }>>("section_view", {
    section,
  });
}

/**
 * Track terminal demo engagement.
 */
export function trackTerminalDemo(event: "started" | "completed") {
  track(event === "started" ? "terminal_demo_started" : "terminal_demo_completed");
}

/**
 * Track a desktop app download click, by platform.
 */
export function trackDownload(platform: DesktopPlatform) {
  trackEvent<Extract<AnalyticsEvent, { name: "desktop_download" }>>("desktop_download", {
    platform,
  });
}
