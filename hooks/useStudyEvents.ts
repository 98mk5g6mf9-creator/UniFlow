"use client";

import { useEffect, useMemo, useState } from "react";
import { StudyEvent, loadEvents, saveEvents } from "@/lib/eventsStorage";

function uid() {
  return crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

export function useStudyEvents() {
  const [events, setEvents] = useState<StudyEvent[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initial = loadEvents();
    setEvents(initial);
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    saveEvents(events);
  }, [events, isReady]);

  const actions = useMemo(() => {
    return {
      create(input: Omit<StudyEvent, "id" | "createdAt" | "updatedAt">) {
        const now = Date.now();
        const e: StudyEvent = {
          ...input,
        kind: input.kind ?? "study",
          id: uid(),
          createdAt: now,
          updatedAt: now,
        };
        setEvents(prev => [e, ...prev]);
        return e;
      },

      update(id: string, patch: Partial<Omit<StudyEvent, "id" | "createdAt">>) {
        setEvents(prev =>
          prev.map(e =>
            e.id === id ? { ...e, ...patch, updatedAt: Date.now() } : e
          )
        );
      },

      remove(id: string) {
        setEvents(prev => prev.filter(e => e.id !== id));
      },
    };
  }, [isReady]);

  return { events, isReady, ...actions };
}
