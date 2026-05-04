import Tag from "../ui/Tag";

interface DiscussionCardProps {
  activity: string;
  participants: string;
  summary: string;
  tag: string;
  title: string;
}

export default function DiscussionCard({
  activity,
  participants,
  summary,
  tag,
  title,
}: DiscussionCardProps) {
  return (
    <div className="rounded-3xl border border-ink/10 bg-paper/75 p-5 transition hover:bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tag className="bg-accent/10 text-accent">{tag}</Tag>
        <p className="text-xs text-muted">{activity}</p>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{summary}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted">
        <span>{participants}</span>
        <span>Discussione aperta</span>
      </div>
    </div>
  );
}
