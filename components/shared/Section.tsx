import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
  id?: string;
}

export function Section({
  children,
  title,
  subtitle,
  action,
  className = "",
  id,
}: SectionProps) {
  return (
    <section id={id} className={`py-12 md:py-16 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {(title || subtitle || action) && (
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              {title && (
                <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-2 max-w-2xl text-base text-muted">{subtitle}</p>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
