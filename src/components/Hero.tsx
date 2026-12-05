import stats from "@/data/stats.json";
import { KeySlot } from "./KeySlot";

/**
 * The headline across two fields. Stone above, blueprint blue below; the
 * headline is set twice and each copy is clipped to its own field, so the
 * type changes ink where it crosses the seam. A real key sits inside the
 * sentence, revealing itself.
 */
export function Hero() {
  const version = stats.pypi?.version;

  return (
    <section id="top" className="hero on-blue" data-chapter="blue" aria-labelledby="hero-title">
      <div className="hero-top" data-chapter="stone" />
      <KeySlot card />

      <h1 id="hero-title" className="hero-head">
        <span className="hero-copy hero-copy--top">
          Every key<span className="sr-only">.</span>
          <KeySlot />
          <br />
          One CSV.
        </span>
        <span className="hero-copy hero-copy--deep" aria-hidden="true">
          Every key
          <KeySlot still />
          <br />
          One CSV.
        </span>
      </h1>

      <div className="hero-sub text-center text-pale">
        <p className="text-[length:var(--step-lead)] leading-snug">
          A free command-line tool that copies every game key in your Humble Bundle library
          into one spreadsheet, and warns you before unrevealed keys expire.
        </p>
        <p className="mt-4 text-pale-muted">
          {version ? `Version ${version}` : "The latest version"}{" "}works with Humble&apos;s
          redesigned library.{" "}
          <a href="#install" className="link text-pale">
            Install it
          </a>
        </p>
      </div>
    </section>
  );
}
