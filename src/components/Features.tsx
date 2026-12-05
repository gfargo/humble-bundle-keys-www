import type { ReactNode } from "react";
import { Cmd, Dim, Ok, Terminal, Warn } from "./Terminal";

interface Row {
  title: string;
  body: ReactNode;
  width: string;
  fragment: ReactNode;
  label: string;
}

const code = (s: string) => <code className="term bg-bg/70 px-1">{s}</code>;

const ROWS: Row[] = [
  {
    title: "Your whole library in one request",
    body: (
      <>
        Humble moved the library to a new site in November 2026 and retired the old order API. A
        plain run now reads <em>/home/library</em> directly: 1,521 entries in about ten seconds on
        a real account, without revealing or changing anything.
      </>
    ),
    width: "lg:w-[min(100%,30rem)]",
    label: "Terminal output of a plain run on the redesigned site",
    fragment: (
      <>
        <Cmd>humble-bundle-keys --merge</Cmd>
        {"\n"}
        <Warn>API path unavailable (order API answered 404).</Warn>
        {"\n"}
        <Dim>Reading the redesigned library pages...</Dim>
        {"\n"}
        <Ok>Library path succeeded</Ok> — 1521 keys (1384 revealed){"\n\n"}
        {"Rows written            1521\n"}
        {"Keys already revealed   1384\n"}
        {"Errors                     0\n"}
        <Ok>CSV:</Ok> ~/humble-bundle-keys.csv
      </>
    ),
  },
  {
    title: "A warning before keys expire",
    body: (
      <>
        Recent Choice games have to be revealed by a deadline, roughly six to twelve months after
        the month. After that the library says &ldquo;Key expired&rdquo; and the key is gone. Every
        run ends by listing unrevealed keys due within 30 days, soonest first. Change the window
        with {code("--expiring-within DAYS")}.
      </>
    ),
    width: "lg:w-[min(100%,36rem)]",
    label: "The expiry warning printed after a run",
    fragment: (
      <>
        <Warn>Unrevealed keys expiring within 30 days</Warn>
        {"\n"}
        <Dim>{"Deadline    Days  Game"}</Dim>
        {"\n2026-12-14     9  Pentiment\n"}
        {"2026-12-28    23  Like a Dragon Gaiden\n"}
        {"2027-01-01    27  Return of the Obra Dinn\n\n"}
        <Warn>
          Reveal these on Humble before the deadline, or run --browser-claim --membership-only
          &lt;month&gt; for each month.
        </Warn>
        {"\n"}
        <Dim>2 key(s) passed their deadline before being revealed (key_status=expired in the CSV).</Dim>
      </>
    ),
  },
  {
    title: "A status on every row",
    body: (
      <>
        The new {code("key_status")} column says <em>revealed</em>, <em>unrevealed</em> or{" "}
        <em>expired</em>, so the keys that need you sort to the top. {code("--merge")} matches rows
        on the key itself, so an older CSV keeps its 1,231 keys instead of doubling to 1,943 when
        every link changed in the redesign.
      </>
    ),
    width: "lg:w-[min(100%,26rem)]",
    label: "Three rows of the CSV showing the key_status column",
    fragment: (
      <>
        <Dim>game_title, deadline, key_status</Dim>
        {"\n"}Cocoon, , <Ok>revealed</Ok>
        {"\n"}Pentiment, 2026-12-14, <Warn>unrevealed</Warn>
        {"\n"}Dredge, 2025-10-24, <Dim>expired</Dim>
      </>
    ),
  },
  {
    title: "A month revealed while you watch",
    body: (
      <>
        {code("--browser-claim --membership-only may-2025")} opens that month in a real browser
        window, clicks Reveal on each unrevealed key that has not expired, and writes the keys into
        the same CSV. Every era&apos;s month names work, back to Humble Monthly.
      </>
    ),
    width: "lg:w-[min(100%,32rem)]",
    label: "Terminal output of revealing one Choice month",
    fragment: (
      <>
        <Cmd>humble-bundle-keys --browser-claim --membership-only may-2025</Cmd>
        {"\n"}
        <Dim>Found 8 item(s) for May 2025 Humble Choice</Dim>
        {"\n\n"}
        {"Rows written             8\n"}
        {"Keys revealed this run   2\n"}
        {"Keys already revealed    6\n"}
        <Ok>CSV:</Ok> ~/humble-bundle-keys.csv
      </>
    ),
  },
  {
    title: "It stays on humblebundle.com",
    body: (
      <>
        It never signs in to Steam or any other store, never stores your password, never buys and
        never gifts. You sign in to Humble once in a real browser window (2FA works) and the session
        is reused. {code("--dry-run")} walks everything and changes nothing.
      </>
    ),
    width: "lg:w-[min(100%,24rem)]",
    label: "Terminal output of a dry run",
    fragment: (
      <>
        <Cmd>humble-bundle-keys --dry-run -v</Cmd>
        {"\n"}
        <Dim>Pentiment: unrevealed (dry run, not revealing)</Dim>
        {"\n"}
        <Dim>Hades II: unrevealed (dry run, not revealing)</Dim>
      </>
    ),
  },
];

/**
 * Everything hangs from one axis at about a third of the width. Each benefit
 * row carries a crop of the tool's real output at the right margin, at
 * deliberately unequal sizes.
 */
export function Features() {
  return (
    <section
      id="features"
      data-chapter="surface"
      data-track="features"
      className="frame bg-surface pb-40"
      aria-labelledby="features-title"
    >
      <div className="grid min-h-[42svh] grid-cols-12 items-center pt-[calc(var(--header-h)+40px)]">
        <h2
          id="features-title"
          data-reveal
          className="display col-span-12 text-[length:var(--step-head)] md:col-span-8 md:col-start-5"
        >
          What one run gives you
        </h2>
      </div>

      <div className="mt-8 flex flex-col gap-24 md:gap-28">
        {ROWS.map((row, i) => (
          <article key={row.title} className="grid grid-cols-12 gap-x-6 gap-y-6">
            <div data-reveal className="col-span-12 md:col-span-8 md:col-start-5 lg:col-span-4">
              <h3 className="display text-[length:var(--step-lead)] leading-[1.05] tracking-[-0.02em]">{row.title}</h3>
              <p className="mt-4 max-w-[38ch]">{row.body}</p>
            </div>
            <div
              data-reveal
              style={{ ["--i" as string]: 1 }}
              className={`col-span-12 flex md:col-span-8 md:col-start-5 lg:col-span-4 lg:col-start-9 ${
                i % 2 ? "justify-start" : "justify-end"
              } lg:justify-end`}
            >
              <Terminal label={row.label} className={`w-full ${row.width} ${mobileWidth(i)} md:max-lg:w-[min(100%,36rem)]`}>
                {row.fragment}
              </Terminal>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function mobileWidth(i: number) {
  return ["", "max-md:w-[88%]", "max-md:w-[70%]", "", "max-md:w-[80%]"][i] ?? "";
}
