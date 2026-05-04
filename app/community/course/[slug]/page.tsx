import { notFound } from "next/navigation";
import ChatRoomCard from "../../../../components/community/ChatRoomCard";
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

      <ChatRoomCard
        badge={<Tag className="bg-accent-2/15 text-accent-2">Materia</Tag>}
        backHref="/community"
        backLabel="Torna alla community"
        messages={messages}
        emptyMessage="Chat vuota, avvia tu la conversazione."
      />
    </div>
  );
}
