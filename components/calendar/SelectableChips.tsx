import { cn } from "../../lib/utils";

type Option = {
  id: string;
  label: string;
};

interface SelectableChipsProps {
  multiple?: boolean;
  onChange: (value: string | string[]) => void;
  options: Option[];
  value: string | string[];
}

export default function SelectableChips({
  multiple = false,
  onChange,
  options,
  value,
}: SelectableChipsProps) {
  const selectedValues = Array.isArray(value) ? value : [value];

  const handleSelect = (id: string) => {
    if (!multiple) {
      onChange(id);
      return;
    }

    const next = selectedValues.includes(id)
      ? selectedValues.filter((item) => item !== id)
      : [...selectedValues, id];
    onChange(next);
  };

  return (
    <div className="flex flex-wrap gap-3">
      {options.map((option) => {
        const selected = selectedValues.includes(option.id);
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => handleSelect(option.id)}
            className={cn(
              "rounded-full border px-4 py-2.5 text-[15px] transition duration-200",
              selected
                ? "border-accent/20 bg-accent/10 text-ink"
                : "border-ink/10 bg-paper text-muted hover:bg-surface"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
