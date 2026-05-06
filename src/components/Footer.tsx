import stats from "@/data/stats.json";

export function Footer() {
  const version = stats.pypi?.version;
  const downloads = stats.pypi?.downloads;
  const stars = stats.github?.stars;

  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <span className="text-amber font-bold text-sm glow-amber">$</span>
            <span className="text-foreground font-medium text-sm">
              humble-bundle-keys
            </span>
            {version && (
              <span className="text-[10px] text-dim px-1.5 py-0.5 rounded border border-border bg-surface">
                v{version}
              </span>
            )}
          </div>
          <p className="text-dim text-xs">
            Not affiliated with or endorsed by Humble Bundle.
          </p>
        </div>

        {/* Stats badges */}
        {(downloads || stars != null) && (
          <div className="flex items-center gap-4 text-[10px] text-dim">
            {stars != null && stars > 0 && (
              <span className="flex items-center gap-1">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="text-amber/60">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                {stars} stars
              </span>
            )}
            {downloads != null && downloads > 0 && (
              <span className="flex items-center gap-1">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green/60">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {Number(downloads).toLocaleString()}/month
              </span>
            )}
          </div>
        )}

        <div className="flex items-center gap-6 text-xs text-muted">
          <a
            href="https://github.com/gfargo/humble-bundle-keys"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://pypi.org/project/humble-bundle-keys/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber transition-colors"
          >
            PyPI
          </a>
          <a
            href="https://github.com/gfargo/humble-bundle-keys/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber transition-colors"
          >
            Issues
          </a>
          <a
            href="https://github.com/gfargo/humble-bundle-keys/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber transition-colors"
          >
            MIT License
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-border/50 text-center">
        <p className="text-dim text-[10px] font-mono leading-relaxed max-w-lg mx-auto">
          This tool automates browser actions you could perform yourself.
          Automated access may be against Humble&apos;s Terms of Service — use at your own risk.
          Never redeems keys outside humblebundle.com.
        </p>
      </div>
    </footer>
  );
}
