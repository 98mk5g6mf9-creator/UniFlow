"use client";

import { useEffect, useMemo, useState } from "react";
import type { GeneratedCalendarDay } from "../../lib/calendar-planner";
import { cn } from "../../lib/utils";
import CalendarViewToggle, { type CalendarViewMode } from "./CalendarViewToggle";

type CalendarEmptyState = {
  actionLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  onAction: () => void;
};

export type CalendarEvent = {
  date: string;
  title: string;
  description?: string;
  tone?: "exam" | "deadline" | "milestone" | "study";
};

type CalendarPreviewCardProps = {
  view: CalendarViewMode;
  onViewChange: (value: CalendarViewMode) => void;
  referenceDate: Date;
  examDate?: string;
  examLabel?: string;
  plannedDays?: GeneratedCalendarDay[];
  events?: CalendarEvent[];
  emptyState?: CalendarEmptyState;
  eyebrow?: string;
};

const weekdayLabels = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];

function normalizeDate(date: Date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

function parseDate(value?: string) {
  if (!value) {
    return null;
  }
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? null : normalizeDate(date);
}

function toDateKey(date: Date) {
  return normalizeDate(date).toISOString().slice(0, 10);
}

function addDays(date: Date, amount: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return normalizeDate(next);
}

function addWeeks(date: Date, amount: number) {
  return addDays(date, amount * 7);
}

function addMonths(date: Date, amount: number) {
  const next = new Date(date);
  next.setMonth(next.getMonth() + amount, 1);
  return normalizeDate(next);
}

function startOfWeek(date: Date) {
  const next = normalizeDate(date);
  const day = next.getDay();
  const offset = day === 0 ? -6 : 1 - day;
  next.setDate(next.getDate() + offset);
  return next;
}

function endOfWeek(date: Date) {
  return addDays(startOfWeek(date), 6);
}

function startOfMonth(date: Date) {
  return normalizeDate(new Date(date.getFullYear(), date.getMonth(), 1));
}

function isSameDay(first: Date, second: Date) {
  return toDateKey(first) === toDateKey(second);
}

function formatMonthLabel(date: Date) {
  return date.toLocaleDateString("it-IT", {
    month: "long",
    year: "numeric",
  });
}

function formatDayLabel(date: Date) {
  return date.toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatWeekLabel(date: Date) {
  const start = startOfWeek(date);
  const end = endOfWeek(date);
  const sharedMonth = start.getMonth() === end.getMonth();
  const sharedYear = start.getFullYear() === end.getFullYear();
  const endMonthYear = end.toLocaleDateString("it-IT", {
    month: "long",
    year: "numeric",
  });

  if (sharedMonth && sharedYear) {
    return `${start.getDate()}-${end.getDate()} ${endMonthYear}`;
  }

  const startLabel = start.toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
  });
  const endLabel = end.toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return `${startLabel} - ${endLabel}`;
}

function getPeriodLabel(view: CalendarViewMode, date: Date) {
  if (view === "month") {
    return formatMonthLabel(date);
  }
  if (view === "week") {
    return formatWeekLabel(date);
  }
  return formatDayLabel(date);
}

function buildMonthGrid(date: Date) {
  const monthStart = startOfMonth(date);
  const gridStart = startOfWeek(monthStart);
  return Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
}

function moveAnchorDate(view: CalendarViewMode, date: Date, direction: -1 | 1) {
  if (view === "month") {
    return addMonths(date, direction);
  }
  if (view === "week") {
    return addWeeks(date, direction);
  }
  return addDays(date, direction);
}

