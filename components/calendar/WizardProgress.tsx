interface WizardProgressProps {
  progress: number;
  currentStep: number;
  totalSteps: number;
}

export default function WizardProgress({
  progress,
  currentStep,
  totalSteps,
}: WizardProgressProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="text-base font-semibold text-ink">
          Step {currentStep} di {totalSteps}
        </p>
        <div className="text-right">
          <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
            Avanzamento wizard
          </p>
          <p className="mt-1 text-base font-semibold text-ink">{progress}%</p>
        </div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-paper">
        <div
          className="h-full rounded-full bg-accent transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-sm text-muted">
        Percentuale riferita al completamento dei 5 passaggi del percorso.
      </p>
    </div>
  );
}
