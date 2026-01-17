import { cn } from "../../lib/utils";
import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  className?: string;
}

export default function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-ink/10 bg-paper px-3 py-1 text-xs font-semibold text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
