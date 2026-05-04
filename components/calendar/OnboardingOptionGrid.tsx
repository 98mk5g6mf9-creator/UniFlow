"use client";

import { cn } from "../../lib/utils";

export type OnboardingStepOption<Value extends string> = {
  value: Value;
  label: string;
};

interface OnboardingOptionGridProps<Value extends string> {
  options: OnboardingStepOption<Value>[];
  selectedValue: Value | "";
  onSelect: (value: Value) => void;
}

export default function OnboardingOptionGrid<Value extends string>({
  options,
  selectedValue,
  onSelect,
}: OnboardingOptionGridProps<Value>) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {options.map((option) => {
        const selected = option.value === selectedValue;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onSelect(option.value)}
            className={cn(
              "rounded-3xl border px-5 py-5 text-left transition duration-200",
              selected
                ? "border-accent/25 bg-accent/10 shadow-soft"
                : "border-ink/10 bg-paper hover:border-ink/15 hover:bg-surface"
            )}
          >
            <p className="text-base font-semibold text-ink">{option.label}</p>
          </button>
        );
      })}
    </div>
  );
}
