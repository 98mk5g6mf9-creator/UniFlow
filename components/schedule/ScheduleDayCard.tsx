import type { ReactNode } from "react";

type ScheduleSlot = {
  time: string;
  title: string;
};

interface ScheduleDayCardProps {
  footer?: ReactNode;
  focus: string;
  slots: ScheduleSlot[];
  title: string;
}

export default function ScheduleDayCard({
  footer,
  focus,
  slots,
  title,
}: ScheduleDayCardProps) {
  return (
    <div className="rounded-3xl border border-ink/10 bg-paper p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold text-ink">{title}</p>
        <p className="text-sm text-muted">{focus}</p>
      </div>
      <div className="mt-3 grid gap-2 md:grid-cols-3">
        {slots.map((slot) => (
          <div key={slot.time} className="rounded-2xl bg-surface px-3 py-2">
            <p className="text-xs text-muted">{slot.time}</p>
            <p className="text-sm font-semibold text-ink">{slot.title}</p>
          </div>
        ))}
      </div>
      {footer}
    </div>
  );
}
