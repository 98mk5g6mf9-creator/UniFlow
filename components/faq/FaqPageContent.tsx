"use client";

import { useId, useState } from "react";

const faqItems = [
  {
    question: "Cos’è UniFlow?",
    answer:
      "UniFlow è uno spazio per studenti universitari che unisce percorso di studio, appunti, community e progressi.",
  },
  {
    question: "UniFlow è gratis?",
    answer:
      "Sì, l’accesso alle funzioni principali è pensato per essere gratuito.",
  },
  {
    question: "Devo registrarmi per usarlo?",
    answer:
      "Puoi esplorare UniFlow liberamente. La registrazione serve per salvare preferenze, appunti e progressi.",
  },
  {
    question: "Come funzionano gli appunti?",
    answer:
      "Gli studenti possono trovare, salvare e condividere materiali utili legati al proprio corso.",
  },
  {
    question: "Gli appunti sono controllati?",
    answer:
      "I contenuti possono essere segnalati e moderati per mantenere la piattaforma ordinata e affidabile.",
  },
  {
    question: "Come funziona la community?",
    answer:
      "La community collega studenti dello stesso contesto per domande, confronto e supporto nello studio.",
  },
  {
    question: "Posso scegliere università, corso e anno?",
    answer:
      "Sì, UniFlow parte dal tuo percorso per mostrarti spazi e materiali più pertinenti.",
  },
  {
    question: "UniFlow è già disponibile?",
    answer:
      "UniFlow è in fase MVP: alcune aree sono già navigabili, altre arriveranno progressivamente.",
  },
  {
    question: "Posso usare UniFlow da telefono?",
    answer:
      "Sì, l’interfaccia è pensata per funzionare bene anche da smartphone.",
  },
  {
    question: "Come posso contattarvi?",
    answer:
      "Puoi scriverci a uniflow.italia@gmail.com o usare i canali social indicati nella pagina contatti.",
  },
];

export default function FaqPageContent() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative overflow-hidden rounded-[2.3rem] border border-[#e2ebe5] bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(248,251,249,0.9))] p-4 shadow-[0_24px_60px_rgba(84,113,93,0.05)] md:p-6">
      <div className="flex flex-col gap-3 border-b border-[#dfe8e1] px-2 pb-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#7a877f]">
            Domande Frequenti
          </p>
          <h2 className="font-display text-[2.1rem] leading-[1.02] tracking-[-0.04em] text-[#262b25] md:text-[2.8rem]">
            Tutto quello che serve per capire UniFlow.
          </h2>
        </div>
        <p className="max-w-[34rem] text-[15px] leading-7 text-[#67736c]">
          Risposte concise, visivamente leggere e organizzate per sciogliere i
          dubbi principali senza interrompere il ritmo della pagina.
        </p>
      </div>

      <div className="mt-4">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `${baseId}-panel-${index}`;
          const buttonId = `${baseId}-button-${index}`;

          return (
            <article
              key={item.question}
              className={`border-b border-[#dce6de] py-2 last:border-b-0 ${
                isOpen
                  ? "bg-[linear-gradient(180deg,rgba(247,250,248,0.64),rgba(255,255,255,0))]"
                  : ""
              }`}
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() =>
                  setOpenIndex((current) => (current === index ? -1 : index))
                }
                className={`flex w-full items-center justify-between gap-4 rounded-[1.45rem] px-3 py-5 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9dbcf] focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                  isOpen
                    ? "bg-white/88 shadow-[0_14px_30px_rgba(78,98,85,0.04)]"
                    : "hover:bg-[#f8fbf8]"
                }`}
              >
                <div className="flex min-w-0 items-start gap-4">
                  <span className="mt-1.5 hidden h-2 w-2 rounded-full bg-[#9cb8a9] sm:block" />
                  <span className="text-[1rem] font-medium tracking-[-0.02em] text-[#27312b] md:text-[1.06rem]">
                    {item.question}
                  </span>
                </div>
                <span
                  className={`inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border bg-white text-[#587868] transition duration-300 ${
                    isOpen
                      ? "rotate-45 border-[#cfe0d4] shadow-[0_10px_24px_rgba(93,121,108,0.10)]"
                      : "rotate-0 border-[#d9e5dc]"
                  }`}
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid overflow-hidden transition-all duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-3 pb-5 pr-12 pt-1">
                    <div className="mb-4 h-px w-full bg-[linear-gradient(90deg,rgba(213,225,216,0.82),rgba(213,225,216,0))]" />
                    <p className="max-w-[42rem] text-[15px] leading-7 text-[#65716a]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
