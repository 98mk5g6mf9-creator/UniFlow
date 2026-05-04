"use client";

import SearchableCombobox, {
} from "../ui/SearchableCombobox";
import type { ProfileData } from "../../lib/profile-default";
import {
  useUniversityCoursePicker,
  type UniversityCourseSelection,
} from "./useUniversityCoursePicker";

interface UniversityCoursePickerProps {
  onProfileChange?: (profile: ProfileData) => void;
  initialSelection?: Partial<UniversityCourseSelection>;
  onSelectionChange?: (selection: UniversityCourseSelection) => void;
  persistToProfile?: boolean;
}

export default function UniversityCoursePicker({
  onProfileChange,
  initialSelection,
  onSelectionChange,
  persistToProfile,
}: UniversityCoursePickerProps) {
  const {
    courseOptions,
    courseQuery,
    handleCourseQueryChange,
    handleCourseSelect,
    handleUniversityQueryChange,
    handleUniversitySelect,
    helper,
    loadingCourses,
    loadingUniversities,
    selectedCourse,
    selectedUniversity,
    universityOptions,
    universityQuery,
  } = useUniversityCoursePicker({
    onProfileChange,
    initialSelection,
    onSelectionChange,
    persistToProfile,
  });

  return (
    <div className="space-y-6">
      <SearchableCombobox
        label="Universita"
        placeholder="Cerca ateneo"
        query={universityQuery}
        onQueryChange={handleUniversityQueryChange}
        options={universityOptions}
        selectedId={selectedUniversity?.id ?? null}
        onSelect={handleUniversitySelect}
        loading={loadingUniversities}
        emptyMessage="Nessun ateneo trovato"
      />
      <SearchableCombobox
        label="Corso di laurea"
        placeholder={
          selectedUniversity
            ? "Cerca corso in questo ateneo"
            : "Cerca corso in tutti gli atenei"
        }
        query={courseQuery}
        onQueryChange={handleCourseQueryChange}
        options={courseOptions}
        selectedId={selectedCourse?.id ?? null}
        onSelect={handleCourseSelect}
        loading={loadingCourses}
        emptyMessage="Nessun corso trovato"
      />
      <p className="text-sm text-muted">{helper}</p>
    </div>
  );
}
