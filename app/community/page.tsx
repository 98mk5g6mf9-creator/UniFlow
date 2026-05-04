import CommunityChatHub from "../../components/community/CommunityChatHub";

export default function CommunityPage() {
  return (
    <div className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
          UniFlow Community
        </p>
        <p className="text-sm leading-6 text-muted">
          Una community riprogettata come chat-first: contesto rapido a destra,
          conversazione ampia e pulita al centro.
        </p>
      </div>
      <CommunityChatHub />
    </div>
  );
}
