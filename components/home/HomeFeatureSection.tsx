import Card from "../ui/Card";
import SectionHeader from "../ui/SectionHeader";

const features = [
  {
    title: "Community",
    description:
      "Stay close to students preparing the same exam, compare approaches, and ask sharper questions with real context.",
    metric: "24 active discussions",
  },
  {
    title: "Notes",
    description:
      "Keep summaries, exercises, and useful resources attached to the exam so your materials stay readable and easy to revisit.",
    metric: "Notes grouped by topic",
  },
  {
    title: "Recommended study path",
    description:
      "Follow a guided flow that helps you decide what to study now, what to review later, and how to stay consistent.",
    metric: "6-week preparation route",
  },
  {
    title: "Progress tracking",
    description:
      "Read your preparation clearly, spot weak areas early, and keep momentum without relying on scattered tools.",
    metric: "Live preparation signals",
  },
];

function FeatureIcon({ index }: { index: number }) {
  const icons = [
    <path key="community" d="M7.5 10.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0Zm6.8.4a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM5.7 17c.5-1.7 2.1-2.9 3.9-2.9 1.8 0 3.4 1.2 3.9 2.9m1-.6c.4-1.1 1.5-1.9 2.7-1.9s2.3.8 2.7 1.9" />,
    <path key="notes" d="M8 7.5h8m-8 4h8m-8 4h5m-6.5 4.5h9A2.5 2.5 0 0 0 18 17.5v-11A2.5 2.5 0 0 0 15.5 4h-9A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20Z" />,
    <path key="path" d="M7 17.5A2.5 2.5 0 1 0 7 12.5a2.5 2.5 0 0 0 0 5Zm10-6A2.5 2.5 0 1 0 17 6.5a2.5 2.5 0 0 0 0 5ZM9.2 14.3l5.7-3.6" />,
    <path key="progress" d="M6 17V9.5m6 7.5V6m6 11v-5.5M4.5 20h15" />,
  ];

  return (
    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#cfe0d0] bg-white text-[#29553a]">
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {icons[index]}
      </svg>
    </span>
  );
}

export default function HomeFeatureSection() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="How UniFlow helps you"
        title="Everything important stays around the exam."
        description="UniFlow is designed so preparation does not split across disconnected tools. Each part supports the same exam workflow."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {features.map((feature, index) => (
          <Card
            key={feature.title}
            className="space-y-5 border-[#dce8dd] bg-[#fbfdfb] shadow-[0_22px_50px_rgba(40,84,58,0.06)]"
          >
            <FeatureIcon index={index} />
            <div className="space-y-3">
              <h3 className="text-2xl font-semibold text-[#244532]">
                {feature.title}
              </h3>
              <p className="text-[15px] leading-7 text-[#5c6d5d]">
                {feature.description}
              </p>
            </div>
            <p className="text-sm font-medium text-[#356447]">{feature.metric}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
