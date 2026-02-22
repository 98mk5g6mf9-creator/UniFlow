import type { UniFlowEvent } from "./types";

const now = new Date();
const iso = (d: Date) => d.toISOString();

const plusMinutes = (mins: number) => {
  const d = new Date(now);
  d.setMinutes(d.getMinutes() + mins);
  return d;
};

export const MOCK_EVENTS: UniFlowEvent[] = [
  {
    id: "e1",
    title: "Studio - Microeconomia",
    type: "study",
    status: "planned",
    priority: "medium",
    courseId: "micro",
    courseName: "Microeconomia",
    start: iso(plusMinutes(60)),
    end: iso(plusMinutes(120)),
    estimatedMinutes: 60,
    reminders: [{ minutesBefore: 30 }],
    createdAt: iso(now),
    updatedAt: iso(now),
  },
  {
    id: "e2",
    title: "Scadenza: consegna esercizi",
    type: "deadline",
    status: "planned",
    priority: "high",
    courseId: "math",
    courseName: "Matematica",
    start: iso(plusMinutes(300)),
    end: iso(plusMinutes(330)),
    reminders: [{ minutesBefore: 120 }, { minutesBefore: 30 }],
    createdAt: iso(now),
    updatedAt: iso(now),
  },
  {
    id: "e3",
    title: "Esame: Diritto",
    type: "exam",
    status: "planned",
    priority: "high",
    courseId: "law",
    courseName: "Diritto",
    start: iso(plusMinutes(24 * 60)),
    end: iso(plusMinutes(24 * 60 + 90)),
    allDay: false,
    reminders: [{ minutesBefore: 24 * 60 }, { minutesBefore: 180 }],
    createdAt: iso(now),
    updatedAt: iso(now),
  },
];
