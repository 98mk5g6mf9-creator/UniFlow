import type { ReactNode } from "react";

interface PreferenceFieldProps {
  children: ReactNode;
  description?: string;
  label: string;
}

export default function PreferenceField({
  children,
  description,
  label,
}: PreferenceFieldProps) {
  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <p className="text-sm font-semibold text-ink">{label}</p>
        {description ? (
          <p className="text-sm leading-6 text-muted">{description}</p>
        ) : null}
      </div>
      {children}
    </div>
  );
}
