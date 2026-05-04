"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import CalendarPreviewCard from "./CalendarPreviewCard";
import type { CalendarViewMode } from "./CalendarViewToggle";
import PreferenceField from "./PreferenceField";
import SelectableChips from "./SelectableChips";
import WizardProgress from "./WizardProgress";
import UniversityCourseContext from "../forms/UniversityCourseContext";
import UniversityCoursePicker from "../forms/UniversityCoursePicker";
import Button from "../ui/Button";
import Card from "../ui/Card";
import { useProfile } from "../../hooks/useProfile";
import {
  busyDayOptions,
  intensityOptions,
  studyWindowOptions,
  type BusyDay,
  type CalendarPreferences,
  type StudyIntensity,
  type StudyWindowPreference,
} from "../../lib/calendar-planner";
import {
  loadCalendarPreferences,
  saveCalendarPreferences,
} from "../../lib/calendar-plan-store";
import { getProfileDisplayName, getProfileCourse, getProfileUniversity } from "../../lib/profile-utils";
import { loadProfile } from "../../lib/profile-store";

const totalSteps = 5;
const totalSetupSteps = 4;
const progressPerStep = 20;

function getFirstIncompleteStep(completedSteps: boolean[]) {
  const firstIncompleteIndex = completedSteps.findIndex((step) => !step);
  return firstIncompleteIndex === -1 ? totalSteps : firstIncompleteIndex + 1;
}

function getInitialCurrentStep() {
  const preferences = loadCalendarPreferences();
  const profile = loadProfile();
  const currentUniversity = getProfileUniversity(profile);
  const currentCourse = getProfileCourse(profile);

  const completedSetupSteps = [
    preferences.subject.trim().length > 0 && preferences.examDate.length > 0,
    preferences.busyDays.length > 0 &&
      preferences.preferredWindow.trim().length > 0,
    preferences.studyIntensity.trim().length > 0,
    currentUniversity.trim().length > 0 && currentCourse.trim().length > 0,
  ];

  return getFirstIncompleteStep(completedSetupSteps);
}

