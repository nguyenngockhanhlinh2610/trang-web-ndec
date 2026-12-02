import type { ReactNode } from "react";

type BadgeVariant = "primary" | "neutral" | "accent";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: "bg-primary-light text-primary border border-primary-border",
  neutral: "bg-surface-muted text-muted border border-border",
  accent: "bg-sky-50 text-accent border border-sky-200",
};

export function Badge({
  children,
  variant = "primary",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
