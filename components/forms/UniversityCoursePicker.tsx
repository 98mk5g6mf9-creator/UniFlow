"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import SearchableCombobox, {
  type ComboboxOption,
} from "../ui/SearchableCombobox";
import { loadProfile, saveProfile } from "../../lib/profile-store";
import type { ProfileData } from "../../lib/profile-default";

type UniversityApiItem = {
  id: string;
  name: string;
  city?: string;
  code?: string;
};

type CourseApiItem = {
  id: string;
  name: string;
  universityId: string;
  universityName: string;
  classNumber?: string;
  className?: string;
  degreeType?: string;
};

interface UniversityCoursePickerProps {
  onProfileChange?: (profile: ProfileData) => void;
}

export default function UniversityCoursePicker({
  onProfileChange,
}: UniversityCoursePickerProps) {
  const initialProfile = useMemo(() => loadProfile(), []);
  const [universityQuery, setUniversityQuery] = useState(
    initialProfile.universityName ?? ""
  );
  const [courseQuery, setCourseQuery] = useState(
    initialProfile.courseName ?? ""
  );
  const [universities, setUniversities] = useState<UniversityApiItem[]>([]);
  const [courses, setCourses] = useState<CourseApiItem[]>([]);
  const [selectedUniversity, setSelectedUniversity] =
    useState<UniversityApiItem | null>(
      initialProfile.universityId
        ? {
            id: initialProfile.universityId,
            name: initialProfile.universityName,
          }
        : null
    );
  const [selectedCourse, setSelectedCourse] = useState<CourseApiItem | null>(
    initialProfile.courseId
      ? {
          id: initialProfile.courseId,
          universityId: initialProfile.universityId,
          universityName: initialProfile.universityName,
          name: initialProfile.courseName,
          classNumber: initialProfile.classNumber,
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
      fetch(`/api/universities?q=${encodeURIComponent(value)}`, {
        signal: controller.signal,
      })
        .then((response) => (response.ok ? response.json() : []))
        .then((data: UniversityApiItem[]) => setUniversities(data))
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

    if (!selectedUniversity || !value.trim()) {
      setCourses([]);
      setLoadingCourses(false);
      return;
    }

    setLoadingCourses(true);
    const controller = new AbortController();
    courseAbort.current = controller;
    courseTimeout.current = setTimeout(() => {
      fetch(
        `/api/courses?universityId=${encodeURIComponent(
          selectedUniversity.id
        )}&q=${encodeURIComponent(value)}`,
        { signal: controller.signal }
      )
        .then((response) => (response.ok ? response.json() : []))
        .then((data: CourseApiItem[]) => setCourses(data))
        .catch(() => setCourses([]))
        .finally(() => setLoadingCourses(false));
    }, 200);
  };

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
        description: course.classNumber
          ? `Classe ${course.classNumber}`
          : course.universityName,
      })),
    [courses]
  );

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
    const next = saveProfile({
      universityId: chosen.id,
      universityCode: chosen.code ?? chosen.id,
      universityName: chosen.name,
      university: chosen.name,
      courseId: "",
      courseName: "",
      course: "",
      classNumber: "",
    });
    onProfileChange?.(next);
  };

  const handleCourseSelect = (option: ComboboxOption) => {
    const chosen = courses.find((item) => item.id === option.id);
    if (!chosen) {
      return;
    }
    setSelectedCourse(chosen);
    setCourseQuery(chosen.name);
    const next = saveProfile({
      courseId: chosen.id,
      courseName: chosen.name,
      course: chosen.name,
      classNumber: chosen.classNumber ?? "",
    });
    onProfileChange?.(next);
  };

  const helper =
    selectedUniversity && selectedCourse
      ? `Universita ${selectedUniversity.name}, corso ${selectedCourse.name}`
      : "Seleziona universita e corso per aggiornare il profilo.";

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
            ? "Cerca corso per l'ateneo"
            : "Seleziona prima l'ateneo"
        }
        query={courseQuery}
        onQueryChange={handleCourseQueryChange}
        options={courseOptions}
        selectedId={selectedCourse?.id ?? null}
        onSelect={handleCourseSelect}
        loading={loadingCourses}
        disabled={!selectedUniversity}
        emptyMessage="Nessun corso trovato"
      />
      <p className="text-sm text-muted">{helper}</p>
    </div>
  );
}
