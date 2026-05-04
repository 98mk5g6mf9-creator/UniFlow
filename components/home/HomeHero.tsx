import ExamWorkspacePreview from "./ExamWorkspacePreview";
import Button from "../ui/Button";

export default function HomeHero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-28 overflow-hidden rounded-[2.9rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.97),rgba(246,250,247,0.99))] px-5 pb-8 pt-6 shadow-[0_40px_100px_rgba(84,113,93,0.10)] md:px-7 lg:min-h-[860px] lg:px-8 lg:pb-12"
    >
      <div className="absolute inset-x-[24%] top-[-4%] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(213,232,221,0.78),rgba(213,232,221,0))] blur-3xl" />
      <div className="absolute right-[-12%] top-[8%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(209,231,223,0.72),rgba(209,231,223,0))] blur-3xl" />
      <div className="absolute left-[-10%] bottom-[-12%] h-[360px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(204,226,215,0.50),rgba(204,226,215,0))] blur-3xl" />

      <div className="relative z-10 grid gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
        <div className="max-w-[640px] px-3 pt-6 md:px-4 lg:px-5 lg:pt-14">
          <div className="inline-flex rounded-full border border-[#d6e4db] bg-white/82 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[#62736a] shadow-[0_10px_22px_rgba(79,102,88,0.08)]">
            Community, appunti e progressi
          </div>

          <h1 className="mt-6 max-w-[620px] font-display text-[3.15rem] leading-[0.94] tracking-[-0.05em] text-[#262522] md:text-[4.55rem] lg:text-[5rem]">
            Organizza il tuo studio con community, appunti e progressi.
            <span className="mt-4 block text-[#5f8074] drop-shadow-[0_14px_28px_rgba(113,149,138,0.18)]">
              Non studi più da solo.
            </span>
          </h1>

          <p className="mt-7 max-w-[600px] text-lg leading-8 text-[#656c67] md:text-[1.08rem]">
            UniFlow riunisce i materiali utili, le conversazioni giuste e un aiuto
            rapido in un hub pulito, pensato per chi vuole prepararsi con piu
            chiarezza e meno dispersione.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button
              href="/auth?mode=register"
              label="Apri sul browser"
              variant="primary"
              className="min-h-[54px] bg-[#71958a] px-7 text-[1.02rem] text-white shadow-[0_14px_28px_rgba(113,149,138,0.24)] hover:bg-[#638378]"
            />
          </div>
        </div>

        <div className="relative min-h-[580px] lg:min-h-[760px]">
          <ExamWorkspacePreview />
        </div>
      </div>
    </section>
  );
}
