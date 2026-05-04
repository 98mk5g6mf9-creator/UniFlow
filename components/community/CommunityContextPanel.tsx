"use client";

import SearchableCombobox, {
  type ComboboxOption,
} from "../ui/SearchableCombobox";
import { cn } from "../../lib/utils";

type ChatScope = "global" | "university" | "course";

type ScopeOption = {
  id: ChatScope;
  label: string;
  helper: string;
};

type CommunityContextPanelProps = {
  activeTitle: string;
  activeDetail: string;
  profileSummary: string;
  helper: string;
  scope: ChatScope;
  scopeOptions: ScopeOption[];
  onScopeChange: (scope: ChatScope) => void;
  universityQuery: string;
  onUniversityQueryChange: (value: string) => void;
  universityOptions: ComboboxOption[];
  selectedUniversityId: string | null;
  onUniversitySelect: (option: ComboboxOption) => void;
  loadingUniversities: boolean;
  courseQuery: string;
  onCourseQueryChange: (value: string) => void;
  courseOptions: ComboboxOption[];
  selectedCourseId: string | null;
  onCourseSelect: (option: ComboboxOption) => void;
  loadingCourses: boolean;
};

export default function CommunityContextPanel({
  activeTitle,
  activeDetail,
  profileSummary,
  helper,
  scope,
  scopeOptions,
  onScopeChange,
  universityQuery,
  onUniversityQueryChange,
  universityOptions,
  selectedUniversityId,
  onUniversitySelect,
  loadingUniversities,
  courseQuery,
  onCourseQueryChange,
  courseOptions,
  selectedCourseId,
  onCourseSelect,
  loadingCourses,
}: CommunityContextPanelProps) {
  return (
    <aside className="rounded-[2rem] border border-ink/10 bg-surface-strong/94 p-5 shadow-soft">
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
            Contesto chat
          </p>
          <h2 className="font-display text-2xl text-ink">Scegli dove parlare</h2>
          <p className="text-sm leading-6 text-muted">
            La sidebar cambia solo il contesto attivo. La chat resta sempre il focus.
          </p>
        </div>

        <div className="space-y-2">
          {scopeOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onScopeChange(option.id)}
              className={cn(
                "w-full rounded-2xl border px-4 py-3 text-left transition",
                scope === option.id
                  ? "border-accent/20 bg-accent text-paper"
                  : "border-ink/10 bg-paper text-ink hover:bg-surface"
              )}
            >
              <p className="text-sm font-semibold">{option.label}</p>
              <p
                className={cn(
                  "mt-1 text-xs leading-5",
                  scope === option.id ? "text-paper/80" : "text-muted"
                )}
              >
                {option.helper}
              </p>
            </button>
          ))}
        </div>

        {scope === "university" ? (
          <SearchableCombobox
            label="Seleziona universita"
            placeholder="Cerca ateneo"
            query={universityQuery}
            onQueryChange={onUniversityQueryChange}
            options={universityOptions}
            selectedId={selectedUniversityId}
            onSelect={onUniversitySelect}
            loading={loadingUniversities}
            emptyMessage="Nessuna universita trovata"
          />
        ) : null}

        {scope === "course" ? (
          <SearchableCombobox
            label="Seleziona corso"
            placeholder={
              selectedUniversityId
                ? "Cerca corso in questo ateneo"
                : "Cerca corso in tutti gli atenei"
            }
            query={courseQuery}
            onQueryChange={onCourseQueryChange}
            options={courseOptions}
            selectedId={selectedCourseId}
            onSelect={onCourseSelect}
            loading={loadingCourses}
            emptyMessage="Nessun corso trovato"
          />
        ) : null}

        <div className="rounded-[1.6rem] border border-ink/10 bg-paper px-4 py-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
            Attivo ora
          </p>
          <p className="mt-3 text-base font-semibold text-ink">{activeTitle}</p>
          <p className="mt-1 text-sm text-muted">{activeDetail}</p>
        </div>

        <div className="rounded-[1.6rem] border border-dashed border-ink/10 bg-surface px-4 py-4 text-sm text-muted">
          Profilo corrente: {profileSummary}
        </div>

        <p className="text-sm leading-6 text-muted">{helper}</p>
      </div>
    </aside>
  );
}
