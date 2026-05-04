import Tag from "../ui/Tag";

interface SettingsRowProps {
  description: string;
  title: string;
  value: string;
  valueTone?: "default" | "accent" | "warm";
}

const valueToneClasses: Record<NonNullable<SettingsRowProps["valueTone"]>, string> = {
  default: "bg-paper",
  accent: "bg-accent/10 text-accent",
  warm: "bg-accent-2/15 text-accent-2",
};

export default function SettingsRow({
  description,
  title,
  value,
  valueTone = "default",
}: SettingsRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-paper/70 px-4 py-4 transition hover:bg-paper/90">
      <div className="min-w-0 space-y-1">
        <p className="text-sm font-semibold text-ink">{title}</p>
        <p className="text-xs text-muted">{description}</p>
      </div>
      <Tag className={valueToneClasses[valueTone]}>{value}</Tag>
    </div>
  );
}
