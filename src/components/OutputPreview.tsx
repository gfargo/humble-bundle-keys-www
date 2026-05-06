import { AnimateIn } from "./AnimateIn";

const SAMPLE_ROWS = [
  {
    game_title: "Like a Dragon Gaiden",
    platform: "steam",
    key: "AAAAA-BBBBB-CCCCC",
    bundle_name: "December 2025 Humble Choice",
    os_support: "Windows",
  },
  {
    game_title: "Hollow Knight: Silksong",
    platform: "steam",
    key: "DDDDD-EEEEE-FFFFF",
    bundle_name: "March 2026 Humble Choice",
    os_support: "Windows, Mac, Linux",
  },
  {
    game_title: "Celeste",
    platform: "steam",
    key: "GGGGG-HHHHH-IIIII",
    bundle_name: "Indie Gems Bundle",
    os_support: "Windows, Mac, Linux",
  },
  {
    game_title: "Hades II",
    platform: "steam",
    key: "JJJJJ-KKKKK-LLLLL",
    bundle_name: "May 2026 Humble Choice",
    os_support: "Windows",
  },
  {
    game_title: "Balatro",
    platform: "steam",
    key: "MMMMM-NNNNN-OOOOO",
    bundle_name: "Card Games Bundle",
    os_support: "Windows, Mac",
  },
  {
    game_title: "Metaphor: ReFantazio",
    platform: "steam",
    key: "PPPPP-QQQQQ-RRRRR",
    bundle_name: "April 2026 Humble Choice",
    os_support: "Windows",
  },
];

const COLUMNS = ["game_title", "platform", "key", "bundle_name", "os_support"] as const;

const COLUMN_LABELS: Record<(typeof COLUMNS)[number], string> = {
  game_title: "Game Title",
  platform: "Platform",
  key: "Key",
  bundle_name: "Bundle",
  os_support: "OS",
};

export function OutputPreview() {
  return (
    <section id="output" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimateIn trackSection="output" className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
            What you get
          </h2>
          <p className="text-muted text-sm max-w-lg mx-auto">
            A single CSV with one row per key. Sort by bundle, filter by platform,
            bulk-paste into Steam. Here&apos;s what it looks like:
          </p>
        </AnimateIn>

        <AnimateIn delay={150}>
          <div className="rounded-xl border border-border-bright overflow-hidden bg-surface/50">
            {/* File header bar */}
            <div className="flex items-center gap-3 px-5 py-3 border-b border-border bg-elevated/50">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <span className="text-xs text-muted font-mono">humble-bundle-keys.csv</span>
              <span className="ml-auto text-[10px] text-dim">
                {SAMPLE_ROWS.length} of 1,247 rows
              </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="border-b border-border">
                    {COLUMNS.map((col) => (
                      <th
                        key={col}
                        className="text-left px-4 py-3 text-amber/70 font-medium whitespace-nowrap"
                      >
                        {COLUMN_LABELS[col]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_ROWS.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b border-border/50 hover:bg-elevated/30 transition-colors"
                    >
                      <td className="px-4 py-2.5 text-foreground whitespace-nowrap">
                        {row.game_title}
                      </td>
                      <td className="px-4 py-2.5">
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-green/10 text-green text-[10px]">
                          {row.platform}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-amber-dim font-medium tracking-wider whitespace-nowrap">
                        {row.key}
                      </td>
                      <td className="px-4 py-2.5 text-muted whitespace-nowrap">
                        {row.bundle_name}
                      </td>
                      <td className="px-4 py-2.5 text-dim whitespace-nowrap">
                        {row.os_support}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer hint */}
            <div className="px-5 py-3 border-t border-border bg-elevated/30 flex items-center justify-between">
              <span className="text-[10px] text-dim">
                + 1,241 more rows...
              </span>
              <span className="text-[10px] text-dim">
                Also includes: bundle_date, redemption_deadline, redeemed_on_humble, humble_url
              </span>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
