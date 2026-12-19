import type { ReactNode } from "react";

interface SectionHeaderBoxProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

/**
 * Khối tiêu đề có màu nền nhấn nhẹ, biểu tượng và thanh viền trái giúp nhận biết rõ từng khu vực trên trang chủ.
 */
export function SectionHeaderBox({
  title,
  subtitle,
  icon,
  action,
  className = "",
}: SectionHeaderBoxProps) {
  return (
    <div
      className={`mb-6 flex flex-col gap-3 rounded-2xl border border-primary-border border-l-4 border-l-primary bg-gradient-to-r from-primary-light via-primary-light/65 to-surface px-5 py-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 ${className}`}
    >
      <div className="flex items-start gap-3.5 sm:items-center">
        {icon && (
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-xs"
          >
            {icon}
          </span>
        )}
        <div>
          <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 max-w-2xl text-sm text-muted">{subtitle}</p>
          )}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
