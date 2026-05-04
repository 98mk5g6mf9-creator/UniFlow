"use client";

import type { ReactNode } from "react";
import { useProfile } from "../../hooks/useProfile";
import { getProfileStudyPath } from "../../lib/profile-utils";
import Tag from "../ui/Tag";

function getMessageInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

type DashboardNotePreview = {
  title: string;
  subject: string;
  meta: string;
  tags: string[];
  accent: string;
  chip: string;
  lines: { width: string; tone?: string }[];
};

type PreviewCard = {
  href: string;
  eyebrow: string;
  title: string;
  description: ReactNode;
  className: string;
  preview: ReactNode;
};

const dashboardNotes: DashboardNotePreview[] = [
  {
    title: "Schema sintetico",
    subject: "",
    meta: "Panoramica compatta per visualizzare passaggi e collegamenti in pochi secondi.",
    tags: ["schemi", "visione rapida"],
    accent: "from-[#f8efe6] via-[#fbf6ef] to-white",
    chip: "Schemi",
    lines: [
      { width: "w-[72%]", tone: "bg-[#d6b48f]" },
      { width: "w-[88%]" },
      { width: "w-[81%]" },
      { width: "w-[60%]", tone: "bg-[#ead9c8]" },
    ],
  },
  {
    title: "Appunti ordinati",
    subject: "",
    meta: "Materiale pulito e continuo per riprendere concetti, lezioni e punti essenziali.",
    tags: ["appunti", "lezione"],
    accent: "from-[#eef3eb] via-[#f8fbf7] to-white",
    chip: "Appunti",
    lines: [
      { width: "w-[68%]", tone: "bg-[#8fa38d]" },
      { width: "w-[84%]" },
      { width: "w-[56%]", tone: "bg-[#dce7dc]" },
      { width: "w-[78%]" },
    ],
  },
  {
    title: "Sintesi finale",
    subject: "",
    meta: "Versione leggera da riaprire al volo quando serve un ripasso piu immediato.",
    tags: ["sintesi", "ripasso"],
    accent: "from-[#edf2f8] via-[#f8fbff] to-white",
    chip: "Sintesi",
    lines: [
      { width: "w-[74%]", tone: "bg-[#a8b9ce]" },
      { width: "w-[82%]" },
      { width: "w-[69%]" },
      { width: "w-[57%]", tone: "bg-[#dce5f1]" },
    ],
  },
];

