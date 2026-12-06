import Link from "next/link";
import { NotFoundEvent } from "@/components/NotFoundEvent";

export default function NotFound() {
  return (
    <main
      id="main"
      data-location="not-found"
      className="frame flex min-h-svh flex-col justify-between gap-16 bg-accent py-10 text-pale on-blue"
    >
      <p className="font-semibold">humble-bundle-keys</p>
      <div>
        <h1 className="display text-[length:var(--step-display)] leading-[0.9]">
          No key here.
        </h1>
        <p className="mt-8 max-w-[44ch] text-[length:var(--step-lead)] leading-snug">
          This page does not exist or has moved. The tool, the install commands and the docs are all
          on the front page.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <Link
          href="/"
          data-event="cta_click"
          data-event-variant="home"
          className="btn bg-pale! text-accent! hover:bg-white!">
          Back to the front page
        </Link>
        <a
          href="https://github.com/gfargo/humble-bundle-keys"
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          The project on GitHub
        </a>
      </div>
      <NotFoundEvent />
    </main>
  );
}
