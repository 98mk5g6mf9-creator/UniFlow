"use client";

import { cn } from "../../lib/utils";

export type CalendarViewMode = "month" | "week" | "day";

const viewOptions: Array<{ id: CalendarViewMode; label: string }> = [
  { id: "week", label: "Settimana" },
  { id: "day", label: "Giorno" },
  { id: "month", label: "Mese" },
];

type CalendarViewToggleProps = {
  value: CalendarViewMode;
  onChange: (value: CalendarViewMode) => void;
};

export default function CalendarViewToggle({
  value,
  onChange,
}: CalendarViewToggleProps) {
  return (
    <div className="inline-flex rounded-full border border-ink/8 bg-paper/80 p-1">
      {viewOptions.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option.id)}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium transition",
            value === option.id
              ? "bg-accent text-paper shadow-sm"
              : "text-muted hover:bg-surface hover:text-ink"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
