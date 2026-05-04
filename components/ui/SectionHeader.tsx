import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  eyebrow?: string;
  description?: ReactNode;
}

export default function SectionHeader({
  title,
  eyebrow,
  description,
}: SectionHeaderProps) {
  return (
    <div className="space-y-3">
      {eyebrow ? (
        <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl leading-tight text-ink md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-[15px] leading-7 text-muted">{description}</p>
      ) : null}
    </div>
  );
}
