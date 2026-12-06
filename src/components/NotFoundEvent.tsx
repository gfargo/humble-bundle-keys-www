"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/** Records which missing path a visitor reached (path only, no query string). */
export function NotFoundEvent() {
  useEffect(() => {
    trackEvent("not_found", { path: window.location.pathname });
  }, []);
  return null;
}
