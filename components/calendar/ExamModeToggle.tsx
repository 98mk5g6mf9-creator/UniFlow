"use client";

import { cn } from "../../lib/utils";

export type ExamWorkspaceMode = "exam-calendar" | "study-plan";

type ExamModeToggleProps = {
  value: ExamWorkspaceMode;
  onChange: (value: ExamWorkspaceMode) => void;
  studyPlanDisabled?: boolean;
};

const options: Array<{ id: ExamWorkspaceMode; label: string }> = [
  { id: "exam-calendar", label: "Exam Calendar" },
  { id: "study-plan", label: "Study Plan" },
];

export default function ExamModeToggle({
  value,
  onChange,
  studyPlanDisabled,
}: ExamModeToggleProps) {
  return (
    <div className="inline-flex rounded-full border border-ink/10 bg-paper p-1">
      {options.map((option) => {
        const disabled = option.id === "study-plan" && studyPlanDisabled;

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => {
              if (!disabled) {
                onChange(option.id);
              }
            }}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition",
              option.id === value
                ? "bg-accent text-paper"
                : "text-muted hover:text-ink",
              disabled && "cursor-not-allowed opacity-50 hover:text-muted"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
