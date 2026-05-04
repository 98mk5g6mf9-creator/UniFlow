import Link from "next/link";
import type { ReactNode } from "react";
import type { ChatMessage } from "../../lib/mock-data";
import Card from "../ui/Card";
import ChatMessageList from "./ChatMessageList";

interface ChatRoomCardProps {
  badge: ReactNode;
  backHref?: string;
  backLabel?: string;
  emptyMessage?: string;
  messages: ChatMessage[];
}

export default function ChatRoomCard({
  badge,
  backHref,
  backLabel,
  emptyMessage,
  messages,
}: ChatRoomCardProps) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div>{badge}</div>
        {backHref && backLabel ? (
          <Link href={backHref} className="text-sm text-muted">
            {backLabel}
          </Link>
        ) : null}
      </div>
      <ChatMessageList messages={messages} emptyMessage={emptyMessage} />
    </Card>
  );
}
