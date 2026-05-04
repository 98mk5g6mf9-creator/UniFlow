"use client";

import { useMemo, useState } from "react";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Tag from "../ui/Tag";
import { useProfile } from "../../hooks/useProfile";
import {
  defaultCalendarPreferences,
  generateCalendarPlan,
  type CalendarPreferences,
} from "../../lib/calendar-planner";
import {
  buildExamDraft,
  createSavedExam,
  loadSavedExams,
  resolveSavedExamStatus,
  saveSavedExams,
  syncLegacyCalendarState,
  type SavedExam,
} from "../../lib/exam-calendar-store";
import { useClientReady } from "../../hooks/useClientReady";
import {
  getProfileCourse,
  getProfileDisplayName,
  getProfileStudyPath,
  getProfileUniversity,
  hasProfileStudyPath,
} from "../../lib/profile-utils";
import CalendarPreviewCard, { type CalendarEvent } from "./CalendarPreviewCard";
import type { CalendarViewMode } from "./CalendarViewToggle";
import SavedExamSidebar from "./SavedExamSidebar";

const ESTIMATED_SLOT_MINUTES = 90;

function withProfileContext(
  draft: CalendarPreferences,
  universityName: string,
  courseName: string
) {
  return {
    ...draft,
    universityName,
    courseName,
  };
}

