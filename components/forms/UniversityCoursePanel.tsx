import type { ReactNode } from "react";
import Card from "../ui/Card";
import UniversityCourseContext from "./UniversityCourseContext";
import UniversityCoursePicker from "./UniversityCoursePicker";

interface UniversityCoursePanelProps {
  description: ReactNode;
  emptyLabel?: string;
  showContext?: boolean;
  title: string;
  eyebrow: string;
}

export default function UniversityCoursePanel({
  description,
  emptyLabel,
  showContext = false,
  title,
  eyebrow,
}: UniversityCoursePanelProps) {
  return (
    <Card className="space-y-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          {eyebrow}
        </p>
        <h3 className="mt-2 text-2xl font-semibold text-ink">{title}</h3>
        <p className="mt-2 text-sm text-muted">{description}</p>
      </div>
      <UniversityCoursePicker />
      {showContext ? <UniversityCourseContext emptyLabel={emptyLabel} /> : null}
    </Card>
  );
}
