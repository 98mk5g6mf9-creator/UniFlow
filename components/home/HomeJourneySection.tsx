import type { ReactNode } from "react";
import Image from "next/image";

const steps = [
  {
    number: "01",
    title: "Scegli università e corso",
    description: "Parti dal tuo contesto reale per trovare subito spazi e materiali utili.",
    visual: <UniversityCourseMockup />,
  },
  {
    number: "02",
    title: "Entra nella community",
    description: "Trova studenti del tuo corso e studia insieme.",
    visual: <CommunityMockup />,
    reversed: true,
  },
  {
    number: "03",
    title: "Trova appunti",
    description: "Condividi e salva riassunti, schemi ed esercizi.",
    visual: <NotesMockup />,
  },
  {
    number: "04",
    title: "Monitora i progressi",
    description: "Capisci dove stai migliorando e cosa rinforzare.",
    visual: <ProgressMockup />,
    reversed: true,
  },
];

const communityMessages = [
  {
    initial: "G",
    name: "Giulia",
    context: "1° anno",
    message: "Qualcuno ha gli appunti di economia?",
    meta: "2 min fa",
  },
  {
    initial: "L",
    name: "Luca",
    context: "2° anno",
    message: "Io li ho caricati ora.",
    meta: "Ora",
    highlighted: true,
  },
  {
    initial: "M",
    name: "Marta",
    context: "1° anno",
    message: "Perfetto, grazie!",
    meta: "Letto",
  },
];

const noteBars = [
  { label: "Gen", height: "h-7" },
  { label: "Feb", height: "h-10" },
  { label: "Mar", height: "h-14" },
  { label: "Apr", height: "h-11" },
];

const noteImages = [
  {
    src: "/notes-1.jpg",
    alt: "Anteprima appunti riassunti",
    tag: "Riassunti",
    className: "left-1 top-8 z-10 rotate-[-6deg]",
  },
  {
    src: "/notes-2.jpg",
    alt: "Anteprima appunti schemi",
    tag: "Schemi",
    className: "left-1/2 top-2 z-20 -translate-x-1/2",
  },
  {
    src: "/notes-3.jpg",
    alt: "Anteprima appunti esercizi",
    tag: "Esercizi",
    className: "right-1 top-10 z-30 rotate-[5deg]",
  },
];

function MockupShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[31rem] rounded-[2.2rem] border border-[#e2ebe5] bg-white/78 p-4 shadow-[0_22px_58px_rgba(78,98,85,0.07)] md:p-5">
      {children}
    </div>
  );
}

function MessageAvatar({ initial, active }: { initial: string; active?: boolean }) {
  return (
    <span
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white text-xs font-medium shadow-[0_8px_18px_rgba(78,98,85,0.08)] ${
        active ? "bg-[#dfeee7] text-[#4f7467]" : "bg-[#f1f6f3] text-[#6d7e75]"
      }`}
    >
      {initial}
    </span>
  );
}

function UniversityCourseMockup() {
  return (
    <MockupShell>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8b9891]">
            Contesto iniziale
          </p>
          <p className="mt-1 text-sm font-medium text-[#2f3531]">
            Il tuo spazio UniFlow
          </p>
        </div>
        <span className="rounded-full bg-[#edf4ef] px-3 py-1 text-[11px] text-[#60746a]">
          pronto
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {[
          ["Università", "Università degli Studi di Brescia"],
          ["Corso", "Economia"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-[1.35rem] border border-[#e5ede8] bg-[#fbfcfb] p-4"
          >
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#8b9891]">
              {label}
            </p>
            <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#dce8e1] bg-white px-4 py-3 text-sm font-medium text-[#2f3531] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#8caf9f]" />
              <span className="min-w-0 truncate">{value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-[1.35rem] bg-[#eaf3ee] px-4 py-3 text-sm font-medium text-[#48675b]">
        Community, appunti e progressi si allineano al tuo corso.
      </div>
    </MockupShell>
  );
}

function CommunityMockup() {
  return (
    <MockupShell>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8b9891]">
            Community
          </p>
          <p className="mt-1 text-sm font-medium text-[#2f3531]">
            Economia · Uni BS
          </p>
        </div>
        <span className="h-2 w-2 rounded-full bg-[#8caf9f]" />
      </div>

      <div className="mt-6 space-y-3.5">
        {communityMessages.map((item) => (
          <div key={`${item.name}-${item.message}`} className="flex gap-3">
            <MessageAvatar initial={item.initial} active={item.highlighted} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <p className="text-sm font-medium text-[#2f3531]">{item.name}</p>
                <span className="rounded-full bg-[#edf4ef] px-2 py-0.5 text-[10px] font-medium text-[#72837a]">
                  {item.context}
                </span>
              </div>
              <div
                className={`mt-1.5 rounded-2xl px-4 py-3 text-sm leading-6 ${
                  item.highlighted
                    ? "bg-[#eaf3ee] text-[#48675b]"
                    : "border border-[#edf2ee] bg-[#fbfcfb] text-[#596760]"
                }`}
              >
                {item.message}
              </div>
              <p className="mt-1.5 text-[11px] text-[#9aa59f]">{item.meta}</p>
            </div>
          </div>
        ))}
      </div>
    </MockupShell>
  );
}

function NotesMockup() {
  return (
    <MockupShell>
      <div className="flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#8b9891]">
          Appunti salvati
        </p>
        <span className="rounded-full bg-[#edf4ef] px-3 py-1 text-[11px] text-[#60746a]">
          24
        </span>
      </div>

      <div className="relative mt-7 h-[18rem] sm:h-[20rem]">
        <div className="absolute inset-x-8 bottom-3 h-24 rounded-full bg-[radial-gradient(circle,rgba(215,232,223,0.48),rgba(215,232,223,0))] blur-2xl" />

        {noteImages.map((item) => (
          <div
            key={item.src}
            className={`absolute h-[16.5rem] w-[42%] overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_20px_46px_rgba(78,98,85,0.14)] ${item.className}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 42vw, 180px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_55%,rgba(255,255,255,0.86))]" />
            <span className="absolute bottom-3 left-3 rounded-full border border-[#dbe8e1] bg-[#edf6f1]/95 px-3 py-1 text-[11px] font-medium text-[#5f8074] shadow-[0_8px_18px_rgba(78,98,85,0.08)]">
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    </MockupShell>
  );
}

