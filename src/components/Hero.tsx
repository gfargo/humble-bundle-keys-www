import stats from "@/data/stats.json";
import { KeySlot } from "./KeySlot";

/**
 * The sentence is the layout: one line across the screen, with a real key
 * set into it where the word space would be, revealing itself. On a phone
 * the line stacks: word, key, word.
 */
export function Hero() {
  const version = stats.pypi?.version;

  return (
    <section id="top" className="hero frame bg-bg" data-chapter="stone" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-line display">
        <span className="hero-word">Every key</span>
        <span className="sr-only">, </span>
        <KeySlot />
        <span className="hero-word">one CSV.</span>
      </h1>

      <div className="hero-foot">
        <p className="col-span-12 max-w-[46ch] text-[length:var(--step-lead)] leading-snug md:col-span-7 lg:col-span-5 lg:col-start-6">
          A free desktop app and command-line tool that copies every game key in your Humble Bundle library into one
          spreadsheet, and warns you before unrevealed keys expire.{" "}
          <span className="text-muted">
            {version ? `Version ${version}` : "The latest version"}{" "}works with Humble&apos;s
            redesigned library.
          </span>
        </p>
        <div className="col-span-12 md:col-span-5 md:justify-self-end lg:col-span-2 lg:col-start-11">
          <a
            href="#desktop"
            data-event="cta_click"
            data-event-location="hero"
            data-event-variant="desktop-app"
            className="btn h-14 w-full md:w-auto"
          >
            Get the app
          </a>
          <a
            href="#install"
            data-event="cta_click"
            data-event-location="hero"
            data-event-variant="command-line"
            className="link mt-3 block whitespace-nowrap text-center md:text-right"
          >
            or use the command line
          </a>
        </div>
      </div>
    </section>
  );
}
