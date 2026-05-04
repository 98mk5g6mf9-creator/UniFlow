import type { ChatMessage } from "../../lib/mock-data";

interface ChatMessageListProps {
  messages: ChatMessage[];
  emptyMessage?: string;
}

export default function ChatMessageList({
  messages,
  emptyMessage,
}: ChatMessageListProps) {
  return (
    <div className="space-y-3">
      {messages.map((message) => (
        <div key={message.id} className="rounded-2xl bg-paper p-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-ink">{message.author}</p>
            <span className="text-xs text-muted">{message.time}</span>
          </div>
          <p className="text-xs text-muted">{message.role}</p>
          <p className="text-sm text-ink">{message.text}</p>
        </div>
      ))}
      {messages.length === 0 && emptyMessage ? (
        <p className="text-sm text-muted">{emptyMessage}</p>
      ) : null}
    </div>
  );
}
