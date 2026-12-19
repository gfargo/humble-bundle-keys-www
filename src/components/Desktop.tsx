import Image from "next/image";
import type { DesktopPlatform } from "@/lib/analytics";

const RELEASES = "https://github.com/gfargo/humble-bundle-keys/releases/latest";

const PLATFORMS: { id: DesktopPlatform; name: string; arch: string; formats: string }[] = [
  { id: "macos", name: "macOS", arch: "Apple silicon · Intel", formats: ".dmg" },
  { id: "windows", name: "Windows", arch: "x64", formats: "Installer · portable .zip" },
  { id: "linux", name: "Linux", arch: "x64 · arm64", formats: "AppImage · .deb · .rpm" },
];

/**
 * The desktop app, on the blue field straight after the hero: the real window
 * (over the site's sample library) at full width, a second crop at an offset,
 * and one download per platform.
 */
export function Desktop() {
  return (
    <section
      id="desktop"
      data-chapter="blue"
      data-track="desktop"
      className="on-blue frame bg-accent pt-[calc(var(--header-h)+40px)] pb-24 text-pale"
      aria-labelledby="desktop-title"
    >
      <div className="grid grid-cols-12 items-end gap-x-6 gap-y-8">
        <h2
          id="desktop-title"
          data-reveal
          className="display col-span-12 text-[length:var(--step-head)] lg:col-span-7"
        >
          Now a desktop app.
          <br />
          No terminal.
        </h2>
        <p
          data-reveal
          style={{ ["--i" as string]: 1 }}
          className="col-span-12 max-w-[44ch] text-[length:var(--step-lead)] leading-snug md:col-span-8 lg:col-span-5"
        >
          Sign in, press <strong className="font-semibold">Export my keys</strong>, and every key in
          your library lands in a CSV you choose. Keys close to their reveal deadline sit on top.
        </p>
      </div>

      <figure data-reveal className="mt-14">
        <Image
          src="/desktop/app-main.png"
          width={1100}
          height={858}
          priority
          sizes="(min-width: 1024px) 75vw, 100vw"
          alt="The Humble Bundle Keys window after an export: 12 keys saved, Pentiment first in Expiring soon with its reveal deadline of 2026-12-16, Reveal key and Reveal month links on each row, and the whole library in a table with 6 revealed, 4 unrevealed and 2 expired."
          className="w-full border border-[#1b45b4] shadow-[0_30px_80px_-30px_rgba(10,20,60,0.6)] lg:w-[75%]"
        />
        <figcaption className="mt-3 text-[length:var(--step-small)] text-pale-muted">
          The window on the sample library from this page. Every key, with its status and reveal
          deadline.
        </figcaption>
      </figure>

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-10">
        <div data-reveal className="col-span-12 self-end md:col-span-6 lg:col-span-4">
          <ul className="flex flex-col gap-5">
            <li>
              <h3 className="display text-[length:var(--step-lead)] leading-none">Expiring soon</h3>
              <p className="mt-2 max-w-[40ch]">
                Unrevealed keys due in the next 7 to 365 days, soonest first.
              </p>
            </li>
            <li>
              <h3 className="display text-[length:var(--step-lead)] leading-none">The whole library</h3>
              <p className="mt-2 max-w-[40ch]">
                Search titles and bundles, sort any column, filter by status. Keys stay in the CSV and
                never show on screen.
              </p>
            </li>
            <li>
              <h3 className="display text-[length:var(--step-lead)] leading-none">Reveal one key</h3>
              <p className="mt-2 max-w-[40ch]">
                Every unrevealed key has a Reveal link. The app asks first, naming the game and its
                bundle, and says which copy when a bundle lists a game twice. Titles open their page
                on humblebundle.com (&uarr;).
              </p>
            </li>
            <li>
              <h3 className="display text-[length:var(--step-lead)] leading-none">
                Reveal a Choice month
              </h3>
              <p className="mt-2 max-w-[40ch]">
                Pick a month and the app first asks, naming the month and how many keys, with Keep
                hidden as the default. Only then does a browser window open and reveal what&apos;s
                left. A revealed key can&apos;t be hidden again.
              </p>
            </li>
            <li>
              <h3 className="display text-[length:var(--step-lead)] leading-none">
                Reveal everything
              </h3>
              <p className="mt-2 max-w-[40ch]">
                Reveal all unrevealed works through every bundle and month, soonest deadline first.
                Each key is saved to the CSV as it&apos;s revealed, so Stop keeps what&apos;s done.
              </p>
            </li>
          </ul>
        </div>
        <figure
          data-reveal
          style={{ ["--i" as string]: 1 }}
          className="col-span-12 md:col-span-6 lg:col-span-5 lg:col-start-8"
        >
          <Image
            src="/desktop/app-reveal-key.png"
            width={1100}
            height={858}
            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
            alt="The app asking Reveal Pentiment? The dialog names May 2025 Humble Choice, says Humble then counts the game as claimed and that a browser window opens for a few seconds, and has Keep hidden focused next to a blue Reveal key button."
            className="w-full border border-[#1b45b4] shadow-[0_30px_80px_-30px_rgba(10,20,60,0.6)]"
          />
          <figcaption className="mt-3 text-[length:var(--step-small)] text-pale-muted">
            The question before a single key is revealed. Keep hidden is the default.
          </figcaption>
        </figure>
      </div>

      <div className="mt-24 grid grid-cols-12 gap-x-6 gap-y-6">
        <h3 data-reveal className="display col-span-12 text-[length:var(--step-lead)] leading-none">
          Download
        </h3>
        {PLATFORMS.map((p, i) => (
          <a
            key={p.id}
            href={RELEASES}
            data-reveal
            style={{ ["--i" as string]: i }}
            data-event="desktop_download"
            data-event-platform={p.id}
            className="group col-span-12 flex min-h-28 flex-col justify-between gap-4 bg-pale p-5 text-accent transition-colors hover:bg-white md:col-span-4"
          >
            <span className="flex items-baseline justify-between gap-4">
              <span className="display text-[length:var(--step-head)] leading-none">{p.name}</span>
              <span aria-hidden className="text-2xl transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
            <span className="text-ink">
              {p.arch}
              <span className="block text-muted">{p.formats}</span>
            </span>
          </a>
        ))}
        <div data-reveal className="col-span-12 mt-4 grid grid-cols-12 gap-x-6 gap-y-4 text-pale-muted">
          <p className="col-span-12 max-w-[60ch] md:col-span-7">
            Free, and the same open-source code as the command line. It uses the Chrome or Edge you
            already have. These first builds aren&apos;t code-signed yet: on macOS, right-click the
            app and choose <em>Open</em>; on Windows, choose <em>More info</em>, then{" "}
            <em>Run anyway</em>.
          </p>
          <p className="col-span-12 md:col-span-5">
            Rather install it with Python? The same window comes with the <code className="term">gui</code>{" "}
            extra:
            <code className="term mt-2 block whitespace-pre-wrap bg-[#1b45b4] px-3 py-2 text-pale">
              {"uv tool install 'humble-bundle-keys[gui]'\nhumble-bundle-keys gui"}
            </code>
          </p>
        </div>
      </div>
    </section>
  );
}
