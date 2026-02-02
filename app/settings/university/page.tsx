"use client";

import { useEffect, useMemo, useState } from "react";
import Card from "../../../components/ui/Card";
import SearchableCombobox, {
  type ComboboxOption,
} from "../../../components/ui/SearchableCombobox";
import SectionHeader from "../../../components/ui/SectionHeader";

type UniversityResult = {
  id: string;
  name: string;
  city: string | null;
  province: string | null;
};

type CourseResult = {
  id: number;
  name: string;
  class_code: string | null;
  campus_city: string | null;
};

const DEBOUNCE_MS = 250;

export default function UniversitySettingsPage() {
  const [universityQuery, setUniversityQuery] = useState("");
  const [universityOptions, setUniversityOptions] = useState<ComboboxOption[]>(
    []
  );
  const [universityLoading, setUniversityLoading] = useState(false);
  const [selectedUniversity, setSelectedUniversity] =
    useState<ComboboxOption | null>(null);

  const [courseQuery, setCourseQuery] = useState("");
  const [courseOptions, setCourseOptions] = useState<ComboboxOption[]>([]);
  const [courseLoading, setCourseLoading] = useState(false);
  const [selectedCourse, setSelectedCourse] =
    useState<ComboboxOption | null>(null);

  useEffect(() => {
    const trimmed = universityQuery.trim();
    if (!trimmed) {
      setUniversityOptions([]);
      setUniversityLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setUniversityLoading(true);
        const response = await fetch(
          `/api/universities?query=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          setUniversityOptions([]);
          return;
        }
        const data = (await response.json()) as UniversityResult[];
        setUniversityOptions(
          data.map((item) => ({
            id: item.id,
            label: item.name,
            description: [item.city, item.province].filter(Boolean).join(" · "),
          }))
        );
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setUniversityOptions([]);
        }
      } finally {
        setUniversityLoading(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [universityQuery]);

  useEffect(() => {
    const trimmed = courseQuery.trim();
    if (!trimmed || !selectedUniversity) {
      setCourseOptions([]);
      setCourseLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setCourseLoading(true);
        const response = await fetch(
          `/api/courses?universityId=${encodeURIComponent(
            selectedUniversity.id
          )}&query=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          setCourseOptions([]);
          return;
        }
        const data = (await response.json()) as CourseResult[];
        setCourseOptions(
          data.map((item) => ({
            id: String(item.id),
            label: item.name,
            description: [item.class_code, item.campus_city]
              .filter(Boolean)
              .join(" · "),
          }))
        );
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setCourseOptions([]);
        }
      } finally {
        setCourseLoading(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [courseQuery, selectedUniversity]);

  const selectedUniversityLabel = useMemo(
    () => selectedUniversity?.label ?? "Nessuna universita selezionata",
    [selectedUniversity]
  );

  const selectedCourseLabel = useMemo(
    () => selectedCourse?.label ?? "Nessun corso selezionato",
    [selectedCourse]
  );

  return (
    <div className="space-y-10">
      <SectionHeader
        eyebrow="Impostazioni"
        title="Universita e corso"
        description="Cerca il tuo ateneo e il corso di laurea tramite i dati ufficiali del MUR."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <Card className="space-y-6">
          <SearchableCombobox
            label="Universita"
            placeholder="Inizia a digitare il nome dell ateneo"
            query={universityQuery}
            onQueryChange={(value) => {
              setUniversityQuery(value);
              if (selectedUniversity && value !== selectedUniversity.label) {
                setSelectedUniversity(null);
                setCourseQuery("");
                setSelectedCourse(null);
                setCourseOptions([]);
              }
            }}
            options={universityOptions}
            selectedId={selectedUniversity?.id}
            onSelect={(option) => {
              setSelectedUniversity(option);
              setUniversityQuery(option.label);
              setCourseQuery("");
              setSelectedCourse(null);
              setCourseOptions([]);
            }}
            loading={universityLoading}
            emptyMessage="Nessun ateneo trovato"
          />

          <SearchableCombobox
            label="Corso di laurea"
            placeholder={
              selectedUniversity
                ? "Digita il nome del corso"
                : "Seleziona prima un ateneo"
            }
            query={courseQuery}
            onQueryChange={(value) => {
              setCourseQuery(value);
              if (selectedCourse && value !== selectedCourse.label) {
                setSelectedCourse(null);
              }
            }}
            options={courseOptions}
            selectedId={selectedCourse?.id}
            onSelect={(option) => {
              setSelectedCourse(option);
              setCourseQuery(option.label);
            }}
            loading={courseLoading}
            disabled={!selectedUniversity}
            emptyMessage="Nessun corso trovato"
          />
        </Card>

        <Card className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            Riepilogo selezione
          </p>
          <div>
            <p className="text-sm text-muted">Universita scelta</p>
            <p className="text-base font-semibold text-ink">
              {selectedUniversityLabel}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted">Corso scelto</p>
            <p className="text-base font-semibold text-ink">
              {selectedCourseLabel}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
