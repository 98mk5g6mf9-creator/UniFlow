import type {
  BusyDay,
  CalendarPreferences,
  StudyIntensity,
  StudyWindowPreference,
} from "./calendar-planner";

export const CALENDAR_ONBOARDING_COMPLETED_KEY =
  "uniflow.calendar.onboarding.completed.v2";
export const CALENDAR_ONBOARDING_DATA_KEY =
  "uniflow.calendar.onboarding.data.v2";

export type ExamImportance = "low" | "medium" | "high";
export type ExamPreparationLevel =
  | "not-started"
  | "just-started"
  | "halfway"
  | "almost-ready";
export type ExamDifficulty = "easy" | "medium" | "hard";
export type StudyMaterial =
  | "notes"
  | "slides"
  | "textbook"
  | "exercises"
  | "nothing-yet";
export type StudySessionLength = "short" | "medium" | "long";
export type StudyStylePreference = "theory" | "exercises" | "mix";
export type StudyAvoidSlot = "morning" | "afternoon" | "evening";
export type MissedDayStrategy =
  | "compress"
  | "move-forward"
  | "reduce-lower-priority";
export type ReminderPreference = "light" | "normal" | "strong";

export type ExamPlanTopic = {
  id: string;
  name: string;
  difficulty: ExamDifficulty;
  priority: boolean;
  mandatory: boolean;
};

export type CalendarOnboardingData = {
  examName: string;
  examDate: string;
  examImportance: ExamImportance | "";
  currentLevel: ExamPreparationLevel | "";
  examDifficulty: ExamDifficulty | "";
  topicCount: number;
  topics: ExamPlanTopic[];
  studyMaterials: StudyMaterial[];
  priorityNotes: string;
  hoursPerDay: number;
  availableDays: BusyDay[];
  avoidSlots: StudyAvoidSlot[];
  sessionPreference: StudySessionLength | "";
  studyStyle: StudyStylePreference | "";
  automaticRevision: boolean | null;
  finalRevisionDays: number;
  includeBufferDays: boolean | null;
  missedDayStrategy: MissedDayStrategy | "";
  reminders: ReminderPreference | "";
};

export type ExamPlanGeneratorInput = {
  exam: {
    name: string;
    date: string;
    importance: ExamImportance;
    currentLevel: ExamPreparationLevel;
    difficulty: ExamDifficulty;
    daysUntilExam: number;
  };
  syllabus: {
    topicCount: number;
    topics: ExamPlanTopic[];
    materials: StudyMaterial[];
    priorityNotes: string;
  };
  availability: {
    hoursPerDay: number;
    availableDays: BusyDay[];
    avoidSlots: StudyAvoidSlot[];
    sessionPreference: StudySessionLength;
    weeklyCapacityHours: number;
  };
  strategy: {
    studyStyle: StudyStylePreference;
    automaticRevision: boolean;
    finalRevisionDays: number;
    includeBufferDays: boolean;
    missedDayStrategy: MissedDayStrategy;
    reminders: ReminderPreference;
  };
  mvpEssential: {
    examName: string;
    examDate: string;
    currentLevel: ExamPreparationLevel;
    examDifficulty: ExamDifficulty;
    topicsToStudy: number;
    hoursPerDay: number;
    availableDays: BusyDay[];
    studyStyle: StudyStylePreference;
    finalRevisionDays: number;
    includeBufferDays: boolean;
  };
};

