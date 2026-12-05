import type { ReactNode } from "react";

/**
 * A crop of the tool's real terminal output, at true size. The root carries
 * data-ui: it is a piece of the product, with the product's conventions.
 */
export function Terminal({
  children,
  label,
  className = "",
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <figure data-ui className={`bg-ink text-pale ${className}`}>
      <pre className="term overflow-hidden whitespace-pre-wrap break-words p-5 md:p-6">{children}</pre>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}

/** Colour roles inside terminal output, as the CLI's own `rich` styles. */
export const Dim = ({ children }: { children: ReactNode }) => (
  <span className="text-pale-muted">{children}</span>
);
export const Warn = ({ children }: { children: ReactNode }) => (
  <span className="text-[#f2c14e]">{children}</span>
);
export const Ok = ({ children }: { children: ReactNode }) => (
  <span className="text-[#8fd694]">{children}</span>
);
export const Cmd = ({ children }: { children: ReactNode }) => (
  <span className="text-pale">
    <span className="text-pale-muted select-none">$ </span>
    {children}
  </span>
);
