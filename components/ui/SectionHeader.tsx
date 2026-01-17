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
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl text-ink md:text-4xl">{title}</h2>
      {description ? (
        <p className="max-w-2xl text-base text-muted">{description}</p>
      ) : null}
    </div>
  );
}
