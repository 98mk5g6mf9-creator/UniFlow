"use client";

import { useMemo } from "react";
import { defaultProfile, type ProfileData } from "../../lib/profile-default";
import { loadProfile, saveProfile } from "../../lib/profile-store";
import {
  useUniversityCourseAutocomplete,
  type UniversityCourseSelection,
} from "./useUniversityCourseAutocomplete";

interface UseUniversityCoursePickerOptions {
  onProfileChange?: (profile: ProfileData) => void;
  initialSelection?: Partial<UniversityCourseSelection>;
  onSelectionChange?: (selection: UniversityCourseSelection) => void;
  persistToProfile?: boolean;
}

const emptySelection: UniversityCourseSelection = {
  universityId: "",
  universityName: "",
  universityCode: "",
  courseId: "",
  courseName: "",
  classNumber: "",
};

export type { UniversityCourseSelection } from "./useUniversityCourseAutocomplete";

export function useUniversityCoursePicker({
  onProfileChange,
  initialSelection,
  onSelectionChange,
  persistToProfile = true,
}: UseUniversityCoursePickerOptions) {
  const storedProfile = useMemo(
    () =>
      persistToProfile
        ? loadProfile()
        : { ...defaultProfile, ...emptySelection, university: "", course: "" },
    [persistToProfile]
  );

  const resolvedSelection = useMemo<UniversityCourseSelection>(
    () => ({
      ...emptySelection,
      universityId:
        initialSelection?.universityId ?? storedProfile.universityId ?? "",
      universityName:
        initialSelection?.universityName ?? storedProfile.universityName ?? "",
      universityCode:
        initialSelection?.universityCode ?? storedProfile.universityCode ?? "",
      courseId: initialSelection?.courseId ?? storedProfile.courseId ?? "",
      courseName:
        initialSelection?.courseName ?? storedProfile.courseName ?? "",
      classNumber:
        initialSelection?.classNumber ?? storedProfile.classNumber ?? "",
    }),
    [initialSelection, storedProfile]
  );

  return useUniversityCourseAutocomplete({
    initialSelection: resolvedSelection,
    onSelectionChange: (selection) => {
      onSelectionChange?.(selection);

      if (!persistToProfile) {
        return;
      }

      const next = saveProfile({
        universityId: selection.universityId,
        universityCode: selection.universityCode,
        universityName: selection.universityName,
        university: selection.universityName,
        courseId: selection.courseId,
        courseName: selection.courseName,
        course: selection.courseName,
        classNumber: selection.classNumber,
      });

      onProfileChange?.(next);
    },
  });
}
