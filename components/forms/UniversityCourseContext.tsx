"use client";

import { useSyncExternalStore } from "react";
import { defaultProfile } from "../../lib/profile-default";
import { getProfileSnapshot, subscribeProfile } from "../../lib/profile-store";
import { cn } from "../../lib/utils";

type UniversityCourseContextProps = {
  className?: string;
  emptyLabel?: string;
};

export default function UniversityCourseContext({
  className,
  emptyLabel = "Nessuna selezione attiva.",
}: UniversityCourseContextProps) {
  const profile = useSyncExternalStore(
    subscribeProfile,
    getProfileSnapshot,
    () => defaultProfile
  );

  const hasUniversity = Boolean(profile.universityId);
  const hasCourse = Boolean(profile.courseId);

  if (!hasUniversity && !hasCourse) {
    return <p className={cn("text-sm text-muted", className)}>{emptyLabel}</p>;
  }

  const university = profile.universityName || profile.university;
  const course = profile.courseName || profile.course;
  const detail = [university, course].filter(Boolean).join(" · ");

  return (
    <p className={cn("text-sm text-muted", className)}>
      Attuale: {detail}
    </p>
  );
}
