import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}

export function Card({ children, className = "", hoverable = false }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-border bg-surface p-6 shadow-xs ${
        hoverable
          ? "transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-border hover:shadow-md"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
