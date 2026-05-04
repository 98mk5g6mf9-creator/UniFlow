"use client";

import { useProfile } from "../../hooks/useProfile";
import {
  getProfileStudyPath,
  hasProfileStudyPath,
} from "../../lib/profile-utils";
import { cn } from "../../lib/utils";

type UniversityCourseContextProps = {
  className?: string;
  emptyLabel?: string;
};

export default function UniversityCourseContext({
  className,
  emptyLabel = "Nessuna selezione attiva.",
}: UniversityCourseContextProps) {
  const profile = useProfile();

  if (!hasProfileStudyPath(profile)) {
    return <p className={cn("text-sm text-muted", className)}>{emptyLabel}</p>;
  }

  const detail = getProfileStudyPath(profile);

  return (
    <p className={cn("text-sm text-muted", className)}>
      Attuale: {detail}
    </p>
  );
}
