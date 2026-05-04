import Button from "../ui/Button";

export default function HomeFaqCta() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-28 overflow-hidden rounded-[2rem] border border-[#e2ebe5] bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(246,250,247,0.96))] px-5 py-7 shadow-[0_22px_52px_rgba(84,113,93,0.06)] md:px-8"
    >
      <div className="absolute right-8 top-0 h-24 w-56 rounded-full bg-[radial-gradient(circle,rgba(213,229,220,0.62),rgba(213,229,220,0))] blur-2xl" />
      <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="max-w-[34rem]">
          <h2 className="font-display text-[1.7rem] leading-[1.06] tracking-[-0.04em] text-[#262b25] md:text-[2.1rem]">
            Hai ancora dubbi?
          </h2>
          <p className="mt-2 text-[15px] leading-7 text-[#67736c]">
            Abbiamo raccolto le risposte alle domande più comuni su UniFlow.
          </p>
        </div>
        <Button
          href="/faq"
          label="Leggi tutte le FAQ →"
          variant="secondary"
          className="w-fit rounded-[1rem] border-[#d6e2da] bg-white px-5 py-3 text-[#426453] shadow-[0_12px_28px_rgba(84,113,93,0.04)] hover:bg-[#f5faf7] hover:text-[#35584b]"
        />
      </div>
    </section>
  );
}
