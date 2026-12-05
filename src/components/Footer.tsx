"use client";

import stats from "@/data/stats.json";
import { trackExternalLink } from "@/lib/analytics";

const REPO = "https://github.com/gfargo/humble-bundle-keys";

const LINKS = [
  { href: REPO, label: "GitHub" },
  { href: "https://pypi.org/project/humble-bundle-keys/", label: "PyPI" },
  { href: `${REPO}/issues`, label: "Issues" },
  { href: `${REPO}/blob/main/CHANGELOG.md`, label: "Changelog" },
  { href: `${REPO}/blob/main/LICENSE`, label: "MIT licence" },
];

/** The name returns at full width, on the blue field, as the way in. */
export function Footer() {
  const version = stats.pypi?.version;
  const downloads = stats.pypi?.downloads;
  const stars = stats.github?.stars;
  const facts = [
    version && `Version ${version}`,
    downloads ? `${Number(downloads).toLocaleString("en-US")} downloads last month` : null,
    stars ? `${stars} ${stars === 1 ? "star" : "stars"} on GitHub` : null,
  ].filter(Boolean);

  return (
    <footer
      data-chapter="blue"
      className="on-blue frame flex min-h-[90svh] flex-col justify-between gap-24 bg-accent pt-[calc(var(--header-h)+32px)] pb-8 text-pale"
    >
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 flex flex-col gap-2 md:col-span-7">
          <p>{facts.join(" · ")}</p>
          <p className="max-w-[56ch] text-pale-muted">
            Not affiliated with or endorsed by Humble Bundle. It automates browser actions you could
            do yourself; automated access may be against Humble&apos;s Terms of Service, so use it at
            your own risk.
          </p>
        </div>
        <p className="col-span-12 md:col-span-3 md:col-start-10 md:text-right">
          <a href="#top" className="link">
            Back to the top
          </a>
        </p>
      </div>

      <div>
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackExternalLink(REPO, "footer-name")}
          className="display block text-[9.4vw] leading-[0.9] tracking-[-0.05em] sm:text-[length:var(--step-display)] transition-colors hover:text-deep"
        >
          humble-bundle-keys
        </a>

        <div className="mt-10 grid gap-4 text-[length:var(--step-small)] md:grid-cols-3">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackExternalLink(l.href, `footer-${l.label}`)}
                  className="link"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="md:text-center">
            Made by{" "}
            <a href="https://github.com/gfargo" target="_blank" rel="noopener noreferrer" className="link">
              gfargo
            </a>
          </p>
          <p className="md:text-right">Python 3.10+ on Windows, macOS and Linux</p>
        </div>
      </div>
    </footer>
  );
}
