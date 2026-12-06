"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { SAMPLE_ROWS, SEARCH_EXAMPLES, type SampleRow } from "@/data/sample";

function matches(row: SampleRow, q: string) {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  return [row.game_title, row.bundle_name, row.platform, row.key_status, row.key]
    .join(" ")
    .toLowerCase()
    .includes(needle);
}

function statusNote(row: SampleRow) {
  if (row.key_status === "revealed") return row.key;
  if (row.key_status === "expired") return "Expired before it was revealed";
  if (row.days_left != null) return `Reveal within ${row.days_left} days`;
  return "Not revealed yet";
}

/**
 * The section's headline is a search box over a sample of the CSV the tool
 * writes. Type a month, a game or a key_status and the rows answer.
 */
export function LibrarySearch() {
  const [q, setQ] = useState("unrevealed");
  const results = useMemo(() => SAMPLE_ROWS.filter((r) => matches(r, q)), [q]);
  const typed = useRef(false);

  // Typed searches are sent once typing pauses, not per keystroke. The box
  // searches a fixed sample, so the query (trimmed, lower-cased, 40 chars at
  // most) says what people expect to find in their own library.
  useEffect(() => {
    if (!typed.current) return;
    const query = q.trim().toLowerCase().slice(0, 40);
    if (!query) return;
    const t = setTimeout(() => {
      trackEvent("sample_search", { query, results: results.length });
    }, 1200);
    return () => clearTimeout(t);
  }, [q, results.length]);

  return (
    <section
      id="search"
      data-chapter="dark"
      data-track="search"
      className="on-dark frame flex min-h-[80svh] flex-col bg-ink pt-[calc(var(--header-h)+40px)] pb-16 text-pale"
    >
      <h2 data-reveal className="max-w-[34ch] text-[length:var(--step-lead)] font-medium leading-snug">
        <label htmlFor="library-q">
          Search a sample of the CSV it writes: a month, a game, or a key status.
        </label>
      </h2>

      <div data-ui data-reveal style={{ ["--i" as string]: 1 }} className="relative mt-6 flex items-baseline">
        <input
          id="library-q"
          type="search"
          value={q}
          onChange={(e) => {
            typed.current = true;
            setQ(e.target.value);
          }}
          spellCheck={false}
          autoComplete="off"
          className="display peer w-full normal-case min-w-0 bg-transparent p-0 text-[length:var(--step-display)] text-pale caret-[#8fb0ff] outline-none placeholder:text-pale-muted/60 [&::-webkit-search-cancel-button]:hidden"
          placeholder="Type here"
        />
      </div>

      <div
        data-ui
        data-reveal
        style={{ ["--i" as string]: 2 }}
        className="mt-12 grid gap-10 md:grid-cols-12"
      >
        <div className="md:col-span-7 lg:col-span-6">
          <p className="mb-3 text-pale-muted" aria-live="polite">
            {results.length === 0
              ? "No rows match. Humble's own library search would say the same."
              : `${results.length} of ${SAMPLE_ROWS.length} rows`}
          </p>
          <ul>
            {results.slice(0, 4).map((row) => (
              <li
                key={row.game_title}
                className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-0.5 bg-bg px-4 py-3 text-ink [&+&]:mt-1"
              >
                <span className="font-medium">{row.game_title}</span>
                <StatusMark status={row.key_status} />
                <span className="text-muted">{row.bundle_name}</span>
                <span
                  className={
                    row.key_status === "revealed"
                      ? "term self-center text-right text-ink"
                      : "self-center text-right text-[length:var(--step-small)] text-muted"
                  }
                >
                  {statusNote(row)}
                </span>
              </li>
            ))}
          </ul>
          {results.length > 4 && (
            <p className="mt-3 text-pale-muted">and {results.length - 4} more in the file</p>
          )}
        </div>

        <div className="flex flex-col justify-end gap-3 md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-10">
          <p className="text-pale-muted">Try another</p>
          <div className="flex flex-wrap gap-2 md:flex-col md:items-start md:gap-1">
            {SEARCH_EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => {
                  typed.current = false;
                  setQ(ex);
                  trackEvent("sample_search_example", { example: ex });
                }}
                className="min-h-11 bg-[#34332b] px-4 text-left text-[length:var(--step-body)] transition-colors hover:bg-pale hover:text-ink md:bg-transparent md:px-0 md:underline md:decoration-transparent md:underline-offset-4 md:hover:bg-transparent md:hover:text-pale md:hover:decoration-current"
                aria-pressed={q === ex}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatusMark({ status }: { status: SampleRow["key_status"] }) {
  const tone =
    status === "revealed"
      ? "bg-ink text-pale"
      : status === "unrevealed"
        ? "bg-accent text-accent-ink"
        : "bg-transparent text-muted";
  return (
    <span className={`self-start px-2 py-0.5 text-[length:var(--step-small)] font-medium ${tone}`}>
      {status}
    </span>
  );
}
