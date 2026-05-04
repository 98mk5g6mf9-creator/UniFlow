"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  buildCourseSearchUrl,
  buildUniversitySearchUrl,
  type CourseSearchItem,
  type UniversitySearchItem,
} from "../../lib/university-course-api";
import type { ComboboxOption } from "../ui/SearchableCombobox";

export type UniversityCourseSelection = {
  universityId: string;
  universityName: string;
  universityCode: string;
  courseId: string;
  courseName: string;
  classNumber: string;
};

const emptySelection: UniversityCourseSelection = {
  universityId: "",
  universityName: "",
  universityCode: "",
  courseId: "",
  courseName: "",
  classNumber: "",
};

interface UseUniversityCourseAutocompleteOptions {
  initialSelection?: Partial<UniversityCourseSelection>;
  onSelectionChange?: (selection: UniversityCourseSelection) => void;
}

export function useUniversityCourseAutocomplete({
  initialSelection,
  onSelectionChange,
}: UseUniversityCourseAutocompleteOptions) {
  const resolvedSelection = useMemo<UniversityCourseSelection>(
    () => ({
      ...emptySelection,
      ...initialSelection,
    }),
    [initialSelection]
  );

  const [universityQuery, setUniversityQuery] = useState(
    resolvedSelection.universityName
  );
  const [courseQuery, setCourseQuery] = useState(resolvedSelection.courseName);
  const [universities, setUniversities] = useState<UniversitySearchItem[]>([]);
  const [courses, setCourses] = useState<CourseSearchItem[]>([]);
  const [selectedUniversity, setSelectedUniversity] =
    useState<UniversitySearchItem | null>(
      resolvedSelection.universityId
        ? {
            id: resolvedSelection.universityId,
            name: resolvedSelection.universityName,
            code: resolvedSelection.universityCode,
          }
        : null
    );
  const [selectedCourse, setSelectedCourse] = useState<CourseSearchItem | null>(
    resolvedSelection.courseId
      ? {
          id: resolvedSelection.courseId,
          universityId: resolvedSelection.universityId,
          universityName: resolvedSelection.universityName,
          name: resolvedSelection.courseName,
          classNumber: resolvedSelection.classNumber,
        }
      : null
  );
  const [loadingUniversities, setLoadingUniversities] = useState(false);
  const [loadingCourses, setLoadingCourses] = useState(false);

  const universityAbort = useRef<AbortController | null>(null);
  const courseAbort = useRef<AbortController | null>(null);
  const universityTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const courseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      universityAbort.current?.abort();
      courseAbort.current?.abort();
      if (universityTimeout.current) {
        clearTimeout(universityTimeout.current);
      }
      if (courseTimeout.current) {
        clearTimeout(courseTimeout.current);
      }
    };
  }, []);

  const universityOptions = useMemo<ComboboxOption[]>(
    () =>
      universities.map((university) => ({
        id: university.id,
        label: university.name,
        description: university.city ? university.city : university.code ?? "",
      })),
    [universities]
  );

  const courseOptions = useMemo<ComboboxOption[]>(
    () =>
      courses.map((course) => ({
        id: course.id,
        label: course.name,
        description: course.universityName,
      })),
    [courses]
  );

  const helper =
    selectedUniversity && selectedCourse
      ? `Universita ${selectedUniversity.name}, corso ${selectedCourse.name}`
      : selectedUniversity
        ? `Stai cercando corsi solo per ${selectedUniversity.name}.`
        : "Puoi cercare un corso globalmente oppure selezionare prima un ateneo per restringere i risultati.";

  const notifySelectionChange = (selection: UniversityCourseSelection) => {
    onSelectionChange?.(selection);
  };

  const handleUniversityQueryChange = (value: string) => {
    setUniversityQuery(value);
    if (universityTimeout.current) {
      clearTimeout(universityTimeout.current);
    }
    universityAbort.current?.abort();

    if (!value.trim()) {
      setUniversities([]);
      setLoadingUniversities(false);
      return;
    }

    setLoadingUniversities(true);
    const controller = new AbortController();
    universityAbort.current = controller;
    universityTimeout.current = setTimeout(() => {
      fetch(buildUniversitySearchUrl(value), {
        signal: controller.signal,
      })
        .then((response) => (response.ok ? response.json() : []))
        .then((data: UniversitySearchItem[]) => setUniversities(data))
        .catch(() => setUniversities([]))
        .finally(() => setLoadingUniversities(false));
    }, 200);
  };

  const handleCourseQueryChange = (value: string) => {
    setCourseQuery(value);
    if (courseTimeout.current) {
      clearTimeout(courseTimeout.current);
    }
    courseAbort.current?.abort();

    if (!value.trim()) {
      setCourses([]);
      setLoadingCourses(false);
      return;
    }

    setLoadingCourses(true);
    const controller = new AbortController();
    courseAbort.current = controller;
    courseTimeout.current = setTimeout(() => {
      fetch(buildCourseSearchUrl(selectedUniversity?.id ?? "", value), {
        signal: controller.signal,
      })
        .then((response) => (response.ok ? response.json() : []))
        .then((data: CourseSearchItem[]) => setCourses(data))
        .catch(() => setCourses([]))
        .finally(() => setLoadingCourses(false));
    }, 200);
  };

  const handleUniversitySelect = (option: ComboboxOption) => {
    const chosen = universities.find((item) => item.id === option.id);
    if (!chosen) {
      return;
    }

    setSelectedUniversity(chosen);
    setUniversityQuery(chosen.name);
    setSelectedCourse(null);
    setCourseQuery("");
    setCourses([]);

    notifySelectionChange({
      universityId: chosen.id,
      universityCode: chosen.code ?? chosen.id,
      universityName: chosen.name,
      courseId: "",
      courseName: "",
      classNumber: "",
    });
  };

  const handleCourseSelect = (option: ComboboxOption) => {
    const chosen = courses.find((item) => item.id === option.id);
    if (!chosen) {
      return;
    }

    const resolvedUniversity = {
      id: chosen.universityId,
      name: chosen.universityName,
    };

    setSelectedUniversity(resolvedUniversity);
    setUniversityQuery(chosen.universityName);
    setSelectedCourse(chosen);
    setCourseQuery(chosen.name);

    notifySelectionChange({
      universityId: chosen.universityId,
      universityName: chosen.universityName,
      universityCode: chosen.universityId,
      courseId: chosen.id,
      courseName: chosen.name,
      classNumber: chosen.classNumber ?? "",
    });
  };

  return {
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
  };
}
