import {
  clearGeneratedCalendarPlan,
  loadCalendarPreferences,
  loadGeneratedCalendarPlan,
  saveCalendarPreferences,
  saveGeneratedCalendarPlan,
} from "./calendar-plan-store";
import {
  defaultCalendarPreferences,
  type CalendarPreferences,
  type GeneratedCalendarPlan,
} from "./calendar-planner";

export type SavedExamStatus =
  | "not-started"
  | "in-progress"
  | "behind"
  | "completed";

export type SavedExam = {
  id: string;
  name: string;
  examDate: string;
  preferences: CalendarPreferences;
  plan: GeneratedCalendarPlan | null;
  status?: SavedExamStatus;
  createdAt: string;
  updatedAt: string;
};

const EXAMS_KEY = "uniflow-saved-exams";

function parseStoredValue<T>(raw: string | null): T | null {
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as T;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function createExamId() {
  return `exam-${Math.random().toString(36).slice(2, 10)}`;
}

function normalizeSavedExam(
  exam: SavedExam,
  fallbackTimestamp: string
): SavedExam {
  return {
    ...exam,
    createdAt: exam.createdAt || fallbackTimestamp,
    updatedAt: exam.updatedAt || fallbackTimestamp,
    plan: exam.plan ?? null,
    preferences: {
      ...defaultCalendarPreferences,
      ...exam.preferences,
      subject: exam.preferences?.subject || exam.name,
      examDate: exam.preferences?.examDate || exam.examDate,
    },
  };
}

function buildLegacyExam(): SavedExam[] {
  const preferences = loadCalendarPreferences();
  const plan = loadGeneratedCalendarPlan();

  if (!preferences.subject.trim() || !preferences.examDate) {
    return [];
  }

  const now = new Date().toISOString();

  return [
    {
      id: createExamId(),
      name: preferences.subject,
      examDate: preferences.examDate,
      preferences,
      plan:
        plan &&
        plan.subject === preferences.subject &&
        plan.examDate === preferences.examDate
          ? plan
          : null,
      createdAt: now,
      updatedAt: now,
    },
  ];
}

function sortExams(exams: SavedExam[]) {
  return [...exams].sort((first, second) => {
    if (first.examDate && second.examDate) {
      return first.examDate.localeCompare(second.examDate);
    }
    if (first.examDate) {
      return -1;
    }
    if (second.examDate) {
      return 1;
    }
    return first.updatedAt.localeCompare(second.updatedAt);
  });
}

export function resolveSavedExamStatus(exam: SavedExam): SavedExamStatus {
  const examDate = new Date(`${exam.examDate}T12:00:00`);
  const isValidDate = !Number.isNaN(examDate.getTime());

  if (isValidDate && examDate.getTime() <= Date.now()) {
    return "completed";
  }

  if (!exam.plan) {
    return "not-started";
  }

  const daysRemaining = Math.ceil(
    (examDate.getTime() - Date.now()) / 86_400_000
  );

  if (isValidDate && daysRemaining <= 3) {
    return "behind";
  }

  return "in-progress";
}

export function loadSavedExams(): SavedExam[] {
  if (typeof window === "undefined") {
    return [];
  }

  const stored = parseStoredValue<SavedExam[]>(window.localStorage.getItem(EXAMS_KEY));

  if (stored?.length) {
    return sortExams(
      stored.map((exam) => normalizeSavedExam(exam, new Date().toISOString()))
    );
  }

  const migrated = buildLegacyExam();
  if (migrated.length > 0) {
    saveSavedExams(migrated);
  }
  return migrated;
}

export function saveSavedExams(exams: SavedExam[]) {
  if (typeof window === "undefined") {
    return exams;
  }

  const normalized = sortExams(exams).map((exam) =>
    normalizeSavedExam(exam, new Date().toISOString())
  );
  window.localStorage.setItem(EXAMS_KEY, JSON.stringify(normalized));
  return normalized;
}

export function buildExamDraft(
  base?: Partial<CalendarPreferences>
): CalendarPreferences {
  return {
    ...defaultCalendarPreferences,
    ...base,
  };
}

export function createSavedExam(
  preferences: CalendarPreferences,
  existingId?: string,
  currentPlan?: GeneratedCalendarPlan | null
): SavedExam {
  const timestamp = new Date().toISOString();

  return {
    id: existingId || createExamId(),
    name: preferences.subject,
    examDate: preferences.examDate,
    preferences,
    plan: currentPlan ?? null,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function syncLegacyCalendarState(exam: SavedExam | null) {
  if (!exam) {
    return;
  }

  saveCalendarPreferences(exam.preferences);

  if (exam.plan) {
    saveGeneratedCalendarPlan(exam.plan);
    return;
  }

  clearGeneratedCalendarPlan();
}
