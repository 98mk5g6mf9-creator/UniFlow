import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type ScheduleSlot = {
  time: string;
  title: string;
};

interface ScheduleSlotListProps {
  itemClassName?: string;
  layout?: "detail-left" | "time-left";
  meta?: (slot: ScheduleSlot) => ReactNode;
  slots: ScheduleSlot[];
  stacked?: boolean;
}

export default function ScheduleSlotList({
  itemClassName,
  layout = "detail-left",
  meta,
  slots,
  stacked = false,
}: ScheduleSlotListProps) {
  return (
    <div className={cn("space-y-3", stacked && "space-y-4")}>
      {slots.map((slot) => (
        <div
          key={slot.time}
          className={cn(
            "flex items-center justify-between",
            !stacked && "rounded-2xl bg-paper px-4 py-3",
            itemClassName
          )}
        >
          {layout === "time-left" ? (
            <>
              <p className="text-sm text-muted">{slot.time}</p>
              <p className="text-sm font-semibold text-ink">{slot.title}</p>
            </>
          ) : (
            <div>
              <p className="text-sm font-semibold text-ink">{slot.title}</p>
              <p className="text-xs text-muted">{slot.time}</p>
            </div>
          )}
          {meta ? meta(slot) : null}
        </div>
      ))}
    </div>
  );
}