function formatExamDate(value: string) {
  const date = new Date(`${value}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return "Data da definire";
  }

  return date.toLocaleDateString("it-IT", {
    weekday: "short",
    day: "numeric",
    month: "long",
  });
}

function getDaysRemaining(value: string) {
  const date = new Date(`${value}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return Math.ceil((date.getTime() - Date.now()) / 86_400_000);
}

function getTodayKey() {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  return today.toISOString().slice(0, 10);
}

function parseDateKey(value?: string) {
  if (!value) {
    return null;
  }

  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function startOfWeek(date: Date) {
  const next = new Date(date);
  next.setHours(12, 0, 0, 0);
  const day = next.getDay();
  const offset = day === 0 ? -6 : 1 - day;
  next.setDate(next.getDate() + offset);
  return next;
}

function endOfWeek(date: Date) {
  const next = new Date(startOfWeek(date));
  next.setDate(next.getDate() + 6);
  return next;
}

function formatStudyTime(minutes: number) {
  if (minutes <= 0) {
    return "0 min";
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) {
    return `${remainingMinutes} min`;
  }

  if (remainingMinutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${remainingMinutes}m`;
}

function getProgressValue(exam: SavedExam) {
  if (!exam.plan) {
    return 0;
  }

  const total = Math.max(exam.plan.days.length, 1);
  const completed = exam.plan.days.filter((day) => day.date < getTodayKey()).length;
  return Math.min(100, Math.round((completed / total) * 100));
}

function getSlotTimestamp(date: string, time: string) {
  return new Date(`${date}T${time}:00`).getTime();
}

function formatShortDay(value: string) {
  const date = parseDateKey(value);

  if (!date) {
    return "Da definire";
  }

  return date.toLocaleDateString("it-IT", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function buildGeneralCalendarEvents(exams: SavedExam[]) {
  const events: CalendarEvent[] = [];

  exams.forEach((exam) => {
    events.push({
      date: exam.examDate,
      title: exam.name,
      description: "Data d'esame",
      tone: "exam",
    });

    [14, 7, 3].forEach((daysBefore) => {
      const examDate = new Date(`${exam.examDate}T12:00:00`);

      if (Number.isNaN(examDate.getTime())) {
        return;
      }

      examDate.setDate(examDate.getDate() - daysBefore);
      const milestoneDate = examDate.toISOString().slice(0, 10);

      if (milestoneDate < getTodayKey()) {
        return;
      }

      events.push({
        date: milestoneDate,
        title: `${exam.name}: -${daysBefore} giorni`,
        description:
          daysBefore === 14
            ? "Check generale del programma"
            : daysBefore === 7
              ? "Ripasso e consolidamento"
              : "Sprint finale",
        tone: "deadline",
      });
    });
  });

  return events.sort((first, second) => first.date.localeCompare(second.date));
}

function findNextSession(exam: SavedExam | null) {
  if (!exam?.plan) {
    return null;
  }

  const now = Date.now();

  for (const day of exam.plan.days) {
    for (const slot of day.slots) {
      const timestamp = getSlotTimestamp(day.date, slot.time);

      if (Number.isNaN(timestamp) || timestamp < now) {
        continue;
      }

      return {
        ...slot,
        date: day.date,
        dayLabel: formatShortDay(day.date),
      };
    }
  }

  return null;
}

function ExamCalendarWorkspaceInner() {
  const profile = useProfile();
  const profileName = getProfileDisplayName(profile);
  const universityName = getProfileUniversity(profile);
  const courseName = getProfileCourse(profile);
  const hasProfileContext = hasProfileStudyPath(profile);
  const profileStudyPath = getProfileStudyPath(profile);

  const [exams, setExams] = useState<SavedExam[]>(() => loadSavedExams());
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);
  const [draft, setDraft] = useState<CalendarPreferences>(() =>
    withProfileContext(
      buildExamDraft(loadSavedExams()[0]?.preferences ?? defaultCalendarPreferences),
      universityName,
      courseName
    )
  );
  const [calendarView, setCalendarView] = useState<CalendarViewMode>("week");
  const [previewReferenceDate, setPreviewReferenceDate] = useState(() => new Date());
  const [currentTimestamp] = useState(() => Date.now());

  const examsWithStatus = useMemo(
    () =>
      exams.map((exam) => ({
        ...exam,
        resolvedStatus: resolveSavedExamStatus(exam),
      })),
    [exams]
  );
  const selectedExam = useMemo(
    () => exams.find((exam) => exam.id === selectedExamId) ?? null,
    [exams, selectedExamId]
  );
  const generalEvents = useMemo(() => buildGeneralCalendarEvents(exams), [exams]);
  const todayKey = useMemo(() => getTodayKey(), []);
  const primaryExam = useMemo(() => {
    if (selectedExam) {
      return selectedExam;
    }

    const nextExamWithPlan =
      exams.find((exam) => {
        const daysRemaining = getDaysRemaining(exam.examDate);
        return daysRemaining !== null && daysRemaining >= 0 && exam.plan;
      }) ?? null;

    if (nextExamWithPlan) {
      return nextExamWithPlan;
    }

    const nextUpcomingExam =
      exams.find((exam) => {
        const daysRemaining = getDaysRemaining(exam.examDate);
        return daysRemaining !== null && daysRemaining >= 0;
      }) ?? null;

    return nextUpcomingExam ?? exams[0] ?? null;
  }, [exams, selectedExam]);
  const primaryPlanDays = useMemo(() => primaryExam?.plan?.days ?? [], [primaryExam]);
  const todayPlan = useMemo(
    () => primaryPlanDays.find((day) => day.date === todayKey) ?? null,
    [primaryPlanDays, todayKey]
  );
  const todayEvents = useMemo(
    () => generalEvents.filter((event) => event.date === todayKey),
    [generalEvents, todayKey]
  );
  const nextSession = useMemo(() => findNextSession(primaryExam), [primaryExam]);
  const currentDaysRemaining = primaryExam ? getDaysRemaining(primaryExam.examDate) : null;
  const currentProgress = primaryExam ? getProgressValue(primaryExam) : 0;
  const currentPlanMissing = Boolean(primaryExam && !primaryExam.plan);
  const upcomingExams = useMemo(
    () =>
      examsWithStatus.filter((exam) => {
        const daysRemaining = getDaysRemaining(exam.examDate);
        return daysRemaining !== null && daysRemaining >= 0;
      }),
    [examsWithStatus]
  );
  const todaySlots = todayPlan?.slots ?? [];
  const plannedStudyTimeToday = todaySlots.length * ESTIMATED_SLOT_MINUTES;
  const todayStartedSlots = todaySlots.filter((slot) => {
    const timestamp = getSlotTimestamp(todayKey, slot.time);
    return !Number.isNaN(timestamp) && timestamp <= currentTimestamp;
  }).length;
  const todayProgress =
    todaySlots.length > 0
      ? Math.min(100, Math.round((todayStartedSlots / todaySlots.length) * 100))
      : 0;
  const currentWeekStart = useMemo(() => startOfWeek(new Date()), []);
  const currentWeekEnd = useMemo(() => endOfWeek(new Date()), []);
  const weeklyPlanDays = useMemo(
    () =>
      primaryPlanDays.filter((day) => {
        const date = parseDateKey(day.date);
        return Boolean(date && date >= currentWeekStart && date <= currentWeekEnd);
      }),
    [currentWeekEnd, currentWeekStart, primaryPlanDays]
  );
  const weeklySlotCount = weeklyPlanDays.reduce((total, day) => total + day.slots.length, 0);
  const weeklyStartedSlots = weeklyPlanDays.reduce(
    (total, day) =>
      total +
      day.slots.filter((slot) => {
        const timestamp = getSlotTimestamp(day.date, slot.time);
        return !Number.isNaN(timestamp) && timestamp <= currentTimestamp;
      }).length,
    0
  );
  const weeklyProgress =
    weeklySlotCount > 0
      ? Math.min(100, Math.round((weeklyStartedSlots / weeklySlotCount) * 100))
      : 0;
  const remainingSlotCount = primaryPlanDays
    .filter((day) => day.date >= todayKey)
    .reduce((total, day) => total + day.slots.length, 0);
  const remainingWorkload = formatStudyTime(remainingSlotCount * ESTIMATED_SLOT_MINUTES);
  const nextExamLabel = upcomingExams[0]
    ? `${upcomingExams[0].name} · ${formatExamDate(upcomingExams[0].examDate)}`
    : "Nessun esame imminente";
  const todayAgenda = [
    ...todaySlots.map((slot) => ({
      time: slot.time,
      title: slot.title,
      meta: primaryExam?.name || "Sessione di studio",
      tone: "study" as const,
    })),
    ...todayEvents.map((event) => ({
      time: "Milestone",
      title: event.title,
      meta: event.description || "Checkpoint in calendario",
      tone: event.tone || ("milestone" as const),
    })),
  ].slice(0, 4);
  const dailyFocusLabel =
    todayPlan?.focus ||
    (primaryExam
      ? currentPlanMissing
        ? `Genera il piano di ${primaryExam.name} per distribuire sessioni e ripassi.`
        : "Nessuna sessione prevista oggi. Usa la settimana per ribilanciare il carico."
      : "Aggiungi il primo esame per trasformare il calendario in un piano di studio operativo.");
  const plannerTitle = primaryExam ? `Settimana di ${primaryExam.name}` : "Panoramica della settimana";
  const plannerDescription = primaryExam
    ? "Il calendario resta al servizio del piano: sessioni, checkpoint ed esami sono leggibili senza la densita di una classica agenda."
    : "Inizia da un esame reale per vedere subito una settimana di studio piu utile.";
  const summaryItems = [
    {
      label: "Studio pianificato oggi",
      value: formatStudyTime(plannedStudyTimeToday),
    },
    {
      label: "Prossima sessione",
      value: nextSession ? `${nextSession.dayLabel} · ${nextSession.time}` : "Da pianificare",
    },
    {
      label: "Esami in arrivo",
      value: `${upcomingExams.length}`,
    },
  ];

  const persistExams = (nextExams: SavedExam[]) => {
    const stored = saveSavedExams(nextExams);
    setExams(stored);
    return stored;
  };

  const resetDraft = () => {
    setSelectedExamId(null);
    setDraft(
      withProfileContext(buildExamDraft(defaultCalendarPreferences), universityName, courseName)
    );
  };

  const saveDraft = () => {
    if (!draft.subject.trim() || !draft.examDate) {
      return;
    }

    const preferences = withProfileContext(draft, universityName, courseName);
    const existingExam = selectedExamId
      ? exams.find((exam) => exam.id === selectedExamId) ?? null
      : null;
    const nextExam: SavedExam = {
      ...createSavedExam(preferences, existingExam?.id, existingExam?.plan),
      createdAt: existingExam?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const nextExams = existingExam
      ? exams.map((exam) => (exam.id === existingExam.id ? nextExam : exam))
      : [...exams, nextExam];

    persistExams(nextExams);
    setSelectedExamId(nextExam.id);
    setDraft(nextExam.preferences);
    syncLegacyCalendarState(nextExam);
  };

  const selectExam = (examId: string) => {
    const exam = exams.find((entry) => entry.id === examId);

    if (!exam) {
      return;
    }

    setSelectedExamId(exam.id);
    setDraft(exam.preferences);
    syncLegacyCalendarState(exam);
  };

  const updateDraft = <Key extends keyof CalendarPreferences>(
    key: Key,
    value: CalendarPreferences[Key]
  ) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const replaceExam = (examId: string, updater: (exam: SavedExam) => SavedExam) => {
    const currentExam = exams.find((exam) => exam.id === examId);

    if (!currentExam) {
      return;
    }

    const nextExam = updater(currentExam);
    const nextExams = persistExams(
      exams.map((exam) => (exam.id === examId ? nextExam : exam))
    );
    const persistedExam = nextExams.find((exam) => exam.id === examId) ?? nextExam;

    setSelectedExamId(persistedExam.id);
    setDraft(persistedExam.preferences);
    syncLegacyCalendarState(persistedExam);
  };

  const generatePlanForExam = (examId: string) => {
    replaceExam(examId, (exam) => {
      const generatedPlan = generateCalendarPlan(exam.preferences);
      return {
        ...exam,
        plan: generatedPlan,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const openPlan = (examId: string) => {
    selectExam(examId);
  };

  const handlePrimaryAction = () => {
    if (exams.length === 0) {
      resetDraft();
      return;
    }

    if (primaryExam && !primaryExam.plan) {
      generatePlanForExam(primaryExam.id);
      return;
    }

    setPreviewReferenceDate(new Date());
    setCalendarView(todaySlots.length > 0 ? "day" : "week");
  };

  return (
    <div className="space-y-6 pb-6 md:space-y-8">
      <div className="relative overflow-hidden rounded-[32px] border border-ink/8 bg-surface-strong/92 px-6 py-6 shadow-soft md:px-8 md:py-7">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(37,109,109,0.12),transparent_55%)]" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted">Planner</p>
            <h1 className="font-display text-[2.3rem] leading-[1.02] tracking-[-0.04em] text-ink md:text-[3.2rem]">
              Il tuo piano di studio
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-muted md:text-[15px]">
              Un&apos;area piu utile del solito calendario: focus di oggi, panoramica settimanale e controllo sugli esami che contano davvero.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {summaryItems.map((item) => (
              <div
                key={item.label}
                className="rounded-[24px] border border-ink/8 bg-paper/78 px-4 py-4"
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-semibold text-ink md:text-base">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.9fr)]">
        <div className="space-y-6">
          <Card className="overflow-hidden border-ink/8 bg-surface-strong/96 p-0">
            <div className="border-b border-ink/8 px-6 py-6 md:px-8">
              <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(260px,0.9fr)] lg:items-start">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-muted">Oggi</p>
                    <h2 className="text-[1.9rem] font-semibold tracking-[-0.03em] text-ink">
                      {primaryExam ? primaryExam.name : `Focus di ${profileName}`}
                    </h2>
                    <p className="max-w-2xl text-sm leading-6 text-muted">{dailyFocusLabel}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {primaryExam ? <Tag>{formatExamDate(primaryExam.examDate)}</Tag> : null}
                    {primaryExam && currentDaysRemaining !== null ? (
                      <Tag className="bg-paper text-ink">
                        {currentDaysRemaining <= 0
                          ? "Sessione conclusa"
                          : `${currentDaysRemaining} giorni all'esame`}
                      </Tag>
                    ) : null}
                    {primaryExam?.plan ? (
                      <Tag className="border-accent/15 bg-accent/10 text-accent">
                        Progressione {currentProgress}%
                      </Tag>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      label={
                        exams.length === 0
                          ? "Configura esame"
                          : primaryExam && !primaryExam.plan
                            ? "Genera piano"
                            : "Inizia sessione"
                      }
                      onClick={handlePrimaryAction}
                    />
                    <Button
                      label="Apri settimana"
                      variant="secondary"
                      onClick={() => {
                        setPreviewReferenceDate(new Date());
                        setCalendarView("week");
                      }}
                    />
                  </div>
                </div>

                <div className="rounded-[28px] border border-ink/8 bg-paper/78 p-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                    Avanzamento oggi
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-ink">{todayProgress}%</p>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full bg-accent transition-all"
                      style={{ width: `${todayProgress}%` }}
                    />
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                        Sessioni oggi
                      </p>
                      <p className="mt-2 text-sm font-semibold text-ink">{todaySlots.length}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                        Prossimo slot
                      </p>
                      <p className="mt-2 text-sm font-semibold text-ink">
                        {nextSession ? nextSession.time : "Nessuno"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-5 md:px-8 md:py-6">
              <div className="grid gap-3 md:grid-cols-2">
                {todayAgenda.length > 0 ? (
                  todayAgenda.map((item) => (
                    <div
                      key={`${item.time}-${item.title}`}
                      className="rounded-[24px] border border-ink/8 bg-paper/72 px-4 py-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs uppercase tracking-[0.2em] text-muted">
                          {item.time}
                        </p>
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            item.tone === "study"
                              ? "bg-accent"
                              : item.tone === "exam"
                                ? "bg-red-500"
                                : "bg-amber-500"
                          }`}
                        />
                      </div>
                      <p className="mt-3 text-sm font-semibold text-ink">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-muted">{item.meta}</p>
                    </div>
                  ))
                ) : (
                  <div className="md:col-span-2 rounded-[24px] border border-dashed border-ink/10 bg-paper/55 px-4 py-5">
                    <p className="text-sm leading-6 text-muted">
                      Nessuna sessione programmata per oggi. Usa la vista settimana per bilanciare il carico o genera il piano dell&apos;esame attivo.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden border-ink/8 bg-surface-strong/95 p-0">
            <div className="border-b border-ink/8 px-6 py-5 md:px-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
                    Vista piano
                  </p>
                  <h2 className="text-2xl font-semibold text-ink">{plannerTitle}</h2>
                  <p className="max-w-2xl text-sm leading-6 text-muted">{plannerDescription}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {primaryExam ? <Tag>{primaryExam.name}</Tag> : null}
                  {primaryExam?.plan ? (
                    <Tag className="border-accent/15 bg-accent/10 text-accent">
                      {remainingSlotCount} sessioni residue
                    </Tag>
                  ) : null}
                </div>
              </div>

              {currentPlanMissing && primaryExam ? (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-dashed border-ink/10 bg-paper/55 px-4 py-4">
                  <p className="max-w-2xl text-sm leading-6 text-muted">
                    L&apos;esame attivo e presente nel planner, ma non ha ancora una distribuzione delle sessioni. Genera il piano per vedere subito la settimana in modo operativo.
                  </p>
                  <Button label="Genera piano" onClick={() => generatePlanForExam(primaryExam.id)} />
                </div>
              ) : null}
            </div>

            <CalendarPreviewCard
              view={calendarView}
              onViewChange={setCalendarView}
              referenceDate={previewReferenceDate}
              examDate={primaryExam?.examDate}
              examLabel={primaryExam?.name || "Esame"}
              plannedDays={primaryPlanDays}
              events={generalEvents}
              eyebrow="Panoramica pianificazione"
              emptyState={
                exams.length === 0
                  ? {
                      actionLabel: "Configura il primo esame",
                      eyebrow: "Primo passo",
                      title: "Il planner e ancora vuoto",
                      description:
                        "Aggiungi un esame nella colonna laterale per trasformare questa vista in un piano settimanale di studio, ripassi e checkpoint.",
                      onAction: resetDraft,
                    }
                  : undefined
              }
            />
          </Card>
        </div>

        <div className="space-y-5">
          <Card className="border-ink/8 bg-surface-strong/95 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
                  Contesto utile
                </p>
                <h2 className="mt-2 text-xl font-semibold text-ink">Quadro rapido</h2>
              </div>
              <Tag className="bg-paper text-ink">{profile.streak}</Tag>
            </div>

            <div className="mt-5 grid gap-3">
              <div className="rounded-[22px] border border-ink/8 bg-paper/72 px-4 py-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                  Esami in arrivo
                </p>
                <p className="mt-2 text-lg font-semibold text-ink">{upcomingExams.length}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{nextExamLabel}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[22px] border border-ink/8 bg-paper/72 px-4 py-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                    Progresso settimana
                  </p>
                  <p className="mt-2 text-lg font-semibold text-ink">{weeklyProgress}%</p>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {weeklySlotCount} sessioni pianificate nella settimana corrente
                  </p>
                </div>
                <div className="rounded-[22px] border border-ink/8 bg-paper/72 px-4 py-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                    Carico residuo
                  </p>
                  <p className="mt-2 text-lg font-semibold text-ink">{remainingWorkload}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {remainingSlotCount} sessioni ancora da completare
                  </p>
                </div>
              </div>

              <div className="rounded-[22px] border border-ink/8 bg-paper/72 px-4 py-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                  Contesto accademico
                </p>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {hasProfileContext ? profileStudyPath : "Profilo da completare"}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  {universityName || "Universita da definire"} · {courseName || "Corso da definire"}
                </p>
              </div>
            </div>
          </Card>

          <SavedExamSidebar
            exams={examsWithStatus}
            selectedExamId={selectedExamId}
            draft={draft}
            hasProfileContext={hasProfileContext}
            profileStudyPath={profileStudyPath || "Profilo da completare"}
            onDraftChange={updateDraft}
            onResetDraft={resetDraft}
            onSaveDraft={saveDraft}
            onSelectExam={selectExam}
            onOpenPlan={openPlan}
            onGeneratePlan={generatePlanForExam}
            onRegeneratePlan={generatePlanForExam}
          />
        </div>
      </div>
    </div>
  );
}

export default function ExamCalendarWorkspace() {
  const isClientReady = useClientReady();

  if (!isClientReady) {
    return null;
  }

  return <ExamCalendarWorkspaceInner />;
}
