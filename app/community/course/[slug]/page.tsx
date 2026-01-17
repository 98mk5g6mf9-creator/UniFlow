import Link from "next/link";
import { notFound } from "next/navigation";
import Card from "../../../../components/ui/Card";
import SectionHeader from "../../../../components/ui/SectionHeader";
import Tag from "../../../../components/ui/Tag";
import { courses, courseChats } from "../../../../lib/mock-data";

interface CourseChatPageProps {
  params: { slug: string };
}

export default function CourseChatPage({ params }: CourseChatPageProps) {
  const course = courses.find((item) => item.id === params.slug);
  if (!course) {
    notFound();
  }

  const messages = courseChats[course.id] ?? [];

  return (
    <div className="space-y-10">
      <SectionHeader
        eyebrow="Chat corso"
        title={course.name}
        description={`${course.area} - ${course.semesters} semestri`}
      />

      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <Tag className="bg-accent-2/15 text-accent-2">Materia</Tag>
          <Link href="/community" className="text-sm text-muted">
            Torna alla community
          </Link>
        </div>
        <div className="space-y-3">
          {messages.map((message) => (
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
          {messages.length === 0 ? (
            <p className="text-sm text-muted">Chat vuota, avvia tu la conversazione.</p>
          ) : null}
        </div>
      </Card>
    </div>
  );
}
