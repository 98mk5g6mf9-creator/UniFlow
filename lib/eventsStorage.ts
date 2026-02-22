export type StudyEvent = {
  id: string;
  title: string;
  date: string;
  start: string;
  durationMin: number;

  kind: "study" | "exam" | "deadline";

  notes?: string;
  createdAt: number;
  updatedAt: number;
};

const KEY = "uniflow_events_v1";

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function loadEvents(): StudyEvent[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(KEY);
  return safeParse<StudyEvent[]>(raw, []);
}

export function saveEvents(events: StudyEvent[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(events));
}

export function upsertEvent(event: StudyEvent) {
  const events = loadEvents();
  const idx = events.findIndex(e => e.id === event.id);
  const next = [...events];
  if (idx >= 0) next[idx] = event;
  else next.unshift(event);
  saveEvents(next);
  return next;
}

export function deleteEvent(id: string) {
  const events = loadEvents().filter(e => e.id !== id);
  saveEvents(events);
  return events;
}