function ProgressMockup() {
  return (
    <MockupShell>
      <div className="flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#8b9891]">
          Progressi
        </p>
        <p className="text-sm font-medium text-[#2f3531]">68%</p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[1.35rem] border border-[#e5ede8] bg-[#fbfcfb] p-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#8b9891]">
              Andamento voti
            </p>
            <p className="text-xs text-[#60746a]">22 → 28</p>
          </div>
          <svg
            viewBox="0 0 160 82"
            className="mt-4 h-24 w-full overflow-visible"
            aria-hidden="true"
          >
            <path
              d="M10 68 L38 52 L66 59 L94 36 L122 43 L150 18"
              fill="none"
              stroke="#8caf9f"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="4"
            />
            {[
              ["10", "68"],
              ["38", "52"],
              ["66", "59"],
              ["94", "36"],
              ["122", "43"],
              ["150", "18"],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#8caf9f" />
            ))}
            <path
              d="M10 68 L38 52 L66 59 L94 36 L122 43 L150 18 L150 76 L10 76 Z"
              fill="rgba(140,175,159,0.12)"
            />
          </svg>
          <div className="flex justify-between text-[11px] text-[#9aa59f]">
            {["22", "24", "23", "26", "25", "28"].map((grade) => (
              <span key={grade}>{grade}</span>
            ))}
          </div>
        </div>

        <div className="rounded-[1.35rem] border border-[#e5ede8] bg-[#fbfcfb] p-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#8b9891]">
              Appunti condivisi
            </p>
            <p className="text-xs text-[#60746a]">+12</p>
          </div>
          <div className="mt-5 flex h-28 items-end justify-between gap-3">
            {noteBars.map((bar, index) => (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className={`w-full rounded-t-xl ${
                    index === 2 ? "bg-[#8caf9f]" : "bg-[#dbe8e1]"
                  } ${bar.height}`}
                />
                <span className="text-[11px] text-[#9aa59f]">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockupShell>
  );
}

function FlowConnector() {
  return (
    <div className="pointer-events-none flex justify-center py-6 lg:py-8">
      <div className="relative h-16 w-16 lg:h-20 lg:w-28">
        <svg viewBox="0 0 112 80" className="h-full w-full" aria-hidden="true">
          <path
            d="M56 4 C56 28 56 44 56 70"
            fill="none"
            stroke="#dfe9e3"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
          <path
            d="M50 64 L56 70 L62 64"
            fill="none"
            stroke="#c5d4cc"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </div>
  );
}

function FlowNodeIcon({ label }: { label: string }) {
  const commonProps = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
  };

  return (
    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-[#dbe8e1] bg-[#f3f8f5] text-[#5f8074]">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
        {label === "Corso" ? (
          <>
            <path d="M5 6.5c2.3-1 4.7-1 7 0v11c-2.3-1-4.7-1-7 0Z" {...commonProps} />
            <path d="M12 6.5c2.3-1 4.7-1 7 0v11c-2.3-1-4.7-1-7 0Z" {...commonProps} />
          </>
        ) : label === "Community" ? (
          <>
            <path d="M8.5 11a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6Z" {...commonProps} />
            <path d="M3.8 18c.8-2.4 2.4-3.6 4.7-3.6s3.9 1.2 4.7 3.6" {...commonProps} />
            <path d="M15.8 9.8a2.3 2.3 0 1 0 0-4.6" {...commonProps} />
            <path d="M15 14.2c1.8.2 3.1 1.3 3.8 3.2" {...commonProps} />
          </>
        ) : label === "Appunti" ? (
          <>
            <path d="M7 4.5h7.2L18 8.3v11.2H7Z" {...commonProps} />
            <path d="M14 4.8v4h3.8" {...commonProps} />
            <path d="M9.5 12h5" {...commonProps} />
            <path d="M9.5 15h4" {...commonProps} />
          </>
        ) : (
          <>
            <path d="M5 17h14" {...commonProps} />
            <path d="M6.5 14.5 10 11l3 2.4 4.6-6" {...commonProps} />
            <path d="M15 7.5h2.8v2.8" {...commonProps} />
          </>
        )}
      </svg>
    </span>
  );
}

function FlowSketch() {
  return (
    <div className="relative mx-auto w-full max-w-[28rem] rounded-[2.2rem] border border-[#e4ece7] bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(249,251,249,0.92))] p-5 shadow-[0_22px_58px_rgba(78,98,85,0.06)]">
      <div className="absolute inset-x-10 top-6 h-20 rounded-full bg-[radial-gradient(circle,rgba(226,238,231,0.58),rgba(226,238,231,0))] blur-2xl" />

      <div className="relative h-44">
        <svg
          viewBox="0 0 360 150"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M54 82 C96 54 118 36 162 34"
            fill="none"
            stroke="#d5e4dc"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <path
            d="M198 44 C242 58 274 78 318 86"
            fill="none"
            stroke="#d5e4dc"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <path
            d="M178 52 C184 78 208 96 238 98"
            fill="none"
            stroke="#d5e4dc"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </svg>

        {[
          { label: "Corso", className: "left-0 top-14" },
          { label: "Community", className: "left-1/2 top-4 -translate-x-1/2" },
          { label: "Appunti", className: "left-[43%] top-[6.2rem]" },
          { label: "Progressi", className: "right-0 top-20" },
        ].map((node) => (
          <div
            key={node.label}
            className={`absolute ${node.className} rounded-[1.35rem] border border-[#dfe9e3] bg-white/88 px-4 py-3 shadow-[0_14px_32px_rgba(78,98,85,0.07)]`}
          >
            <div className="flex items-center gap-2">
              <FlowNodeIcon label={node.label} />
              <span className="text-xs font-medium text-[#52615a]">{node.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function JourneyStep({ step }: { step: (typeof steps)[number] }) {
  return (
    <div className="rounded-[2.4rem] border border-[#e3ece6] bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(248,251,249,0.9))] p-6 shadow-[0_24px_64px_rgba(78,98,85,0.07)] md:p-9 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-12">
      <div className={step.reversed ? "lg:order-2" : ""}>
        <div className="max-w-[25rem]">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#8b9891]">
            Step {step.number}
          </p>
          <h3 className="mt-4 font-display text-[2.4rem] leading-none tracking-[-0.045em] text-[#252a26] md:text-[3.1rem]">
            {step.title}
          </h3>
          <p className="mt-5 text-[1.02rem] leading-7 text-[#66716b]">
            {step.description}
          </p>
        </div>
      </div>

      <div className={`mt-8 lg:mt-0 ${step.reversed ? "lg:order-1" : ""}`}>
        {step.visual}
      </div>
    </div>
  );
}

export default function HomeJourneySection() {
  return (
    <section
      id="come-funziona"
      className="relative scroll-mt-28 overflow-hidden rounded-[2.9rem] border border-[#e6eee9] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(250,252,251,0.98))] px-5 py-14 shadow-[0_28px_80px_rgba(84,113,93,0.045)] md:px-8 md:py-20 lg:px-14"
    >
      <div className="absolute inset-x-[28%] top-0 h-52 rounded-full bg-[radial-gradient(circle,rgba(225,237,230,0.52),rgba(225,237,230,0))] blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[76rem]">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.76fr] lg:items-center">
          <div className="max-w-[42rem]">
            <h2 className="font-display text-[2.45rem] leading-[1.02] tracking-[-0.045em] text-ink md:text-[3.45rem]">
              UniFlow rende lo studio più semplice.
            </h2>
            <p className="mt-5 max-w-xl text-[1rem] leading-7 text-muted md:text-[1.08rem]">
              Dal corso giusto alla community, dagli appunti ai progressi: tutto
              resta nello stesso flusso.
            </p>
          </div>
          <FlowSketch />
        </div>

        <div className="mt-20">
          {steps.map((step, index) => (
            <div key={step.number}>
              <JourneyStep step={step} />
              {index < steps.length - 1 ? <FlowConnector /> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
