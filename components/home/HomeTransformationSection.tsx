import Card from "../ui/Card";
import SectionHeader from "../ui/SectionHeader";

const comparison = [
  {
    title: "Without UniFlow",
    items: [
      "Notes across tabs and chats",
      "No clear sequence for preparation",
      "Progress feels guessed, not visible",
    ],
    tone: "bg-white/80",
  },
  {
    title: "With UniFlow",
    items: [
      "One exam workspace",
      "A recommended path for each phase",
      "Community, notes, and progress connected",
    ],
    tone: "bg-[#eef7ef]",
  },
];

export default function HomeTransformationSection() {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div className="space-y-5">
        <SectionHeader
          eyebrow="What changes"
          title="From scattered preparation to a calmer system."
          description="UniFlow replaces fragmented study habits with a more structured flow for planning, collecting materials, asking for help, and tracking progress."
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {comparison.map((block) => (
          <Card
            key={block.title}
            className={`border-[#dce8dd] ${block.tone} shadow-[0_22px_50px_rgba(40,84,58,0.05)]`}
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[#6f8171]">
              {block.title}
            </p>
            <div className="mt-5 space-y-3">
              {block.items.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#dce8dd] bg-white/88 px-4 py-4 text-sm leading-6 text-[#5c6d5d]"
                >
                  {item}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