function DashboardNoteSheet({
  accent,
  chip,
  lines,
}: Pick<DashboardNotePreview, "accent" | "chip" | "lines">) {
  return (
    <div className="relative aspect-[1.05/1] overflow-hidden rounded-[1.45rem] border border-white/70 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.96),rgba(244,248,245,0.84))] p-3 shadow-[0_16px_34px_rgba(78,98,85,0.08)]">
      <div className="absolute inset-x-4 bottom-3 top-6 rounded-[1.2rem] border border-black/5 bg-white/72 blur-xl" />
      <div className="absolute inset-x-5 top-4 h-[82%] rounded-[1.2rem] border border-[#e4ebe6] bg-white/90 shadow-[0_14px_24px_rgba(92,105,98,0.08)]" />

      <div
        className={`relative z-10 ml-auto flex h-full w-[86%] flex-col rounded-[1.2rem] border border-[#dde5df] bg-gradient-to-br ${accent} px-3.5 py-3.5 shadow-[0_20px_34px_rgba(92,105,98,0.1)]`}
      >
        <div className="flex items-start justify-between gap-2">
          <span className="rounded-full border border-black/5 bg-white/82 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#617067]">
            {chip}
          </span>
          <div className="space-y-1 pt-0.5">
            <div className="h-1.5 w-1.5 rounded-full bg-[#d8dfd9]" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#d8dfd9]" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#d8dfd9]" />
          </div>
        </div>

        <div className="mt-3.5 rounded-[0.95rem] border border-white/80 bg-white/74 px-3 py-3">
          <div className="space-y-2">
            {lines.map((line, index) => (
              <div
                key={`${line.width}-${index}`}
                className={`h-2.5 rounded-full ${line.tone ?? "bg-[#d7dfd9]"} ${line.width}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-[0.85rem] border border-white/80 bg-white/72 px-3 py-2">
            <div className="h-2 w-[62%] rounded-full bg-[#d6ddd7]" />
            <div className="mt-2 h-5 rounded-[0.7rem] bg-[#eef3ef]" />
          </div>
          <div className="rounded-[0.85rem] border border-white/80 bg-white/72 px-3 py-2">
            <div className="h-2 w-[50%] rounded-full bg-[#d6ddd7]" />
            <div className="mt-2 h-5 rounded-[0.7rem] bg-[#f3efe7]" />
          </div>
        </div>
      </div>
    </div>
  );
}

const previewCards: PreviewCard[] = [
  {
    href: "/community",
    eyebrow: "Community",
    title: "Community",
    description:
      "Confrontati con studenti della tua stessa universita e del tuo stesso corso",
    className: "",
    preview: (
      <div className="rounded-[1.6rem] border border-[#dce6e0] bg-white/94 p-5 shadow-[0_18px_40px_rgba(78,98,85,0.06)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#86948d]">
              Chat attive
            </p>
            <p className="mt-1 text-sm font-medium text-[#2f3531]">
              Sapienza · Giurisprudenza
            </p>
          </div>
          <span className="rounded-full bg-[#edf3ef] px-3 py-1 text-[11px] text-[#61756b]">
            24 online
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {[
            ["Giulia R.", "3 anno", "Ho caricato una sintesi breve sui casi pratici piu frequenti.", "18:42"],
            ["Marco T.", "2 anno", "Io stasera riguardo le domande piu ricorrenti per l&apos;orale.", "18:44"],
            ["Sara P.", "4 anno", "Se volete posso condividere anche lo schema sui contratti.", "18:47"],
          ].map(([name, role, message, time]) => (
            <article
              key={name}
              className="relative flex justify-start"
            >
              <div className="flex items-start gap-3">
                <div className="relative mt-1 h-9 w-9 shrink-0 overflow-hidden rounded-full border border-ink/8 bg-[linear-gradient(180deg,#f4f8f5,#e3ece6)] text-[11px] font-semibold text-[#486154] shadow-[0_10px_24px_rgba(67,82,74,0.08)]">
                  <span className="flex h-full w-full items-center justify-center">
                    {getMessageInitials(name)}
                  </span>
                </div>
                <div className="relative max-w-[88%] rounded-[1.7rem] rounded-bl-md border border-ink/8 bg-paper px-4 py-3 text-ink shadow-sm">
                  <div className="mb-2 flex items-center gap-2 text-xs">
                    <span className="font-semibold text-ink">{name}</span>
                    <span className="text-muted">{role}</span>
                  </div>
                  <p className="text-sm leading-6 text-ink">{message}</p>
                  <p className="mt-2 text-[11px] text-muted">{time}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    ),
  },
  {
    href: "/appunti",
    eyebrow: "Appunti",
    title: "Appunti",
    description:
      "Sintesi, schemi e file raccolti in un unico archivio. Esplora materiali per esame, argomento o corso.",
    className: "",
    preview: (
      <div className="rounded-[1.9rem] border border-[#dce6e0] bg-[linear-gradient(180deg,rgba(255,255,255,0.99),rgba(246,250,247,0.96))] p-5 shadow-[0_24px_56px_rgba(78,98,85,0.08)] md:p-6">
        <div className="flex flex-col items-center gap-4 border-b border-[#e3ebe6] pb-6 text-center">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#86948d]">
              Archivio materiali
            </p>
            <p className="text-sm leading-6 text-[#66726c]">
              Una selezione visiva di materiali utili da riconoscere al primo sguardo:
              schemi, appunti e sintesi raccolti in un archivio ordinato e flessibile.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Schemi", "Appunti", "Sintesi"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#dfe7e2] bg-white/90 px-3 py-1.5 text-xs text-[#56635d]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-7 max-w-6xl">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {dashboardNotes.map((note) => (
              <article
                key={note.title}
                className="overflow-hidden rounded-[1.7rem] border border-[#e3ebe6] bg-white/92 shadow-[0_18px_38px_rgba(78,98,85,0.07)]"
              >
                <div className="p-3.5">
                  <DashboardNoteSheet
                    accent={note.accent}
                    chip={note.chip}
                    lines={note.lines}
                  />
                </div>

                <div className="space-y-3 px-4 pb-4 pt-1.5">
                  <div className="space-y-1.5">
                    {note.subject ? (
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#8d9892]">
                        {note.subject}
                      </p>
                    ) : null}
                    <div>
                      <p className="text-sm font-semibold text-[#303632]">{note.title}</p>
                      <p className="mt-2 text-sm leading-6 text-[#66726c]">{note.meta}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {note.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#dfe7e2] bg-[#f8fbf9] px-3 py-1.5 text-xs text-[#5a6760]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    ),
  },
];

function DashboardCard({
  eyebrow,
  title,
  description,
  preview,
  className,
}: Omit<(typeof previewCards)[number], "href"> & { description: ReactNode }) {
  const isAppuntiCard = eyebrow === "Appunti";

  return (
    <article
      className={`group relative overflow-hidden rounded-[2.2rem] border border-[#dce7e0] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,251,249,0.96))] p-5 shadow-[0_24px_60px_rgba(78,98,85,0.08)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_30px_72px_rgba(78,98,85,0.12)] md:p-6 ${className}`}
    >
      <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(222,235,227,0.64),rgba(222,235,227,0))] blur-3xl transition duration-200 group-hover:scale-110" />

      <div className="relative z-10 space-y-6">
        <div className={`flex items-start gap-4 ${isAppuntiCard ? "justify-center" : "justify-between"}`}>
          <div className={`max-w-xl space-y-3 ${isAppuntiCard ? "text-center" : ""}`}>
            <span className="inline-flex rounded-full border border-[#d7e4dc] bg-white/88 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-[#62736a]">
              {eyebrow}
            </span>
            <div className={`space-y-2 ${isAppuntiCard ? "mx-auto" : ""}`}>
              <h2 className={`max-w-[26rem] font-display text-[1.85rem] leading-[1.02] tracking-[-0.04em] text-[#252a26] ${isAppuntiCard ? "mx-auto" : ""}`}>
                {title}
              </h2>
              <p className={`max-w-[38rem] text-[0.98rem] leading-7 text-[#606b65] ${isAppuntiCard ? "mx-auto" : ""}`}>
                {description}
              </p>
            </div>
          </div>
        </div>

        <div>{preview}</div>

        <div className="flex justify-start">
          <button
            type="button"
            aria-disabled="true"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#6f9285] bg-[linear-gradient(180deg,#7a9f92,#6b8d81)] px-5 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(96,129,116,0.24)] transition duration-200 hover:bg-[linear-gradient(180deg,#73988b,#64877a)]"
          >
            Apri sezione
          </button>
        </div>
      </div>
    </article>
  );
}

export default function InternalDashboard() {
  const profile = useProfile();
  const firstName =
    profile.firstName.trim() ||
    profile.name.trim().split(/\s+/).filter(Boolean)[0] ||
    "studentessa";
  const studyPath = getProfileStudyPath(profile);

  return (
    <div className="space-y-10 pb-8">
      <section className="relative overflow-hidden rounded-[2.3rem] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(245,249,246,0.9))] px-6 py-7 shadow-[0_24px_60px_rgba(84,113,93,0.09)] md:px-8 md:py-8">
        <div className="absolute inset-x-[20%] top-[-15%] h-44 rounded-full bg-[radial-gradient(circle,rgba(216,232,223,0.72),rgba(216,232,223,0))] blur-3xl" />
        <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted">Home interna</p>
            <div className="space-y-2">
              <h1 className="font-display text-[2.45rem] leading-[0.98] tracking-[-0.05em] text-ink md:text-[3rem]">
                Bentornata, {firstName}.
              </h1>
              <p className="max-w-xl text-sm leading-7 text-muted md:text-[0.98rem]">
                Uno spazio semplice per orientarti subito tra materiali utili e confronti con altri studenti.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Tag className="border-[#d7e2db] bg-white/88 text-[#4f5d56]">
              {studyPath || "Percorso da completare"}
            </Tag>
            <Tag className="border-[#d7e2db] bg-white/88 text-[#4f5d56]">
              Accesso rapido
            </Tag>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        {previewCards.map((card) => (
          <DashboardCard
            key={card.href}
            {...card}
            description={
              card.eyebrow === "Community" ? (
                <>
                  Confrontati con studenti della tua stessa universita e del tuo stesso{" "}
                  <span className="whitespace-nowrap">corso</span>
                </>
              ) : (
                card.description
              )
            }
          />
        ))}
      </section>
    </div>
  );
}
