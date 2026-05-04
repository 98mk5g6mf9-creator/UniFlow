interface SettingsToggleRowProps {
  checked: boolean;
  description: string;
  onChange: () => void;
  title: string;
}

export default function SettingsToggleRow({
  checked,
  description,
  onChange,
  title,
}: SettingsToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-paper/70 px-4 py-4 transition hover:bg-paper/90">
      <div className="min-w-0 space-y-1">
        <p className="text-sm font-semibold text-ink">{title}</p>
        <p className="text-xs text-muted">{description}</p>
      </div>
      <button
        type="button"
        onClick={onChange}
        aria-pressed={checked}
        className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border transition ${
          checked
            ? "border-accent bg-accent/15"
            : "border-ink/10 bg-surface"
        }`}
      >
        <span
          className={`inline-block h-6 w-6 rounded-full transition ${
            checked
              ? "translate-x-7 bg-accent"
              : "translate-x-1 bg-paper shadow-sm"
          }`}
        />
      </button>
    </div>
  );
}
