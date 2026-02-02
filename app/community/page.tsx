import Link from "next/link";
import UniversityCourseContext from "../../components/forms/UniversityCourseContext";
import UniversityCoursePicker from "../../components/forms/UniversityCoursePicker";
import Card from "../../components/ui/Card";
import SectionHeader from "../../components/ui/SectionHeader";
import Tag from "../../components/ui/Tag";
import { courses, globalChat, universities } from "../../lib/mock-data";

export default function CommunityPage() {
  return (
    <div className="space-y-12">
      <SectionHeader
        eyebrow="Community"
        title="Chat sempre attiva, filtrata per contesto"
        description="Passa dal canale globale a quello del tuo campus o corso con un click."
      />

      <Card className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            Filtri community
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-ink">
            Universita e corso in primo piano
          </h3>
          <p className="mt-2 text-sm text-muted">
            Imposta l&apos;ateneo per rendere piu rilevanti chat e suggerimenti.
          </p>
        </div>
        <UniversityCoursePicker />
        <UniversityCourseContext emptyLabel="Seleziona universita e corso per filtrare i canali." />
      </Card>

      <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-ink">Chat globale</h3>
            <Tag className="bg-accent/10 text-accent">3 nuovi messaggi</Tag>
          </div>
          <div className="space-y-3">
            {globalChat.map((message) => (
              <div key={message.id} className="rounded-2xl bg-paper p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-ink">
                    {message.author}
                  </p>
                  <span className="text-xs text-muted">{message.time}</span>
                </div>
                <p className="text-xs text-muted">{message.role}</p>
                <p className="text-sm text-ink">{message.text}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="space-y-4">
            <h3 className="text-lg font-semibold text-ink">Chat universita</h3>
            <div className="space-y-3">
              {universities.map((university) => (
                <Link
                  key={university.id}
                  href={`/community/university/${university.id}`}
                  className="flex items-center justify-between rounded-2xl border border-ink/10 bg-surface px-4 py-3 text-sm text-ink transition hover:bg-paper"
                >
                  <span>{university.name}</span>
                  <span className="text-xs text-muted">{university.city}</span>
                </Link>
              ))}
            </div>
          </Card>
          <Card className="space-y-4">
            <h3 className="text-lg font-semibold text-ink">Chat corso</h3>
            <div className="space-y-3">
              {courses.map((course) => (
                <Link
                  key={course.id}
                  href={`/community/course/${course.id}`}
                  className="flex items-center justify-between rounded-2xl border border-ink/10 bg-surface px-4 py-3 text-sm text-ink transition hover:bg-paper"
                >
                  <span>{course.name}</span>
                  <span className="text-xs text-muted">{course.area}</span>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
