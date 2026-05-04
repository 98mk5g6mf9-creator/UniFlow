import Button from "../ui/Button";
import SectionHeader from "../ui/SectionHeader";
import Tag from "../ui/Tag";

export default function HomeFinalCta() {
  return (
    <section className="rounded-[2.5rem] border border-[#dce8dd] bg-[#f7fbf6] px-6 py-10 shadow-[0_24px_60px_rgba(40,84,58,0.06)] md:px-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-4">
          <Tag className="border-[#d4e3d5] bg-white text-[#356447]">
            Built for exam preparation
          </Tag>
          <SectionHeader
            title="Prepare with more clarity, and walk into the exam with less noise."
            description="UniFlow brings the path, the materials, the community, and the progress into one refined workflow for students."
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            href="/community"
            label="Get started"
            variant="primary"
            className="bg-[#2f6a44] px-6 py-3 text-white hover:bg-[#255437]"
          />
          <Button
            href="/community"
            label="See student discussions"
            variant="secondary"
            className="border-[#d4e3d5] bg-white px-6 py-3 text-[#244532] hover:bg-[#f2f8f2]"
          />
        </div>
      </div>
    </section>
  );
}