const weekdayOrder: BusyDay[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

function createTopic(index: number): ExamPlanTopic {
  return {
    id: `topic-${index + 1}`,
    name: `Topic ${index + 1}`,
    difficulty: "medium",
    priority: false,
    mandatory: false,
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function syncTopicsWithCount(
  topics: ExamPlanTopic[],
  topicCount: number
): ExamPlanTopic[] {
  const normalizedCount = clamp(topicCount, 1, 12);

  if (topics.length === normalizedCount) {
    return topics;
  }

  if (topics.length > normalizedCount) {
    return topics.slice(0, normalizedCount);
  }

  return [
    ...topics,
    ...Array.from({ length: normalizedCount - topics.length }, (_, index) =>
      createTopic(topics.length + index)
    ),
  ];
}

export const defaultCalendarOnboardingData: CalendarOnboardingData = {
  examName: "",
  examDate: "",
  examImportance: "",
  currentLevel: "",
  examDifficulty: "",
  topicCount: 6,
  topics: syncTopicsWithCount([], 6),
  studyMaterials: [],
  priorityNotes: "",
  hoursPerDay: 2,
  availableDays: ["monday", "tuesday", "wednesday", "thursday", "friday"],
  avoidSlots: [],
  sessionPreference: "medium",
  studyStyle: "mix",
  automaticRevision: true,
  finalRevisionDays: 2,
  includeBufferDays: true,
  missedDayStrategy: "move-forward",
  reminders: "normal",
};

function parseStoredValue<T>(raw: string | null): T | null {
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function normalizeData(
  stored?: Partial<CalendarOnboardingData> | null
): CalendarOnboardingData {
  const topicCount = clamp(stored?.topicCount ?? defaultCalendarOnboardingData.topicCount, 1, 12);
  const topics = syncTopicsWithCount(
    stored?.topics ?? defaultCalendarOnboardingData.topics,
    topicCount
  ).map((topic, index) => ({
    ...topic,
    id: topic.id || `topic-${index + 1}`,
    name: topic.name || `Topic ${index + 1}`,
    difficulty: topic.difficulty || "medium",
    priority: Boolean(topic.priority),
    mandatory: Boolean(topic.mandatory),
  }));

  return {
    ...defaultCalendarOnboardingData,
    ...stored,
    topicCount,
    topics,
    hoursPerDay: clamp(stored?.hoursPerDay ?? defaultCalendarOnboardingData.hoursPerDay, 1, 10),
    finalRevisionDays: clamp(
      stored?.finalRevisionDays ?? defaultCalendarOnboardingData.finalRevisionDays,
      1,
      10
    ),
    availableDays:
      stored?.availableDays?.length
        ? weekdayOrder.filter((day) => stored.availableDays?.includes(day))
        : defaultCalendarOnboardingData.availableDays,
  };
}

export function loadCalendarOnboardingData(): CalendarOnboardingData {
  if (typeof window === "undefined") {
    return defaultCalendarOnboardingData;
  }

  const stored = parseStoredValue<Partial<CalendarOnboardingData>>(
    window.localStorage.getItem(CALENDAR_ONBOARDING_DATA_KEY)
  );

  return normalizeData(stored);
}

export function saveCalendarOnboardingData(data: CalendarOnboardingData) {
  if (typeof window === "undefined") {
    return data;
  }

  const normalized = normalizeData(data);
  window.localStorage.setItem(
    CALENDAR_ONBOARDING_DATA_KEY,
    JSON.stringify(normalized)
  );
  return normalized;
}

export function hasCompletedCalendarOnboarding() {
  if (typeof window === "undefined") {
    return false;
  }

  return (
    window.localStorage.getItem(CALENDAR_ONBOARDING_COMPLETED_KEY) === "true"
  );
}

export function markCalendarOnboardingCompleted() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(CALENDAR_ONBOARDING_COMPLETED_KEY, "true");
}

function getDaysUntilExam(examDate: string) {
  const date = new Date(`${examDate}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return 0;
  }

  return Math.max(0, Math.ceil((date.getTime() - Date.now()) / 86_400_000));
}

function deriveStudyIntensity(
  importance: ExamImportance,
  currentLevel: ExamPreparationLevel,
  difficulty: ExamDifficulty
): StudyIntensity {
  if (
    importance === "high" &&
    (currentLevel === "not-started" || difficulty === "hard")
  ) {
    return "intensive";
  }

  if (
    currentLevel === "just-started" ||
    (importance === "high" && difficulty === "medium")
  ) {
    return "focused";
  }

  if (currentLevel === "almost-ready" && difficulty === "easy") {
    return "light";
  }

  return "balanced";
}

function derivePreferredWindow(
  avoidSlots: StudyAvoidSlot[],
  sessionPreference: StudySessionLength
): StudyWindowPreference {
  if (!avoidSlots.includes("morning")) {
    return sessionPreference === "short" ? "morning" : "afternoon";
  }

  if (!avoidSlots.includes("afternoon")) {
    return "afternoon";
  }

  return "evening";
}

export function buildExamPlanGeneratorInput(
  data: CalendarOnboardingData
): ExamPlanGeneratorInput {
  const availableDays = data.availableDays.length
    ? data.availableDays
    : defaultCalendarOnboardingData.availableDays;
  const weeklyCapacityHours = availableDays.length * data.hoursPerDay;
  const automaticRevision = data.automaticRevision ?? true;
  const includeBufferDays = data.includeBufferDays ?? true;

  return {
    exam: {
      name: data.examName,
      date: data.examDate,
      importance: data.examImportance || "medium",
      currentLevel: data.currentLevel || "just-started",
      difficulty: data.examDifficulty || "medium",
      daysUntilExam: getDaysUntilExam(data.examDate),
    },
    syllabus: {
      topicCount: data.topicCount,
      topics: syncTopicsWithCount(data.topics, data.topicCount),
      materials: data.studyMaterials,
      priorityNotes: data.priorityNotes.trim(),
    },
    availability: {
      hoursPerDay: data.hoursPerDay,
      availableDays,
      avoidSlots: data.avoidSlots,
      sessionPreference: data.sessionPreference || "medium",
      weeklyCapacityHours,
    },
    strategy: {
      studyStyle: data.studyStyle || "mix",
      automaticRevision,
      finalRevisionDays: data.finalRevisionDays,
      includeBufferDays,
      missedDayStrategy: data.missedDayStrategy || "move-forward",
      reminders: data.reminders || "normal",
    },
    mvpEssential: {
      examName: data.examName,
      examDate: data.examDate,
      currentLevel: data.currentLevel || "just-started",
      examDifficulty: data.examDifficulty || "medium",
      topicsToStudy: data.topicCount,
      hoursPerDay: data.hoursPerDay,
      availableDays,
      studyStyle: data.studyStyle || "mix",
      finalRevisionDays: data.finalRevisionDays,
      includeBufferDays,
    },
  };
}

export function buildCalendarPreferencesFromOnboarding(
  data: CalendarOnboardingData,
  context?: { universityName?: string; courseName?: string }
): CalendarPreferences {
  const generatorInput = buildExamPlanGeneratorInput(data);
  const busyDays = weekdayOrder.filter(
    (day) => !generatorInput.availability.availableDays.includes(day)
  );
  const extraCapacity =
    generatorInput.strategy.includeBufferDays || generatorInput.strategy.automaticRevision
      ? 1
      : 2;

  return {
    subject: generatorInput.exam.name,
    examDate: generatorInput.exam.date,
    busyDays,
    preferredWindow: derivePreferredWindow(
      generatorInput.availability.avoidSlots,
      generatorInput.availability.sessionPreference
    ),
    studyIntensity: deriveStudyIntensity(
      generatorInput.exam.importance,
      generatorInput.exam.currentLevel,
      generatorInput.exam.difficulty
    ),
    maxStudyHoursOnFreeDay: clamp(
      Math.round(generatorInput.availability.hoursPerDay + extraCapacity),
      2,
      8
    ),
    universityName: context?.universityName ?? "",
    courseName: context?.courseName ?? "",
  };
}