export default function CalendarPreviewCard({
  view,
  onViewChange,
  referenceDate,
  examDate,
  examLabel = "Esame",
  plannedDays = [],
  events = [],
  emptyState,
  eyebrow = "Vista piano",
}: CalendarPreviewCardProps) {
  const [anchorDate, setAnchorDate] = useState(() => normalizeDate(referenceDate));

  useEffect(() => {
    setAnchorDate(normalizeDate(referenceDate));
  }, [referenceDate]);

  const examDay = useMemo(() => parseDate(examDate), [examDate]);
  const today = useMemo(() => normalizeDate(new Date()), []);
  const plannedDaysMap = useMemo(
    () =>
      new Map(
        plannedDays.map((day) => [
          day.date,
          {
            focus: day.focus,
            slots: day.slots,
          },
        ])
      ),
    [plannedDays]
  );
  const eventsMap = useMemo(() => {
    const next = new Map<string, CalendarEvent[]>();

    events.forEach((event) => {
      const current = next.get(event.date) ?? [];
      current.push(event);
      next.set(event.date, current);
    });

    return next;
  }, [events]);

  const hasContent = plannedDays.length > 0 || examDay !== null || events.length > 0;
  const periodLabel = getPeriodLabel(view, anchorDate);
  const weekDays = useMemo(
    () => Array.from({ length: 7 }, (_, index) => addDays(startOfWeek(anchorDate), index)),
    [anchorDate]
  );
  const monthDays = useMemo(() => buildMonthGrid(anchorDate), [anchorDate]);
  const dayKey = toDateKey(anchorDate);
  const activeDayPlan = plannedDaysMap.get(dayKey);
  const activeDayEvents = eventsMap.get(dayKey) ?? [];

  const renderDayBadge = (date: Date, isCurrentPeriod = true) => {
    const dateKey = toDateKey(date);
    const dayEvents = eventsMap.get(dateKey) ?? [];
    const hasExam =
      (examDay ? isSameDay(date, examDay) : false) ||
      dayEvents.some((event) => event.tone === "exam");
    const hasPlan = plannedDaysMap.has(dateKey);
    const hasEvent = dayEvents.length > 0;
    const isToday = isSameDay(date, today);

    return (
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium",
            isToday
              ? "bg-accent text-paper"
              : isCurrentPeriod
                ? "bg-paper text-ink"
                : "bg-paper/60 text-muted"
          )}
        >
          {date.getDate()}
        </span>
        {(hasExam || hasPlan || hasEvent) && (
          <div className="flex items-center gap-2">
            {hasExam ? <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> : null}
            {hasPlan ? <span className="h-2 w-2 rounded-full bg-accent/70" /> : null}
            {hasEvent && !hasExam ? (
              <span className="h-2 w-2 rounded-full bg-amber-500/80" />
            ) : null}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 px-6 py-6 md:px-8 md:py-7">
      <div className="flex flex-col gap-4 border-b border-ink/8 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
            {eyebrow}
          </p>
          <CalendarViewToggle value={view} onChange={onViewChange} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              aria-label="Periodo precedente"
              onClick={() => setAnchorDate((current) => moveAnchorDate(view, current, -1))}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-paper text-lg text-ink transition hover:border-accent hover:text-accent"
            >
              &#8592;
            </button>
            <button
              type="button"
              aria-label="Periodo successivo"
              onClick={() => setAnchorDate((current) => moveAnchorDate(view, current, 1))}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-paper text-lg text-ink transition hover:border-accent hover:text-accent"
            >
              &#8594;
            </button>
          </div>
          <p className="text-base font-semibold capitalize text-ink md:text-lg">{periodLabel}</p>
          <button
            type="button"
            onClick={() => setAnchorDate(today)}
            className="inline-flex rounded-full border border-ink/10 bg-paper px-4 py-2 text-sm font-medium text-ink transition hover:border-accent hover:text-accent"
          >
            Oggi
          </button>
        </div>
      </div>

      {view === "month" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-7 gap-2">
            {weekdayLabels.map((label) => (
              <p
                key={label}
                className="px-2 text-center text-[11px] uppercase tracking-[0.2em] text-muted"
              >
                {label}
              </p>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {monthDays.map((date) => {
              const isCurrentMonth = date.getMonth() === anchorDate.getMonth();
              const dateKey = toDateKey(date);
              const hasPlan = plannedDaysMap.has(dateKey);
              const dayEvents = eventsMap.get(dateKey) ?? [];
              const hasExam =
                (examDay ? isSameDay(date, examDay) : false) ||
                dayEvents.some((event) => event.tone === "exam");
              const visibleEvents = dayEvents.slice(0, 2);

              return (
                <div
                  key={dateKey}
                  className={cn(
                    "min-h-24 rounded-[24px] border px-3 py-3 transition",
                    isCurrentMonth
                      ? "border-ink/10 bg-surface-strong/78"
                      : "border-ink/6 bg-paper/45"
                  )}
                >
                  {renderDayBadge(date, isCurrentMonth)}
                  <div className="mt-4 space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {hasExam ? (
                        <span className="rounded-full bg-red-50 px-2 py-1 text-[11px] font-medium text-red-600">
                          Esame
                        </span>
                      ) : null}
                      {hasPlan ? (
                        <span className="rounded-full bg-accent/10 px-2 py-1 text-[11px] font-medium text-accent">
                          Focus
                        </span>
                      ) : null}
                      {visibleEvents.slice(0, 1).map((event) => (
                        <span
                          key={`${dateKey}-${event.title}`}
                          className="rounded-full bg-paper px-2 py-1 text-[11px] font-medium text-muted"
                        >
                          {event.title}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {view === "week" ? (
        <div className="grid gap-3 md:grid-cols-7">
          {weekDays.map((date) => {
            const dateKey = toDateKey(date);
            const plan = plannedDaysMap.get(dateKey);
            const dayEvents = eventsMap.get(dateKey) ?? [];
            const hasExam =
              (examDay ? isSameDay(date, examDay) : false) ||
              dayEvents.some((event) => event.tone === "exam");

            return (
              <div
                key={dateKey}
                className={cn(
                  "min-h-52 rounded-[24px] border px-3 py-3",
                  isSameDay(date, today)
                    ? "border-accent/20 bg-accent/[0.06]"
                    : "border-ink/10 bg-surface-strong/80"
                )}
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                  {weekdayLabels[(date.getDay() + 6) % 7]}
                </p>
                <div className="mt-3">{renderDayBadge(date)}</div>
                <div className="mt-4 space-y-2">
                  {plan?.focus ? (
                    <p className="text-xs leading-5 text-ink">{plan.focus}</p>
                  ) : (
                    <p className="text-xs leading-5 text-muted">Nessun focus definito</p>
                  )}
                  <div className="space-y-2">
                    {plan?.slots.slice(0, 2).map((slot) => (
                      <div
                        key={`${dateKey}-${slot.time}`}
                        className="rounded-[18px] border border-ink/8 bg-paper/80 px-3 py-2"
                      >
                        <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                          {slot.time}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-ink">{slot.title}</p>
                      </div>
                    ))}
                    {hasExam ? (
                      <div className="rounded-[18px] border border-red-200 bg-red-50 px-3 py-2">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-red-600">
                          Esame
                        </p>
                        <p className="mt-1 text-xs leading-5 text-ink">{examLabel}</p>
                      </div>
                    ) : null}
                    {dayEvents.slice(0, 1).map((event) => (
                      <div
                        key={`${dateKey}-${event.title}`}
                        className="rounded-[18px] border border-ink/8 bg-paper/80 px-3 py-2"
                      >
                        <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                          Checkpoint
                        </p>
                        <p className="mt-1 text-xs leading-5 text-ink">{event.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      {view === "day" ? (
        <div className="rounded-[28px] border border-ink/10 bg-surface-strong/85 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/8 pb-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Giorno attivo</p>
              <p className="mt-2 text-2xl font-semibold text-ink capitalize">
                {formatDayLabel(anchorDate)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {renderDayBadge(anchorDate)}
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {examDay && isSameDay(anchorDate, examDay) ? (
              <div className="rounded-[24px] border border-red-200 bg-red-50 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.2em] text-red-600">Esame</p>
                <p className="mt-2 text-sm font-semibold text-ink">{examLabel}</p>
              </div>
            ) : null}

            {activeDayEvents.map((event) => (
              <div
                key={`${dayKey}-${event.title}`}
                className="rounded-[24px] border border-ink/10 bg-paper/80 px-4 py-3"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  {event.tone === "exam"
                    ? "Esame"
                    : event.tone === "deadline"
                      ? "Scadenza"
                      : event.tone === "milestone"
                        ? "Milestone"
                        : "Evento"}
                </p>
                <p className="mt-1 text-sm font-medium text-ink">{event.title}</p>
                {event.description ? (
                  <p className="mt-1 text-sm leading-6 text-muted">{event.description}</p>
                ) : null}
              </div>
            ))}

            {activeDayPlan?.slots.length ? (
              activeDayPlan.slots.map((slot) => (
                <div
                  key={`${dayKey}-${slot.time}`}
                  className="rounded-[24px] border border-ink/10 bg-paper/80 px-4 py-3"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">{slot.time}</p>
                  <p className="mt-1 text-sm font-medium text-ink">{slot.title}</p>
                </div>
              ))
            ) : (
              <div className="rounded-[24px] border border-dashed border-ink/10 bg-paper/60 px-4 py-4">
                <p className="text-sm leading-6 text-muted">
                  Nessun blocco pianificato per questo giorno.
                </p>
              </div>
            )}

            {activeDayPlan?.focus ? (
              <div className="rounded-[24px] border border-ink/10 bg-paper/80 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Focus</p>
                <p className="mt-2 text-sm leading-6 text-ink">{activeDayPlan.focus}</p>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {!hasContent && emptyState ? (
        <div className="rounded-[28px] border border-dashed border-ink/10 bg-paper/60 px-5 py-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
            {emptyState.eyebrow}
          </p>
          <h3 className="mt-3 text-xl font-semibold text-ink">{emptyState.title}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            {emptyState.description}
          </p>
          <button
            type="button"
            onClick={emptyState.onAction}
            className="mt-5 inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-accent-strong"
          >
            {emptyState.actionLabel}
          </button>
        </div>
      ) : null}
    </div>
  );
}
