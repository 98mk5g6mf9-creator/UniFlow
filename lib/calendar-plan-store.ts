import {
  defaultCalendarPreferences,
  type CalendarPreferences,
  type GeneratedCalendarPlan,
} from "./calendar-planner";

const PREFERENCES_KEY = "uniflow-calendar-preferences";
const PLAN_KEY = "uniflow-calendar-plan";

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

export function loadCalendarPreferences(): CalendarPreferences {
  if (typeof window === "undefined") {
    return defaultCalendarPreferences;
  }
  const stored = parseStoredValue<CalendarPreferences>(
    window.localStorage.getItem(PREFERENCES_KEY)
  );
  return stored
    ? { ...defaultCalendarPreferences, ...stored }
    : defaultCalendarPreferences;
}

export function saveCalendarPreferences(preferences: CalendarPreferences) {
  if (typeof window === "undefined") {
    return preferences;
  }
  window.localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
  return preferences;
}

export function loadGeneratedCalendarPlan(): GeneratedCalendarPlan | null {
  if (typeof window === "undefined") {
    return null;
  }
  return parseStoredValue<GeneratedCalendarPlan>(
    window.localStorage.getItem(PLAN_KEY)
  );
}

export function saveGeneratedCalendarPlan(plan: GeneratedCalendarPlan) {
  if (typeof window === "undefined") {
    return plan;
  }
  window.localStorage.setItem(PLAN_KEY, JSON.stringify(plan));
  return plan;
}

export function clearGeneratedCalendarPlan() {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.removeItem(PLAN_KEY);
}
