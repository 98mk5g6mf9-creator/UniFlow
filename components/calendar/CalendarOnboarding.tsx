"use client";

import { useMemo, useState } from "react";
import UniversityCourseContext from "../forms/UniversityCourseContext";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Tag from "../ui/Tag";
import PreferenceField from "./PreferenceField";
import SelectableChips from "./SelectableChips";
import TopicDifficultyEditor from "./TopicDifficultyEditor";
import WizardProgress from "./WizardProgress";
import {
  buildCalendarPreferencesFromOnboarding,
  buildExamPlanGeneratorInput,
  defaultCalendarOnboardingData,
  loadCalendarOnboardingData,
  markCalendarOnboardingCompleted,
  saveCalendarOnboardingData,
  saveCalendarOnboardingData as persistCalendarOnboardingData,
  syncTopicsWithCount,
  type CalendarOnboardingData,
} from "../../lib/calendar-onboarding-store";
import {
  createSavedExam,
  loadSavedExams,
  saveSavedExams,
  syncLegacyCalendarState,
} from "../../lib/exam-calendar-store";
import { getProfileCourse, getProfileUniversity } from "../../lib/profile-utils";
import { loadProfile } from "../../lib/profile-store";

interface CalendarOnboardingProps {
  onComplete: () => void;
}

const totalSteps = 5;

const stepMeta = [
  {
    id: 1,
    eyebrow: "Exam basics",
    title: "Partiamo dall'esame reale",
    description:
      "Bastano poche informazioni per capire urgenza, difficolta e punto di partenza.",
  },
  {
    id: 2,
    eyebrow: "Study load",
    title: "Misuriamo il carico senza complicarlo",
    description:
      "Argomenti, difficolta e materiali servono per distribuire studio, ripasso e priorita.",
  },
  {
    id: 3,
    eyebrow: "Time availability",
    title: "Usiamo solo il tempo che hai davvero",
    description:
      "Il piano deve stare dentro alle tue giornate, non il contrario.",
  },
  {
    id: 4,
    eyebrow: "Study style",
    title: "Diamo forma alle sessioni",
    description:
      "Qui definiamo teoria, esercizi, revisione finale e spazio di recupero.",
  },
  {
    id: 5,
    eyebrow: "Adaptation",
    title: "Prepariamo il piano a reggere anche gli imprevisti",
    description:
      "Ultime preferenze su promemoria e recupero automatico quando salta una giornata.",
  },
] as const;

function isStepValid(step: number, data: CalendarOnboardingData) {
  if (step === 1) {
    return Boolean(
      data.examName.trim() &&
        data.examDate &&
        data.examImportance &&
        data.currentLevel
    );
  }

  if (step === 2) {
    return Boolean(data.examDifficulty && data.topicCount > 0);
  }

  if (step === 3) {
    return Boolean(
      data.hoursPerDay > 0 &&
        data.availableDays.length > 0 &&
        data.sessionPreference
    );
  }

  if (step === 4) {
    return Boolean(
      data.studyStyle &&
        data.automaticRevision !== null &&
        data.finalRevisionDays > 0 &&
        data.includeBufferDays !== null
    );
  }

  return Boolean(data.missedDayStrategy && data.reminders);
}

function getInitialStep(data: CalendarOnboardingData) {
  for (let step = 1; step <= totalSteps; step += 1) {
    if (!isStepValid(step, data)) {
      return step;
    }
  }
  return totalSteps;
}

function getProgress(step: number) {
  return Math.round((step / totalSteps) * 100);
}

