import { notFound } from "next/navigation";
import ChatRoomCard from "../../../../components/community/ChatRoomCard";
import SectionHeader from "../../../../components/ui/SectionHeader";
import Tag from "../../../../components/ui/Tag";
import { universities, universityChats } from "../../../../lib/mock-data";

interface UniversityChatPageProps {
  params: { slug: string };
}

export default function UniversityChatPage({ params }: UniversityChatPageProps) {
  const university = universities.find((item) => item.id === params.slug);
  if (!university) {
    notFound();
  }

  const messages = universityChats[university.id] ?? [];

  return (
    <div className="space-y-10">
      <SectionHeader
        eyebrow="Chat universita"
        title={university.name}
        description={`Campus ${university.city} - ${university.students} studenti`}
      />

      <ChatRoomCard
        badge={<Tag className="bg-accent/10 text-accent">Locale</Tag>}
        backHref="/community"
        backLabel="Torna alla community"
        messages={messages}
        emptyMessage="Chat vuota, avvia tu la conversazione."
      />
    </div>
  );
}
