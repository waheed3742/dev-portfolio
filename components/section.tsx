import { ReactNode } from "react";
import clsx from "clsx";

export function Section({
  id,
  num,
  label,
  title,
  children,
  className,
}: {
  id?: string;
  num?: string;
  label?: string;
  title?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={clsx("border-t border-hairline scroll-mt-24", className)}
    >
      <div className="mx-auto max-w-container px-6 py-24 md:px-12 md:py-36">
        {(label || title) && (
          <header className="mb-20 grid gap-6 md:grid-cols-[200px_1fr] md:gap-16">
            {label && (
              <div className="flex items-baseline gap-3">
                {num && (
                  <span className="font-mono text-xs text-soft tabular-nums">
                    §{num}
                  </span>
                )}
                <span className="section-label">{label}</span>
              </div>
            )}
            {title && (
              <h2 className="fraunces-display text-h2 text-fg">{title}</h2>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
