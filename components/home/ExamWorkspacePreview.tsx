import Image from "next/image";

const sidebarItems = ["01 Community", "02 Appunti", "03 Progressi"];

const communityMessages = [
  {
    initial: "A",
    text: "Avete appunti?",
    className: "left-2 top-3 z-20 rotate-[-3deg]",
  },
  {
    initial: "E",
    text: "Com’è l’esame?",
    className: "right-3 top-16 z-30 rotate-[2deg]",
  },
  {
    initial: "P",
    text: "Conoscete il prof?",
    className: "left-10 bottom-4 z-10 rotate-[-1deg]",
  },
];

const noteImages = [
  { src: "/notes-1.jpg", alt: "Anteprima riassunti", tag: "Riassunti" },
  { src: "/notes-2.jpg", alt: "Anteprima schemi", tag: "Schemi" },
  { src: "/notes-3.jpg", alt: "Anteprima esercizi", tag: "Esercizi" },
];

const sharedNotes = [
  { label: "Gen", height: "h-6" },
  { label: "Feb", height: "h-9" },
  { label: "Mar", height: "h-14" },
  { label: "Apr", height: "h-11" },
];

function CommunityCard() {
  return (
    <div className="relative h-[15.9rem] overflow-hidden rounded-[1.9rem] border border-[#e2e8e3] bg-white/88 p-4 shadow-[0_10px_24px_rgba(87,98,91,0.06)]">
      <div className="absolute inset-x-8 bottom-4 h-20 rounded-full bg-[radial-gradient(circle,rgba(215,232,223,0.38),rgba(215,232,223,0))] blur-2xl" />
      <div className="relative h-full">
        {communityMessages.map((message) => (
          <div
            key={message.text}
            className={`absolute flex w-[72%] items-center gap-3 rounded-[1.35rem] border border-[#e3ece6] bg-white/92 px-3.5 py-3 shadow-[0_16px_34px_rgba(78,98,85,0.10)] ${message.className}`}
          >
            <span
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white bg-[#edf5f0] text-[0.72rem] font-medium text-[#5f8074] shadow-[0_8px_18px_rgba(78,98,85,0.08)]"
            >
              {message.initial}
            </span>
            <p className="text-[0.82rem] font-medium leading-5 text-[#46524c]">
              {message.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotesCard() {
  return (
    <div className="rounded-[1.9rem] border border-[#e2e8e3] bg-white/88 p-3.5 shadow-[0_10px_24px_rgba(87,98,91,0.06)]">
      <div className="flex items-center justify-between">
        <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#8b928d]">
          Appunti
        </p>
      </div>

      <div className="relative mt-4 h-44">
        <div className="absolute inset-x-8 bottom-2 h-20 rounded-full bg-[radial-gradient(circle,rgba(215,232,223,0.44),rgba(215,232,223,0))] blur-2xl" />
        {noteImages.map((note, index) => (
          <div
            key={note.src}
            className={`absolute top-3 h-36 w-[42%] overflow-hidden rounded-2xl border border-white/85 bg-white shadow-[0_16px_36px_rgba(78,98,85,0.14)] ${
              index === 0
                ? "left-1 rotate-[-7deg]"
                : index === 1
                  ? "left-1/2 z-10 -translate-x-1/2"
                  : "right-1 rotate-[7deg]"
            }`}
          >
            <Image
              src={note.src}
              alt={note.alt}
              fill
              sizes="160px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_54%,rgba(255,255,255,0.88))]" />
            <span className="absolute bottom-2 left-2 rounded-full border border-[#dbe8e1] bg-[#edf6f1]/95 px-2.5 py-1 text-[0.62rem] font-medium text-[#5f8074]">
              {note.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProgressCard() {
  return (
    <div className="rounded-[1.9rem] border border-[#e2e8e3] bg-white/88 p-3.5 shadow-[0_10px_24px_rgba(87,98,91,0.06)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#8b928d]">
            Progressi
          </p>
          <p className="mt-1 text-sm font-medium text-[#3c433e]">Studio in crescita</p>
        </div>
        <div className="mr-1 flex shrink-0 flex-col items-center gap-1.5">
          <div className="relative h-20 w-20">
            <svg viewBox="0 0 88 88" className="h-full w-full" aria-hidden="true">
              <circle
                cx="44"
                cy="44"
                r="34"
                fill="none"
                stroke="#e5eee8"
                strokeWidth="8"
              />
              <path
                d="M44 10 A34 34 0 1 0 74.75 58.47"
                fill="none"
                stroke="#315f51"
                strokeLinecap="round"
                strokeWidth="8"
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <span className="text-lg font-semibold leading-none text-[#315f51]">68%</span>
            </div>
          </div>
          <div className="text-center">
            <span className="mt-1 text-[0.55rem] uppercase tracking-[0.12em] text-[#84918a]">
              Obiettivo annuale
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[1.35rem] border border-[#e6ece7] bg-[#fbfcfb] p-3">
          <div className="flex items-center justify-between">
            <p className="text-[0.68rem] uppercase tracking-[0.18em] text-[#8b928d]">
              Andamento voti
            </p>
            <p className="text-[0.72rem] text-[#60746a]">22 → 28</p>
          </div>
          <svg viewBox="0 0 170 76" className="mt-2 h-20 w-full" aria-hidden="true">
            <path
              d="M8 62 L40 48 L72 55 L104 32 L136 39 L162 16"
              fill="none"
              stroke="#8caf9f"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="4"
            />
            <path
              d="M8 62 L40 48 L72 55 L104 32 L136 39 L162 16 L162 70 L8 70 Z"
              fill="rgba(140,175,159,0.12)"
            />
            {[
              ["8", "62"],
              ["40", "48"],
              ["72", "55"],
              ["104", "32"],
              ["136", "39"],
              ["162", "16"],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill="#8caf9f" />
            ))}
          </svg>
        </div>

        <div className="rounded-[1.35rem] border border-[#e6ece7] bg-[#fbfcfb] p-3">
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-[#8b928d]">
            Appunti condivisi
          </p>
          <div className="mt-3 flex h-20 items-end justify-between gap-2">
            {sharedNotes.map((item, index) => (
              <div key={item.label} className="flex flex-1 flex-col items-center gap-1.5">
                <div
                  className={`w-full rounded-t-xl ${
                    index === 2 ? "bg-[#8caf9f]" : "bg-[#dbe8e1]"
                  } ${item.height}`}
                />
                <span className="text-[0.58rem] text-[#8d938e]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExamWorkspacePreview() {
  return (
    <div className="pointer-events-none relative h-full min-h-[580px] lg:min-h-[760px]">
      <div className="absolute inset-x-0 bottom-0 h-[180px] rounded-[48px] bg-[linear-gradient(180deg,rgba(226,235,231,0),rgba(220,232,225,0.95))] blur-2xl" />

      <div className="absolute left-0 top-[240px] hidden h-[340px] w-[270px] -rotate-[9deg] rounded-[2.2rem] border border-white/70 bg-[rgba(255,255,255,0.76)] p-5 shadow-[0_28px_70px_rgba(78,98,84,0.18)] backdrop-blur-xl lg:block">
        <div className="flex items-center gap-3">
          <span className="flex h-[30px] w-[45px] flex-none items-center justify-center overflow-hidden rounded-[14px]">
            <Image
              src="/assets/logo-uf-official.png"
              alt="UniFlow logo"
              width={768}
              height={512}
              sizes="45px"
              className="h-full w-full object-contain object-center"
              unoptimized
            />
          </span>
          <span className="text-[1.05rem] font-semibold text-[#232522]">UniFlow</span>
        </div>

        <div className="mt-8 space-y-4 text-[0.98rem] text-[#4f5651]">
          {sidebarItems.map((item, index) => (
            <div
              key={item}
              className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 ${
                index === 0 ? "bg-[#edf2ee] font-medium text-[#262b27]" : ""
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#a4c4b6]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute left-[11%] top-[18%] h-[440px] w-[82%] rounded-[2.6rem] border border-white/80 bg-[rgba(255,255,255,0.76)] shadow-[0_30px_90px_rgba(76,98,85,0.20)] backdrop-blur-xl lg:hidden" />

      <div className="absolute left-[12%] top-[13%] w-[82%] rotate-[-8deg] rounded-[2.8rem] border border-white/85 bg-[rgba(255,255,255,0.74)] p-4 shadow-[0_40px_120px_rgba(76,98,85,0.20)] backdrop-blur-xl md:p-5 lg:left-[10%] lg:top-[20%] lg:w-[86%] lg:p-4">
        <div className="rounded-[2.2rem] border border-[rgba(212,221,215,0.95)] bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(248,251,249,0.96))] p-4 md:p-5 lg:p-4">
          <div className="hidden items-center gap-2 md:flex">
            {sidebarItems.map((item, index) => (
              <div key={item} className="flex flex-1 items-center gap-2">
                <span className="rounded-full border border-[#dce8e1] bg-white/86 px-3 py-1.5 text-[0.72rem] text-[#5f6b64]">
                  {item}
                </span>
                {index < sidebarItems.length - 1 ? (
                  <span className="h-px flex-1 bg-[#dfe9e3]" />
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-0 grid gap-3 md:mt-5 md:grid-cols-[0.96fr_1.04fr]">
            <CommunityCard />
            <NotesCard />
            <div className="md:col-span-2">
              <ProgressCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
