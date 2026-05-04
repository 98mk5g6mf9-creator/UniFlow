interface ProfileFieldProps {
  description?: string;
  label: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "email" | "text";
  value: string;
}

export default function ProfileField({
  description,
  label,
  onChange,
  placeholder,
  type = "text",
  value,
}: ProfileFieldProps) {
  return (
    <label className="space-y-3 rounded-2xl border border-ink/10 bg-paper/70 p-4">
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">{label}</p>
        {description ? (
          <p className="text-xs text-muted">{description}</p>
        ) : null}
      </div>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-ink/10 bg-surface px-4 py-3 text-sm text-ink shadow-sm outline-none transition focus:border-accent focus:bg-paper"
      />
    </label>
  );
}