function formatFullDate(date: Date) {
  return date.toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function formatExamDate(value: string) {
  if (!value) {
    return "Da definire";
  }

  const date = new Date(`${value}T09:00:00`);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("it-IT", {
    weekday: "short",
    day: "numeric",
    month: "long",
  });
}

function buildSuggestedBlocks(preferences: CalendarPreferences) {
  const preferredWindow =
    studyWindowOptions.find((option) => option.id === preferences.preferredWindow)
      ?.label ?? "Pomeriggio";
  const intensity =
    intensityOptions.find((option) => option.id === preferences.studyIntensity)
      ?.label ?? "Balanced";

  return [
    `${preferredWindow}: sessione principale da 90 minuti`,
    `${intensity}: blocco di ripasso breve a fine giornata`,
    `Fino a ${preferences.maxStudyHoursOnFreeDay} ore nei giorni piu liberi`,
  ];
}

export default function CalendarSetupWizard() {
  const router = useRouter();
  const profile = useProfile();
  const [preferences, setPreferences] =
    useState<CalendarPreferences>(() => loadCalendarPreferences());
  const [currentStep, setCurrentStep] = useState(() => getInitialCurrentStep());
  const [isWizardConfirmed, setIsWizardConfirmed] = useState(false);
  const [shouldNavigateToGenerate, setShouldNavigateToGenerate] = useState(false);
  const [calendarView, setCalendarView] = useState<CalendarViewMode>("month");

  const updatePreferences = <Key extends keyof CalendarPreferences>(
    key: Key,
    value: CalendarPreferences[Key]
  ) => {
    setPreferences((current) => ({ ...current, [key]: value }));
  };

  const currentUniversity = getProfileUniversity(profile);
  const currentCourse = getProfileCourse(profile);
  const profileName = getProfileDisplayName(profile);
  const hasContext =
    currentUniversity.trim().length > 0 && currentCourse.trim().length > 0;

  const isStep1Complete =
    preferences.subject.trim().length > 0 && preferences.examDate.length > 0;
  const isStep2Complete =
    preferences.busyDays.length > 0 &&
    preferences.preferredWindow.trim().length > 0;
  const isStep3Complete = preferences.studyIntensity.trim().length > 0;
  const isStep4Complete = hasContext;
  const isFinalConfirmed = isWizardConfirmed;
  const completedStepFlags = [
    isStep1Complete,
    isStep2Complete,
    isStep3Complete,
    isStep4Complete,
    isFinalConfirmed,
  ];
  const completedSetupSteps = completedStepFlags.slice(0, totalSetupSteps);
  const progress = completedStepFlags.filter(Boolean).length * progressPerStep;
  const remainingSetupSteps =
    totalSetupSteps - completedSetupSteps.filter(Boolean).length;
  const remainingStepsLabel =
    remainingSetupSteps === 1
      ? "1 passaggio da completare prima della generazione."
      : `${remainingSetupSteps} passaggi da completare prima della generazione.`;

  useEffect(() => {
    if (!shouldNavigateToGenerate) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      router.push("/calendar/generate");
    });

    return () => window.cancelAnimationFrame(frame);
  }, [router, shouldNavigateToGenerate]);

  const isStepValid = (() => {
    if (currentStep === 1) {
      return isStep1Complete;
    }
    if (currentStep === 2) {
      return isStep2Complete;
    }
    if (currentStep === 3) {
      return isStep3Complete;
    }
    if (currentStep === 4) {
      return isStep4Complete;
    }
    return true;
  })();

  const saveWithContext = () => {
    const nextPreferences: CalendarPreferences = {
      ...preferences,
      universityName: currentUniversity,
      courseName: currentCourse,
    };
    setPreferences(nextPreferences);
    saveCalendarPreferences(nextPreferences);
    return nextPreferences;
  };

  const handleNext = () => {
    if (!isStepValid || currentStep >= totalSteps) {
      return;
    }

    setIsWizardConfirmed(false);
    setShouldNavigateToGenerate(false);
    saveWithContext();
    setCurrentStep((step) => step + 1);
  };

  const handleBack = () => {
    if (currentStep <= 1) {
      return;
    }

    setIsWizardConfirmed(false);
    setShouldNavigateToGenerate(false);
    setCurrentStep((step) => step - 1);
  };

  const handleSubmit = () => {
    const isReadyToGenerate =
      isStep1Complete && isStep2Complete && isStep3Complete && isStep4Complete;
    if (!isReadyToGenerate) {
      return;
    }

    setIsWizardConfirmed(true);
    saveWithContext();
    setShouldNavigateToGenerate(true);
  };

  const today = useMemo(() => new Date(), []);
  const contextualDate = formatFullDate(today);
  const preferredWindowLabel =
    studyWindowOptions.find((option) => option.id === preferences.preferredWindow)
      ?.label ?? preferences.preferredWindow;
  const intensityLabel =
    intensityOptions.find((option) => option.id === preferences.studyIntensity)
      ?.label ?? preferences.studyIntensity;
  const suggestedBlocks = buildSuggestedBlocks(preferences);
  const hasExam = isStep1Complete;

  const editorTitle =
    currentStep === 1
      ? "Inserisci il primo esame"
      : currentStep === 2
        ? "Racconta la tua disponibilita"
        : currentStep === 3
          ? "Definisci il ritmo del piano"
          : currentStep === 4
            ? "Conferma il contesto accademico"
            : "Rivedi la bozza prima della generazione";

  const editorDescription =
    currentStep === 1
      ? "Partiamo da un esame reale: da qui il calendario smette di essere vuoto e diventa operativo."
      : currentStep === 2
        ? "Segna i giorni piu complessi e la fascia in cui preferisci studiare."
        : currentStep === 3
          ? "Scegli un'intensita sostenibile e il limite massimo nei giorni piu liberi."
          : currentStep === 4
            ? "Universita e corso danno contesto al piano e lo rendono piu credibile."
            : "Controlliamo il riepilogo finale prima di costruire la prima bozza del calendario.";

  return (
    <div className="space-y-8 pb-6 md:space-y-10">
      <div className="relative overflow-hidden rounded-[32px] border border-ink/8 bg-surface-strong/90 px-6 py-7 shadow-soft md:px-8 md:py-9">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(37,109,109,0.14),transparent_55%)]" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
              Calendario UniFlow
            </p>
            <div className="space-y-3">
              <h1 className="font-display text-4xl leading-tight text-ink md:text-5xl">
                {hasExam
                  ? `Calendario di ${profileName}`
                  : "Un calendario pulito, pronto a partire dal primo esame."}
              </h1>
              <p className="max-w-2xl text-[15px] leading-7 text-muted">
                {hasExam
                  ? "Gestisci esame, disponibilita e ritmo in un workspace essenziale, ordinato e pronto a generare il tuo primo piano."
                  : "Il profilo e configurato. Inserisci un esame reale per trasformare questa vista in un piano di studio davvero personalizzato."}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="rounded-full border border-ink/8 bg-paper/80 px-4 py-2 text-sm text-muted">
              {contextualDate}
            </div>
            <Button
              label={hasExam ? "Aggiungi esame" : "Aggiungi il primo esame"}
              className="px-6 py-3"
              onClick={() => setCurrentStep(1)}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.95fr)]">
        <Card className="overflow-hidden border-ink/8 bg-surface-strong/95 p-0">
          <CalendarPreviewCard
            view={calendarView}
            onViewChange={setCalendarView}
            referenceDate={today}
            examDate={preferences.examDate}
            examLabel={preferences.subject || "Esame"}
            emptyState={
              hasExam
                ? undefined
                : {
                    actionLabel: "Aggiungi il primo esame",
                    eyebrow: "Empty state",
                    title: "Nessun esame ancora inserito",
                    description:
                      "Il profilo e gia pronto. Aggiungi il primo esame per iniziare a distribuire sessioni, priorita e blocchi studio nel calendario.",
                    onAction: () => setCurrentStep(1),
                  }
            }
          />
        </Card>

        <div className="space-y-5">
          <Card className="border-ink/8 bg-surface-strong/95 p-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              Prossimi esami
            </p>
            {hasExam ? (
              <div className="mt-5 rounded-[26px] border border-ink/8 bg-paper/80 px-4 py-4">
                <p className="text-base font-semibold text-ink">{preferences.subject}</p>
                <p className="mt-1 text-sm text-muted">{formatExamDate(preferences.examDate)}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted">
                  Prima bozza in preparazione
                </p>
              </div>
            ) : (
              <p className="mt-4 text-sm leading-6 text-muted">
                Nessun esame presente. La sezione si popola non appena inserisci il primo obiettivo reale.
              </p>
            )}
          </Card>

          <Card className="border-ink/8 bg-surface-strong/95 p-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              Blocchi studio suggeriti
            </p>
            <div className="mt-5 space-y-3">
              {suggestedBlocks.map((block) => (
                <div
                  key={block}
                  className="rounded-[24px] border border-ink/8 bg-paper/75 px-4 py-3.5"
                >
                  <p className="text-sm leading-6 text-ink">{block}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="border-ink/8 bg-surface-strong/95 p-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              Riepilogo personale
            </p>
            <div className="mt-5 grid gap-3">
              <div className="rounded-[24px] border border-ink/8 bg-paper/75 px-4 py-3.5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Profilo</p>
                <p className="mt-2 text-sm font-semibold text-ink">{profileName}</p>
              </div>
              <div className="rounded-[24px] border border-ink/8 bg-paper/75 px-4 py-3.5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Percorso</p>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {currentUniversity || "Universita da definire"}
                </p>
                <p className="mt-1 text-sm text-muted">{currentCourse || "Corso da definire"}</p>
              </div>
              <div className="rounded-[24px] border border-ink/8 bg-paper/75 px-4 py-3.5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Disponibilita</p>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {preferences.busyDays.length} giorni alleggeriti
                </p>
                <p className="mt-1 text-sm text-muted">
                  Fascia preferita: {preferredWindowLabel || "da definire"}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card className="overflow-hidden border-ink/8 bg-surface-strong/95 p-0">
        <div className="border-b border-ink/8 px-6 py-6 md:px-8 md:py-7">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)] lg:items-end">
            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.26em] text-muted">
                Setup piano
              </p>
              <h2 className="text-3xl font-semibold text-ink">{editorTitle}</h2>
              <p className="max-w-2xl text-[15px] leading-7 text-muted">
                {editorDescription}
              </p>
              <p className="text-sm leading-6 text-muted">
                {currentStep === totalSteps
                  ? "L'ultimo check prima della generazione del piano."
                  : remainingSetupSteps === 0
                    ? "Tutto pronto per il riepilogo finale."
                    : remainingStepsLabel}
              </p>
            </div>
            <div className="rounded-[28px] border border-ink/8 bg-paper/75 p-5">
              <WizardProgress
                currentStep={currentStep}
                totalSteps={totalSteps}
                progress={progress}
              />
            </div>
          </div>
        </div>

        <div className="space-y-8 px-6 py-6 md:px-8 md:py-8">
          {currentStep === 1 ? (
            <div className="grid gap-8 lg:grid-cols-2">
              <PreferenceField
                label="Esame o materia"
                description="L'obiettivo principale attorno a cui costruire il piano."
              >
                <input
                  value={preferences.subject}
                  onChange={(event) => updatePreferences("subject", event.target.value)}
                  placeholder="Es. Economia e Management"
                  className="w-full rounded-[24px] border border-ink/10 bg-paper px-4 py-3.5 text-[15px] text-ink outline-none transition focus:border-accent"
                />
              </PreferenceField>

              <PreferenceField
                label="Data dell'esame"
                description="Serve per distribuire il lavoro con un ritmo credibile."
              >
                <input
                  type="date"
                  value={preferences.examDate}
                  onChange={(event) => updatePreferences("examDate", event.target.value)}
                  className="w-full rounded-[24px] border border-ink/10 bg-paper px-4 py-3.5 text-[15px] text-ink outline-none transition focus:border-accent"
                />
              </PreferenceField>
            </div>
          ) : null}

          {currentStep === 2 ? (
            <div className="space-y-8">
              <PreferenceField
                label="Giorni da alleggerire"
                description="Seleziona i giorni in cui vuoi tenere un carico piu leggero."
              >
                <SelectableChips
                  multiple
                  value={preferences.busyDays}
                  onChange={(value) => updatePreferences("busyDays", value as BusyDay[])}
                  options={busyDayOptions}
                />
              </PreferenceField>

              <PreferenceField
                label="Fascia preferita"
                description="Il momento della giornata in cui vuoi concentrare la parte principale dello studio."
              >
                <SelectableChips
                  value={preferences.preferredWindow}
                  onChange={(value) =>
                    updatePreferences("preferredWindow", value as StudyWindowPreference)
                  }
                  options={studyWindowOptions}
                />
              </PreferenceField>
            </div>
          ) : null}

          {currentStep === 3 ? (
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
              <PreferenceField
                label="Intensita del piano"
                description="Scegli il livello che rappresenta meglio il ritmo che vuoi sostenere."
              >
                <SelectableChips
                  value={preferences.studyIntensity}
                  onChange={(value) =>
                    updatePreferences("studyIntensity", value as StudyIntensity)
                  }
                  options={intensityOptions}
                />
              </PreferenceField>

              <PreferenceField
                label="Ore massime nei giorni liberi"
                description="Un limite semplice per non trasformare il piano in qualcosa di poco realistico."
              >
                <div className="space-y-3">
                  <input
                    type="range"
                    min={2}
                    max={8}
                    value={preferences.maxStudyHoursOnFreeDay}
                    onChange={(event) =>
                      updatePreferences(
                        "maxStudyHoursOnFreeDay",
                        Number(event.target.value)
                      )
                    }
                    className="w-full accent-accent"
                  />
                  <div className="rounded-[24px] border border-ink/10 bg-paper px-4 py-3.5 text-[15px] font-semibold text-ink">
                    Fino a {preferences.maxStudyHoursOnFreeDay} ore nei giorni piu liberi
                  </div>
                </div>
              </PreferenceField>
            </div>
          ) : null}

          {currentStep === 4 ? (
            <div className="space-y-8">
              <PreferenceField
                label="Universita e corso"
                description="Questi dati completano il contesto accademico usato dal planner."
              >
                <div className="rounded-[28px] border border-ink/10 bg-paper/70 p-5">
                  <UniversityCoursePicker />
                </div>
              </PreferenceField>
              <div className="rounded-[24px] border border-dashed border-ink/10 bg-paper/40 px-4 py-3.5 text-[15px]">
                <UniversityCourseContext emptyLabel="Seleziona universita e corso per completare il contesto del piano." />
              </div>
            </div>
          ) : null}

          {currentStep === 5 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-[26px] border border-ink/10 bg-paper px-5 py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Esame</p>
                <p className="mt-2 text-base font-semibold text-ink">
                  {preferences.subject || "Da definire"}
                </p>
                <p className="mt-1 text-sm text-muted">{formatExamDate(preferences.examDate)}</p>
              </div>
              <div className="rounded-[26px] border border-ink/10 bg-paper px-5 py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Disponibilita</p>
                <p className="mt-2 text-base font-semibold text-ink">
                  {preferredWindowLabel || "Da definire"}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {preferences.busyDays.length > 0
                    ? `${preferences.busyDays.length} giorni alleggeriti`
                    : "Nessun giorno alleggerito"}
                </p>
              </div>
              <div className="rounded-[26px] border border-ink/10 bg-paper px-5 py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Ritmo</p>
                <p className="mt-2 text-base font-semibold text-ink">
                  {intensityLabel || "Da definire"}
                </p>
                <p className="mt-1 text-sm text-muted">
                  Fino a {preferences.maxStudyHoursOnFreeDay} ore nei giorni piu liberi
                </p>
              </div>
              <div className="rounded-[26px] border border-ink/10 bg-paper px-5 py-5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Contesto</p>
                <p className="mt-2 text-base font-semibold text-ink">
                  {currentUniversity || "Universita da definire"}
                </p>
                <p className="mt-1 text-sm text-muted">{currentCourse || "Corso da definire"}</p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/8 px-6 py-6 md:px-8">
          <p className="max-w-2xl text-sm leading-6 text-muted">
            {currentStep < totalSteps
              ? "Costruiamo il piano un passaggio alla volta. L'interfaccia resta leggera, ma la configurazione resta completa."
              : "Tutto pronto. Conferma il riepilogo per passare alla generazione della prima bozza operativa."}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              label="Indietro"
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 1}
            />
            {currentStep < totalSteps ? (
              <Button
                label="Avanti"
                onClick={handleNext}
                disabled={!isStepValid}
              />
            ) : (
              <Button
                label="Genera calendario personalizzato"
                onClick={handleSubmit}
                disabled={!isStepValid}
              />
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
