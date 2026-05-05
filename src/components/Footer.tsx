export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <span className="text-amber font-bold text-sm glow-amber">$</span>
            <span className="text-foreground font-medium text-sm">
              humble-bundle-keys
            </span>
          </div>
          <p className="text-dim text-xs">
            Not affiliated with or endorsed by Humble Bundle.
          </p>
        </div>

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
