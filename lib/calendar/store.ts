"use client";

import { useMemo, useState } from "react";
import type { EventStatus, EventType, Priority, UniFlowEvent } from "./types";
import { MOCK_EVENTS } from "./mock";

export type CalendarFilters = {
  q: string;
  types: Set<EventType>;
  statuses: Set<EventStatus>;
  priorities: Set<Priority>;
  courseIds: Set<string>;
};

const defaultFilters: CalendarFilters = {
  q: "",
  types: new Set(),
  statuses: new Set(),
  priorities: new Set(),
  courseIds: new Set(),
};

const includes = (hay?: string, q?: string) =>
  (hay ?? "").toLowerCase().includes((q ?? "").toLowerCase());

export function useCalendarModel() {
  const [events, setEvents] = useState<UniFlowEvent[]>(MOCK_EVENTS);
  const [filters, setFilters] = useState<CalendarFilters>(defaultFilters);

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();

    return events.filter((e) => {
      if (q) {
        const okQ =
          includes(e.title, q) ||
          includes(e.courseName, q) ||
          includes(e.notes, q);
        if (!okQ) return false;
      }

      if (filters.types.size && !filters.types.has(e.type)) return false;
      if (filters.statuses.size && !filters.statuses.has(e.status)) return false;
      if (filters.priorities.size && !filters.priorities.has(e.priority)) return false;

      if (filters.courseIds.size) {
        const cid = e.courseId ?? "";
        if (!filters.courseIds.has(cid)) return false;
      }

      return true;
    });
  }, [events, filters]);

  const upsertEvent = (ev: UniFlowEvent) => {
    setEvents((prev) => {
      const i = prev.findIndex((x) => x.id === ev.id);
      if (i === -1) return [ev, ...prev];
      const next = prev.slice();
      next[i] = ev;
      return next;
    });
  };

  const deleteEvent = (id: string) => setEvents((prev) => prev.filter((e) => e.id !== id));

  const toggleDone = (id: string) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === id
          ? { ...e, status: e.status === "done" ? "planned" : "done", updatedAt: new Date().toISOString() }
          : e
      )
    );
  };

  return { events, filtered, filters, setFilters, upsertEvent, deleteEvent, toggleDone };
}
