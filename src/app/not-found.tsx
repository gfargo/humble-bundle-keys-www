import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-20" aria-hidden="true" />

      <div className="relative z-10 text-center max-w-lg">
        {/* Error code */}
        <div className="mb-8">
          <span className="font-display text-8xl md:text-9xl font-black text-amber/20">
            404
          </span>
        </div>

        {/* Terminal-style error message */}
        <div className="rounded-lg border border-border bg-surface/50 p-6 mb-8 text-left font-mono text-sm">
          <div className="flex items-center gap-2 mb-3 text-amber">
            <span>$</span>
            <span>humble-bundle-keys --find-page</span>
          </div>
          <div className="text-red-400 mb-2">
            Error: Page not found in library
          </div>
          <div className="text-muted text-xs">
            The page you&apos;re looking for doesn&apos;t exist, was moved, or was never
            allocated by Humble&apos;s backend.
          </div>
        </div>

        {/* Suggestions */}
        <div className="space-y-3 mb-8">
          <p className="text-muted text-sm">Try one of these instead:</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="px-5 py-2.5 bg-amber text-background font-bold text-sm rounded-md hover:shadow-[0_0_20px_var(--amber-glow)] transition-all"
            >
              Back to Home
            </Link>
            <a
              href="https://github.com/gfargo/humble-bundle-keys"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 border border-border-bright text-muted font-medium text-sm rounded-md hover:border-amber/50 hover:text-amber transition-all"
            >
              View on GitHub
            </a>
          </div>
        </div>

        {/* Hint */}
        <p className="text-dim text-xs font-mono">
          Hint: run{" "}
          <code className="px-1.5 py-0.5 rounded bg-surface border border-border text-amber-dim">
            humble-bundle-keys diagnose
          </code>{" "}
          if you think this is a bug.
        </p>
      </div>
    </div>
  );
}
