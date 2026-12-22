import wikiData from "@/data/wiki.json";
import { DocsLinks } from "./DocsLinks";

const FLAGS: [string, string][] = [
  ["--dry-run", "Read-only preview"],
  ["--merge", "Keep rows from the last CSV"],
  ["--scraper library", "Read the redesigned library"],
  ["--reveal-all", "Reveal every key, one by one"],
  ["--browser-claim", "Reveal one month, with:"],
  ["--membership-only MONTH", "The month, e.g. may-2025"],
  ["--expiring-within DAYS", "Warning window (default 30)"],
  ["--max-claims N", "Cap on reveals (default 100)"],
  ["-v / -vv", "More console detail"],
];

/**
 * A statement across the full width, the wiki's table of contents pushed
 * into the right-hand columns, and the CLI's own flag list on the left.
 */
export function Docs() {
  const { sections, wikiUrl } = wikiData;

  return (
    <section
      id="docs"
      data-chapter="stone"
      data-track="docs"
      className="frame bg-bg pt-[calc(var(--header-h)+120px)] pb-40"
      aria-labelledby="docs-title"
    >
      <h2
        id="docs-title"
        data-reveal
        className="display max-w-[22ch] text-[length:var(--step-head)] leading-[0.98] md:indent-[3vw]"
      >
        Everything else is in the wiki.
      </h2>

      <div className="mt-24 grid grid-cols-12 gap-x-6 gap-y-16">
        <div data-reveal className="col-span-12 self-start md:sticky md:top-[calc(var(--header-h)+32px)] md:col-span-5">
          <figure data-ui className="bg-ink p-5 text-pale md:p-6">
            <figcaption className="sr-only">Part of the output of humble-bundle-keys --help</figcaption>
            <pre className="term">
              <span className="select-none text-pale-muted">$ </span>humble-bundle-keys --help
            </pre>
            <dl className="term mt-2 grid grid-cols-1 gap-x-4 sm:grid-cols-[auto_1fr]">
              {FLAGS.map(([flag, what]) => (
                <div key={flag} className="contents">
                  <dt className="max-sm:mt-2"><code>{flag}</code></dt>
                  <dd className="text-pale-muted"><code>{what}</code></dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>

        <div className="col-span-12 md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
          {sections.length > 0 ? (
            <DocsLinks sections={sections} />
          ) : (
            <p>The wiki could not be loaded for this build.</p>
          )}
          <p data-reveal className="mt-12">
            <a href={wikiUrl} target="_blank" rel="noopener noreferrer" className="link font-medium">
              Open the wiki on GitHub
            </a>
            , or read{" "}
            <a
              href="https://github.com/gfargo/humble-bundle-keys/blob/main/CHANGELOG.md"
              target="_blank"
              rel="noopener noreferrer"
              className="link font-medium"
            >
              what changed in each release
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