export default function CalendarOnboarding({
  onComplete,
}: CalendarOnboardingProps) {
  const initialData = useMemo(
    () =>
      typeof window === "undefined"
        ? defaultCalendarOnboardingData
        : loadCalendarOnboardingData(),
    []
  );
  const [currentStep, setCurrentStep] = useState(getInitialStep(initialData));
  const [data, setData] = useState<CalendarOnboardingData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateData = (updater: (current: CalendarOnboardingData) => CalendarOnboardingData) => {
    setData((current) => {
      const next = updater(current);
      persistCalendarOnboardingData(next);
      return next;
    });
  };

  const persistAndGo = (nextStep: number) => {
    saveCalendarOnboardingData(data);
    setCurrentStep(nextStep);
  };

  const handleSubmit = () => {
    if (!isStepValid(5, data) || isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    const profile = loadProfile();
    const preferences = buildCalendarPreferencesFromOnboarding(data, {
      universityName: getProfileUniversity(profile),
      courseName: getProfileCourse(profile),
    });
    const currentExams = loadSavedExams();
    const existingExam =
      currentExams.find(
        (exam) =>
          exam.name === preferences.subject && exam.examDate === preferences.examDate
      ) ?? null;
    const nextExam = {
      ...createSavedExam(preferences, existingExam?.id, existingExam?.plan),
      createdAt: existingExam?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const nextExams = existingExam
      ? currentExams.map((exam) => (exam.id === existingExam.id ? nextExam : exam))
      : [...currentExams, nextExam];

    saveSavedExams(nextExams);
    syncLegacyCalendarState(nextExam);
    saveCalendarOnboardingData(data);
    buildExamPlanGeneratorInput(data);
    markCalendarOnboardingCompleted();
    window.setTimeout(() => onComplete(), 180);
  };

  const currentStepMeta = stepMeta[currentStep - 1];
  const generatorPreview = buildExamPlanGeneratorInput(data);
  const isCurrentStepValid = isStepValid(currentStep, data);

  return (
    <div className="space-y-8 pb-6 md:space-y-10">
      <div className="relative overflow-hidden rounded-[32px] border border-ink/8 bg-surface-strong/92 px-6 py-7 shadow-soft md:px-8 md:py-9">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(37,109,109,0.14),transparent_55%)]" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <Tag className="bg-paper/85 text-ink">Study plan onboarding</Tag>
            <div className="space-y-3">
              <h1 className="font-display text-4xl leading-tight text-ink md:text-5xl">
                Costruiamo un piano d&apos;esame credibile in pochi step
              </h1>
              <p className="max-w-2xl text-[15px] leading-7 text-muted">
                UniFlow usa poche informazioni ma giuste: carico reale, tempo disponibile,
                ripasso finale e margine per gli imprevisti.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] border border-ink/8 bg-paper/80 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Contesto attivo</p>
            <UniversityCourseContext className="mt-2 text-sm leading-6 text-muted" />
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.85fr)]">
        <Card className="overflow-hidden border-ink/8 bg-surface-strong/95 p-0">
          <div className="border-b border-ink/8 px-6 py-6 md:px-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">
              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.26em] text-muted">
                  {currentStepMeta.eyebrow}
                </p>
                <h2 className="text-3xl font-semibold text-ink">{currentStepMeta.title}</h2>
                <p className="max-w-2xl text-[15px] leading-7 text-muted">
                  {currentStepMeta.description}
                </p>
              </div>
              <div className="rounded-[28px] border border-ink/8 bg-paper/75 p-5">
                <WizardProgress
                  currentStep={currentStep}
                  totalSteps={totalSteps}
                  progress={getProgress(currentStep)}
                />
              </div>
            </div>
          </div>

          <div className="space-y-8 px-6 py-6 md:px-8 md:py-8">
            {currentStep === 1 ? (
              <div className="grid gap-8 lg:grid-cols-2">
                <PreferenceField
                  label="Che esame vuoi preparare?"
                  description="L'obiettivo su cui costruire il primo piano."
                >
                  <input
                    value={data.examName}
                    onChange={(event) =>
                      updateData((current) => ({
                        ...current,
                        examName: event.target.value,
                      }))
                    }
                    placeholder="Es. Diritto Privato"
                    className="w-full rounded-[24px] border border-ink/10 bg-paper px-4 py-3.5 text-[15px] text-ink outline-none transition focus:border-accent"
                  />
                </PreferenceField>

                <PreferenceField
                  label="Quando e l'esame?"
                  description="Serve per distribuire studio, buffer e revisione finale."
                >
                  <input
                    type="date"
                    value={data.examDate}
                    onChange={(event) =>
                      updateData((current) => ({
                        ...current,
                        examDate: event.target.value,
                      }))
                    }
                    className="w-full rounded-[24px] border border-ink/10 bg-paper px-4 py-3.5 text-[15px] text-ink outline-none transition focus:border-accent"
                  />
                </PreferenceField>

                <PreferenceField
                  label="Quanto conta per te?"
                  description="Aiuta a decidere priorita e intensita."
                >
                  <SelectableChips
                    value={data.examImportance}
                    onChange={(value) =>
                      updateData((current) => ({
                        ...current,
                        examImportance: value as CalendarOnboardingData["examImportance"],
                      }))
                    }
                    options={[
                      { id: "low", label: "Low" },
                      { id: "medium", label: "Medium" },
                      { id: "high", label: "High" },
                    ]}
                  />
                </PreferenceField>

                <PreferenceField
                  label="A che punto sei?"
                  description="Evitiamo piani troppo aggressivi o troppo leggeri."
                >
                  <SelectableChips
                    value={data.currentLevel}
                    onChange={(value) =>
                      updateData((current) => ({
                        ...current,
                        currentLevel: value as CalendarOnboardingData["currentLevel"],
                      }))
                    }
                    options={[
                      { id: "not-started", label: "Not started" },
                      { id: "just-started", label: "Just started" },
                      { id: "halfway", label: "Halfway" },
                      { id: "almost-ready", label: "Almost ready" },
                    ]}
                  />
                </PreferenceField>
              </div>
            ) : null}

            {currentStep === 2 ? (
              <div className="space-y-8">
                <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
                  <PreferenceField
                    label="Quanti argomenti devi coprire?"
                    description="Puoi cambiare il numero in qualsiasi momento."
                  >
                    <div className="space-y-3">
                      <input
                        type="range"
                        min={1}
                        max={12}
                        value={data.topicCount}
                        onChange={(event) =>
                          updateData((current) => {
                            const topicCount = Number(event.target.value);
                            return {
                              ...current,
                              topicCount,
                              topics: syncTopicsWithCount(current.topics, topicCount),
                            };
                          })
                        }
                        className="w-full accent-accent"
                      />
                      <div className="rounded-[24px] border border-ink/10 bg-paper px-4 py-3 text-sm font-semibold text-ink">
                        {data.topicCount} topics
                      </div>
                    </div>
                  </PreferenceField>

                  <PreferenceField
                    label="Quanto ti sembra difficile l'esame nel complesso?"
                    description="Campo MVP essenziale: serve per regolare il ritmo di base."
                  >
                    <SelectableChips
                      value={data.examDifficulty}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          examDifficulty: value as CalendarOnboardingData["examDifficulty"],
                        }))
                      }
                      options={[
                        { id: "easy", label: "Easy" },
                        { id: "medium", label: "Medium" },
                        { id: "hard", label: "Hard" },
                      ]}
                    />
                  </PreferenceField>
                </div>

                <PreferenceField
                  label="Per ogni topic, quanto pesa?"
                  description="I nomi sono modificabili. Se hai fretta, lascia i placeholder e cambia solo la difficolta."
                >
                  <TopicDifficultyEditor
                    topics={data.topics}
                    onChange={(topics) =>
                      updateData((current) => ({
                        ...current,
                        topics,
                      }))
                    }
                  />
                </PreferenceField>

                <div className="grid gap-8 lg:grid-cols-2">
                  <PreferenceField
                    label="Che materiali hai?"
                    description="Serviranno a bilanciare teoria, esercizi e ripasso."
                  >
                    <SelectableChips
                      multiple
                      value={data.studyMaterials}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          studyMaterials: value as CalendarOnboardingData["studyMaterials"],
                        }))
                      }
                      options={[
                        { id: "notes", label: "Notes" },
                        { id: "slides", label: "Slides" },
                        { id: "textbook", label: "Textbook" },
                        { id: "exercises", label: "Exercises" },
                        { id: "nothing-yet", label: "Nothing yet" },
                      ]}
                    />
                  </PreferenceField>

                  <PreferenceField
                    label="Ci sono parti prioritarie o obbligatorie?"
                    description="Opzionale ma utile per dare precedenza ai blocchi piu delicati."
                  >
                    <textarea
                      value={data.priorityNotes}
                      onChange={(event) =>
                        updateData((current) => ({
                          ...current,
                          priorityNotes: event.target.value,
                        }))
                      }
                      rows={5}
                      placeholder="Es. capitoli 3 e 5, esercizi sui contratti, parte orale."
                      className="w-full rounded-[24px] border border-ink/10 bg-paper px-4 py-3.5 text-[15px] text-ink outline-none transition focus:border-accent"
                    />
                  </PreferenceField>
                </div>
              </div>
            ) : null}

            {currentStep === 3 ? (
              <div className="space-y-8">
                <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
                  <PreferenceField
                    label="Quante ore realistiche al giorno?"
                    description="Meglio sottostimare un po' che costruire un piano fragile."
                  >
                    <div className="space-y-3">
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={data.hoursPerDay}
                        onChange={(event) =>
                          updateData((current) => ({
                            ...current,
                            hoursPerDay: Number(event.target.value),
                          }))
                        }
                        className="w-full accent-accent"
                      />
                      <div className="rounded-[24px] border border-ink/10 bg-paper px-4 py-3 text-sm font-semibold text-ink">
                        {data.hoursPerDay} ore / giorno
                      </div>
                    </div>
                  </PreferenceField>

                  <PreferenceField
                    label="Quali giorni puoi davvero usare?"
                    description="Campo MVP essenziale: questi giorni definiscono la struttura del piano."
                  >
                    <SelectableChips
                      multiple
                      value={data.availableDays}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          availableDays: value as CalendarOnboardingData["availableDays"],
                        }))
                      }
                      options={[
                        { id: "monday", label: "Lun" },
                        { id: "tuesday", label: "Mar" },
                        { id: "wednesday", label: "Mer" },
                        { id: "thursday", label: "Gio" },
                        { id: "friday", label: "Ven" },
                        { id: "saturday", label: "Sab" },
                        { id: "sunday", label: "Dom" },
                      ]}
                    />
                  </PreferenceField>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                  <PreferenceField
                    label="Ci sono fasce da evitare?"
                    description="Se una fascia e off-limits, il planner la lascia fuori."
                  >
                    <SelectableChips
                      multiple
                      value={data.avoidSlots}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          avoidSlots: value as CalendarOnboardingData["avoidSlots"],
                        }))
                      }
                      options={[
                        { id: "morning", label: "Mattina" },
                        { id: "afternoon", label: "Pomeriggio" },
                        { id: "evening", label: "Sera" },
                      ]}
                    />
                  </PreferenceField>

                  <PreferenceField
                    label="Che tipo di sessioni preferisci?"
                    description="Short, medium o long: regoleremo densita e blocchi."
                  >
                    <SelectableChips
                      value={data.sessionPreference}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          sessionPreference:
                            value as CalendarOnboardingData["sessionPreference"],
                        }))
                      }
                      options={[
                        { id: "short", label: "Short sessions" },
                        { id: "medium", label: "Medium sessions" },
                        { id: "long", label: "Long sessions" },
                      ]}
                    />
                  </PreferenceField>
                </div>
              </div>
            ) : null}

            {currentStep === 4 ? (
              <div className="space-y-8">
                <div className="grid gap-8 lg:grid-cols-2">
                  <PreferenceField
                    label="Preferisci piu teoria, piu esercizi o un mix?"
                    description="Campo MVP essenziale per definire il taglio delle sessioni."
                  >
                    <SelectableChips
                      value={data.studyStyle}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          studyStyle: value as CalendarOnboardingData["studyStyle"],
                        }))
                      }
                      options={[
                        { id: "theory", label: "More theory" },
                        { id: "exercises", label: "More exercises" },
                        { id: "mix", label: "Mix" },
                      ]}
                    />
                  </PreferenceField>

                  <PreferenceField
                    label="Vuoi sessioni automatiche di revision?"
                    description="Consigliato per mantenere memoria attiva durante il percorso."
                  >
                    <SelectableChips
                      value={
                        data.automaticRevision === null
                          ? ""
                          : data.automaticRevision
                            ? "yes"
                            : "no"
                      }
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          automaticRevision: value === "yes",
                        }))
                      }
                      options={[
                        { id: "yes", label: "Yes" },
                        { id: "no", label: "No" },
                      ]}
                    />
                  </PreferenceField>
                </div>

                <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
                  <PreferenceField
                    label="Quanti giorni prima vuoi chiudere il programma?"
                    description="Campo MVP essenziale: questo diventa lo spazio per review finale."
                  >
                    <div className="space-y-3">
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={data.finalRevisionDays}
                        onChange={(event) =>
                          updateData((current) => ({
                            ...current,
                            finalRevisionDays: Number(event.target.value),
                          }))
                        }
                        className="w-full accent-accent"
                      />
                      <div className="rounded-[24px] border border-ink/10 bg-paper px-4 py-3 text-sm font-semibold text-ink">
                        {data.finalRevisionDays} giorni per review finale
                      </div>
                    </div>
                  </PreferenceField>

                  <PreferenceField
                    label="Vuoi buffer / recovery days?"
                    description="Campo MVP essenziale: protegge il piano dagli imprevisti."
                  >
                    <SelectableChips
                      value={
                        data.includeBufferDays === null
                          ? ""
                          : data.includeBufferDays
                            ? "yes"
                            : "no"
                      }
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          includeBufferDays: value === "yes",
                        }))
                      }
                      options={[
                        { id: "yes", label: "Yes, keep space" },
                        { id: "no", label: "No, keep it tight" },
                      ]}
                    />
                  </PreferenceField>
                </div>
              </div>
            ) : null}

            {currentStep === 5 ? (
              <div className="space-y-8">
                <div className="grid gap-8 lg:grid-cols-2">
                  <PreferenceField
                    label="Se salti un giorno, cosa deve fare il sistema?"
                    description="Default consigliato: far scorrere il piano per non creare compressioni irreali."
                  >
                    <SelectableChips
                      value={data.missedDayStrategy}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          missedDayStrategy:
                            value as CalendarOnboardingData["missedDayStrategy"],
                        }))
                      }
                      options={[
                        { id: "compress", label: "Compress the plan" },
                        { id: "move-forward", label: "Move the plan forward" },
                        {
                          id: "reduce-lower-priority",
                          label: "Reduce lower-priority tasks",
                        },
                      ]}
                    />
                  </PreferenceField>

                  <PreferenceField
                    label="Che intensita di reminders vuoi?"
                    description="Non cambia il piano, ma cambia quanto UniFlow ti accompagna."
                  >
                    <SelectableChips
                      value={data.reminders}
                      onChange={(value) =>
                        updateData((current) => ({
                          ...current,
                          reminders: value as CalendarOnboardingData["reminders"],
                        }))
                      }
                      options={[
                        { id: "light", label: "Light" },
                        { id: "normal", label: "Normal" },
                        { id: "strong", label: "Strong" },
                      ]}
                    />
                  </PreferenceField>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-[26px] border border-ink/10 bg-paper/80 p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">
                      Anteprima del piano
                    </p>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      {generatorPreview.availability.availableDays.length} giorni attivi alla
                      settimana, {generatorPreview.availability.hoursPerDay} ore realistiche al
                      giorno e {generatorPreview.strategy.finalRevisionDays} giorni finali dedicati
                      al ripasso.
                    </p>
                  </div>
                  <div className="rounded-[26px] border border-ink/10 bg-paper/80 p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">
                      Input MVP essenziali
                    </p>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      Nome esame, data, livello, difficolta, topics, ore/giorno, giorni
                      disponibili, stile di studio, review finale e buffer sono gia pronti per il
                      motore di generazione.
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/8 px-6 py-6 md:px-8">
            <p className="max-w-2xl text-sm leading-6 text-muted">
              {currentStep < totalSteps
                ? "I campi essenziali bastano per creare un piano MVP credibile. Gli altri raffinano revisioni, recupero e priorita."
                : "Tutto pronto: salviamo le preferenze, prepariamo il primo esame e lasciamo il piano pronto per la generazione."}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                label="Indietro"
                variant="ghost"
                onClick={() => persistAndGo(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1 || isSubmitting}
              />
              {currentStep < totalSteps ? (
                <Button
                  label="Avanti"
                  onClick={() => persistAndGo(currentStep + 1)}
                  disabled={!isCurrentStepValid}
                />
              ) : (
                <Button
                  label={isSubmitting ? "Preparazione..." : "Crea il mio setup"}
                  onClick={handleSubmit}
                  disabled={!isCurrentStepValid || isSubmitting}
                />
              )}
            </div>
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="border-ink/8 bg-surface-strong/95 p-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              Cosa usera il planner
            </p>
            <div className="mt-4 space-y-3">
              <div className="rounded-[24px] border border-ink/10 bg-paper/75 px-4 py-3.5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Esame</p>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {data.examName || "Nome esame"}
                </p>
              </div>
              <div className="rounded-[24px] border border-ink/10 bg-paper/75 px-4 py-3.5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Carico</p>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {data.topicCount} topics · {data.examDifficulty || "difficulty da definire"}
                </p>
              </div>
              <div className="rounded-[24px] border border-ink/10 bg-paper/75 px-4 py-3.5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Tempo</p>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {generatorPreview.availability.hoursPerDay}h/giorno ·{" "}
                  {generatorPreview.availability.availableDays.length} giorni disponibili
                </p>
              </div>
            </div>
          </Card>

          <Card className="border-ink/8 bg-surface-strong/95 p-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              Feeling del piano
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag>{data.studyStyle || "mix"}</Tag>
              <Tag>{data.sessionPreference || "medium"} sessions</Tag>
              <Tag>{data.includeBufferDays ? "buffer on" : "buffer off"}</Tag>
              <Tag>
                {data.automaticRevision ? "revision on" : "revision off"}
              </Tag>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">
              L&apos;obiettivo e generare un piano realistico, con priorita chiare e sessioni che
              non sembrano inventate.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
