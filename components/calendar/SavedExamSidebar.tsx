"use client";

import Button from "../ui/Button";
import Card from "../ui/Card";
import Tag from "../ui/Tag";
import type { CalendarPreferences } from "../../lib/calendar-planner";
import type { SavedExam, SavedExamStatus } from "../../lib/exam-calendar-store";
import { cn } from "../../lib/utils";

function formatExamDate(value: string) {
  const date = new Date(`${value}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return "Data da definire";
  }

  return date.toLocaleDateString("it-IT", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getDaysRemainingLabel(value: string) {
  const date = new Date(`${value}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return "Data da definire";
  }

  const daysRemaining = Math.ceil((date.getTime() - Date.now()) / 86_400_000);

  if (daysRemaining < 0) {
    return "Sessione conclusa";
  }

  if (daysRemaining === 0) {
    return "Oggi";
  }

  if (daysRemaining === 1) {
    return "1 giorno";
  }

  return `${daysRemaining} giorni`;
}

function getStatusLabel(status: SavedExamStatus) {
  if (status === "completed") {
    return "Completato";
  }
  if (status === "behind") {
    return "In ritardo";
  }
  if (status === "in-progress") {
    return "In corso";
  }
  return "Da iniziare";
}

function getStatusClasses(status: SavedExamStatus) {
  if (status === "completed") {
    return "border-emerald-200 bg-emerald-50 text-emerald-700";
  }
  if (status === "behind") {
    return "border-amber-200 bg-amber-50 text-amber-700";
  }
  if (status === "in-progress") {
    return "border-accent/15 bg-accent/10 text-accent";
  }
  return "border-ink/10 bg-paper text-muted";
}

type SavedExamSidebarProps = {
  exams: Array<SavedExam & { resolvedStatus: SavedExamStatus }>;
  selectedExamId: string | null;
  draft: CalendarPreferences;
  hasProfileContext: boolean;
  profileStudyPath: string;
  onDraftChange: <Key extends keyof CalendarPreferences>(
    key: Key,
    value: CalendarPreferences[Key]
  ) => void;
  onResetDraft: () => void;
  onSaveDraft: () => void;
  onSelectExam: (examId: string) => void;
  onOpenPlan: (examId: string) => void;
  onGeneratePlan: (examId: string) => void;
  onRegeneratePlan: (examId: string) => void;
};

