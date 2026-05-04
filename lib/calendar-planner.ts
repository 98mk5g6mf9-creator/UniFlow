export type StudyWindowPreference = "morning" | "afternoon" | "evening";
export type StudyIntensity = "light" | "balanced" | "focused" | "intensive";
export type BusyDay =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export type CalendarPreferences = {
  subject: string;
  examDate: string;
  busyDays: BusyDay[];
  preferredWindow: StudyWindowPreference;
  studyIntensity: StudyIntensity;
  maxStudyHoursOnFreeDay: number;
  universityName: string;
  courseName: string;
};

export type GeneratedCalendarDay = {
  date: string;
  dayLabel: string;
  focus: string;
  slots: Array<{ time: string; title: string }>;
};

export type GeneratedCalendarPlan = {
  summary: string;
  subject: string;
  examDate: string;
  daysUntilExam: number;
  generationNote: string;
  preferences: CalendarPreferences;
  days: GeneratedCalendarDay[];
};

const weekdayLabels: Record<BusyDay, string> = {
  monday: "Lunedi",
  tuesday: "Martedi",
  wednesday: "Mercoledi",
  thursday: "Giovedi",
  friday: "Venerdi",
  saturday: "Sabato",
  sunday: "Domenica",
};

const weekdayKeys: BusyDay[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

const studyWindowTimes: Record<StudyWindowPreference, string[]> = {
  morning: ["08:30", "10:30", "12:00"],
  afternoon: ["14:00", "16:00", "18:00"],
  evening: ["18:30", "20:00", "21:15"],
};

export const busyDayOptions = weekdayKeys.map((key) => ({
  id: key,
  label: weekdayLabels[key],
}));

export const studyWindowOptions = [
  { id: "morning", label: "Mattina" },
  { id: "afternoon", label: "Pomeriggio" },
  { id: "evening", label: "Sera" },
] satisfies Array<{ id: StudyWindowPreference; label: string }>;

export const intensityOptions = [
  { id: "light", label: "Light" },
  { id: "balanced", label: "Balanced" },
  { id: "focused", label: "Focused" },
  { id: "intensive", label: "Intensive" },
] satisfies Array<{ id: StudyIntensity; label: string }>;

export const defaultCalendarPreferences: CalendarPreferences = {
  subject: "Analisi II",
  examDate: "",
  busyDays: ["wednesday"],
  preferredWindow: "afternoon",
  studyIntensity: "balanced",
  maxStudyHoursOnFreeDay: 4,
  universityName: "",
  courseName: "",
};

function formatDayLabel(date: Date) {
  return date.toLocaleDateString("it-IT", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function normalizeDate(input: string) {
  if (!input) {
    return null;
  }
  const date = new Date(`${input}T09:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function getStudyFocus(intensity: StudyIntensity, daysUntilExam: number) {
  if (daysUntilExam <= 4) {
    return "Sprint finale e consolidamento";
  }
  if (intensity === "light") {
    return "Progressione sostenibile";
  }
  if (intensity === "intensive") {
    return "Deep work e verifica";
  }
  if (intensity === "focused") {
    return "Sessioni focalizzate e ripasso";
  }
  return "Bilanciamento tra teoria ed esercizi";
}

function getBusyDayKey(date: Date): BusyDay {
  return weekdayKeys[date.getDay()];
}

export function generateCalendarPlan(
  preferences: CalendarPreferences
): GeneratedCalendarPlan {
  const today = new Date();
  today.setHours(9, 0, 0, 0);
  const examDate = normalizeDate(preferences.examDate);
  const rawDaysUntilExam = examDate
    ? Math.ceil((examDate.getTime() - today.getTime()) / 86_400_000)
    : 10;
  const daysUntilExam = Math.max(rawDaysUntilExam, 1);
  const planLength = clamp(daysUntilExam, 5, 10);
  const preferredTimes = studyWindowTimes[preferences.preferredWindow];
  const slotCount = clamp(
    preferences.studyIntensity === "light"
      ? 2
      : preferences.studyIntensity === "intensive"
        ? 4
        : preferences.studyIntensity === "focused"
          ? 3
      : 3,
    1,
    4
  );

  const days: GeneratedCalendarDay[] = [];

  for (let index = 0; index < planLength; index += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    const busyDay = preferences.busyDays.includes(getBusyDayKey(date));
    const baseFocus = getStudyFocus(preferences.studyIntensity, daysUntilExam);

    const slots = busyDay
      ? [
          {
            time: preferredTimes[0],
            title: `Recap leggero ${preferences.subject}`,
          },
        ]
      : Array.from({ length: slotCount }).map((_, slotIndex) => ({
          time:
            preferredTimes[Math.min(slotIndex, preferredTimes.length - 1)] ??
            preferredTimes[preferredTimes.length - 1],
          title:
            slotIndex === 0
              ? `${preferences.subject}: teoria guidata`
              : slotIndex === slotCount - 1
                ? `${preferences.subject}: verifica rapida`
                : `${preferences.subject}: esercizi mirati`,
        }));

    days.push({
      date: date.toISOString().slice(0, 10),
      dayLabel: formatDayLabel(date),
      focus: busyDay ? "Giornata piena, piano ridotto" : baseFocus,
      slots,
    });
  }

  return {
    summary: `Piano ${preferences.studyIntensity} per ${preferences.subject}, costruito con preferenza ${preferences.preferredWindow} e fino a ${preferences.maxStudyHoursOnFreeDay} ore nelle giornate libere.`,
    subject: preferences.subject,
    examDate: preferences.examDate,
    daysUntilExam,
    generationNote:
      "Generazione MVP basata su regole semplici. L'engine adattivo puo arrivare in una fase successiva.",
    preferences,
    days,
  };
}
