import { cn } from "../../lib/utils";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-ink/10 bg-surface-strong/92 p-6 shadow-soft",
        className
      )}
    >
      {children}
    </div>
  );
}