export default function SavedExamSidebar({
  exams,
  selectedExamId,
  draft,
  hasProfileContext,
  profileStudyPath,
  onDraftChange,
  onResetDraft,
  onSaveDraft,
  onSelectExam,
  onOpenPlan,
  onGeneratePlan,
  onRegeneratePlan,
}: SavedExamSidebarProps) {
  const isEditingExisting = Boolean(selectedExamId);

  return (
    <div className="space-y-5">
      <Card className="border-ink/8 bg-surface-strong/95 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              Esami salvati
            </p>
            <h2 className="mt-2 text-xl font-semibold text-ink">Esami e piani</h2>
          </div>
          <Button label="Nuovo esame" variant="ghost" onClick={onResetDraft} />
        </div>

        <div className="mt-5 space-y-3">
          {exams.length > 0 ? (
            exams.map((exam) => (
              <div
                key={exam.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectExam(exam.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelectExam(exam.id);
                  }
                }}
                className={cn(
                  "w-full cursor-pointer rounded-[26px] border px-4 py-4 text-left transition",
                  exam.id === selectedExamId
                    ? "border-accent/25 bg-accent/5"
                    : "border-ink/8 bg-paper/75 hover:border-accent/15"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold text-ink">{exam.name}</p>
                    <p className="mt-1 text-sm text-muted">{formatExamDate(exam.examDate)}</p>
                  </div>
                  <Tag className={getStatusClasses(exam.resolvedStatus)}>
                    {getStatusLabel(exam.resolvedStatus)}
                  </Tag>
                </div>

                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted">
                  {getDaysRemainingLabel(exam.examDate)}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    label={exam.plan ? "Apri piano" : "Genera piano"}
                    className="px-4 py-2"
                    onClick={(event) => {
                      event.stopPropagation();
                      if (exam.plan) {
                        onOpenPlan(exam.id);
                        return;
                      }
                      onGeneratePlan(exam.id);
                    }}
                  />
                  {exam.plan ? (
                    <Button
                      label="Rigenera"
                      variant="ghost"
                      className="px-4 py-2"
                      onClick={(event) => {
                        event.stopPropagation();
                        onRegeneratePlan(exam.id);
                      }}
                    />
                  ) : null}
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-[26px] border border-dashed border-ink/10 bg-paper/60 px-4 py-5">
              <p className="text-sm leading-6 text-muted">
                Nessun esame salvato. Inserisci il primo esame per popolare il calendario.
              </p>
            </div>
          )}
        </div>
      </Card>

      <Card className="border-ink/8 bg-surface-strong/95 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              Setup piano
            </p>
            <h3 className="mt-2 text-xl font-semibold text-ink">
              {isEditingExisting ? "Modifica esame" : "Aggiungi esame"}
            </h3>
          </div>
          {hasProfileContext ? <Tag>{profileStudyPath}</Tag> : null}
        </div>

        <div className="mt-5 space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-medium text-ink">Nome esame</span>
            <input
              value={draft.subject}
              onChange={(event) => onDraftChange("subject", event.target.value)}
              placeholder="Es. Diritto privato"
              className="w-full rounded-[22px] border border-ink/10 bg-paper px-4 py-3 text-[15px] text-ink outline-none transition focus:border-accent"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-ink">Data esame</span>
            <input
              type="date"
              value={draft.examDate}
              onChange={(event) => onDraftChange("examDate", event.target.value)}
              className="w-full rounded-[22px] border border-ink/10 bg-paper px-4 py-3 text-[15px] text-ink outline-none transition focus:border-accent"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-ink">Finestra preferita</span>
              <select
                value={draft.preferredWindow}
                onChange={(event) =>
                  onDraftChange("preferredWindow", event.target.value as CalendarPreferences["preferredWindow"])
                }
                className="w-full rounded-[22px] border border-ink/10 bg-paper px-4 py-3 text-[15px] text-ink outline-none transition focus:border-accent"
              >
                <option value="morning">Mattina</option>
                <option value="afternoon">Pomeriggio</option>
                <option value="evening">Sera</option>
              </select>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-ink">Intensita</span>
              <select
                value={draft.studyIntensity}
                onChange={(event) =>
                  onDraftChange("studyIntensity", event.target.value as CalendarPreferences["studyIntensity"])
                }
                className="w-full rounded-[22px] border border-ink/10 bg-paper px-4 py-3 text-[15px] text-ink outline-none transition focus:border-accent"
              >
                <option value="light">Light</option>
                <option value="balanced">Balanced</option>
                <option value="focused">Focused</option>
                <option value="intensive">Intensive</option>
              </select>
            </label>
          </div>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-ink">Giorni da alleggerire</span>
            <div className="grid grid-cols-2 gap-2">
              {[
                ["monday", "Lunedi"],
                ["tuesday", "Martedi"],
                ["wednesday", "Mercoledi"],
                ["thursday", "Giovedi"],
                ["friday", "Venerdi"],
                ["saturday", "Sabato"],
                ["sunday", "Domenica"],
              ].map(([value, label]) => {
                const isActive = draft.busyDays.includes(
                  value as CalendarPreferences["busyDays"][number]
                );

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() =>
                      onDraftChange(
                        "busyDays",
                        isActive
                          ? draft.busyDays.filter((day) => day !== value)
                          : [
                              ...draft.busyDays,
                              value as CalendarPreferences["busyDays"][number],
                            ]
                      )
                    }
                    className={cn(
                      "rounded-full border px-3 py-2 text-sm transition",
                      isActive
                        ? "border-accent/20 bg-accent/10 text-accent"
                        : "border-ink/10 bg-paper text-muted hover:text-ink"
                    )}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-ink">
              Ore massime nei giorni liberi: {draft.maxStudyHoursOnFreeDay}
            </span>
            <input
              type="range"
              min={2}
              max={8}
              value={draft.maxStudyHoursOnFreeDay}
              onChange={(event) =>
                onDraftChange("maxStudyHoursOnFreeDay", Number(event.target.value))
              }
              className="w-full accent-accent"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            label={isEditingExisting ? "Aggiorna esame" : "Salva esame"}
            onClick={onSaveDraft}
            disabled={!draft.subject.trim() || !draft.examDate}
          />
          {isEditingExisting ? (
            <Button
              label="Nuovo"
              variant="ghost"
              onClick={onResetDraft}
            />
          ) : null}
        </div>
      </Card>
    </div>
  );
}
