"use client";

import { type KeyboardEvent, useMemo, useState } from "react";
import { cn } from "../../lib/utils";

export type ComboboxOption = {
  id: string;
  label: string;
  description?: string;
};

interface SearchableComboboxProps {
  label: string;
  placeholder?: string;
  disabled?: boolean;
  query: string;
  onQueryChange: (value: string) => void;
  options: ComboboxOption[];
  selectedId?: string | null;
  onSelect: (option: ComboboxOption) => void;
  loading?: boolean;
  emptyMessage?: string;
}

export default function SearchableCombobox({
  label,
  placeholder,
  disabled,
  query,
  onQueryChange,
  options,
  selectedId,
  onSelect,
  loading,
  emptyMessage = "Nessun risultato",
}: SearchableComboboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const hasResults = options.length > 0;
  const showMenu = isOpen && (loading || hasResults || query.length > 0);

  const selectedIndex = useMemo(() => {
    if (!selectedId) {
      return -1;
    }
    return options.findIndex((option) => option.id === selectedId);
  }, [options, selectedId]);

  const resolvedActiveIndex = useMemo(() => {
    if (selectedIndex >= 0) {
      return selectedIndex;
    }
    if (options.length === 0) {
      return 0;
    }
    return Math.min(activeIndex, options.length - 1);
  }, [activeIndex, options.length, selectedIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!showMenu) {
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next =
        resolvedActiveIndex + 1 < options.length ? resolvedActiveIndex + 1 : 0;
      setActiveIndex(next);
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const next =
        resolvedActiveIndex - 1 >= 0
          ? resolvedActiveIndex - 1
          : options.length - 1;
      setActiveIndex(next);
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const option = options[resolvedActiveIndex];
      if (option) {
        onSelect(option);
        setIsOpen(false);
      }
    }
    if (event.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-xs uppercase tracking-[0.3em] text-muted">
        {label}
      </label>
      <div className="relative">
        <input
          value={query}
          onChange={(event) => {
            onQueryChange(event.target.value);
            setIsOpen(true);
            setActiveIndex(0);
          }}
          onFocus={() => {
            setIsOpen(true);
            setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
          }}
          onBlur={() => {
            setTimeout(() => setIsOpen(false), 120);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            "w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink shadow-sm outline-none transition focus:border-accent",
            disabled && "cursor-not-allowed bg-surface text-muted"
          )}
        />
        {showMenu ? (
          <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-lg">
            {loading ? (
              <div className="px-4 py-3 text-sm text-muted">Caricamento...</div>
            ) : null}
            {!loading && options.length === 0 ? (
              <div className="px-4 py-3 text-sm text-muted">
                {emptyMessage}
              </div>
            ) : null}
            {!loading
              ? options.map((option, index) => (
                  <button
                    key={option.id}
                    type="button"
                    onMouseDown={() => {
                      onSelect(option);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "flex w-full flex-col px-4 py-3 text-left text-sm transition",
                      index === resolvedActiveIndex
                        ? "bg-accent/10 text-ink"
                        : "text-ink hover:bg-surface",
                      option.id === selectedId && "font-semibold"
                    )}
                  >
                    <span>{option.label}</span>
                    {option.description ? (
                      <span className="text-xs text-muted">
                        {option.description}
                      </span>
                    ) : null}
                  </button>
                ))
              : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
