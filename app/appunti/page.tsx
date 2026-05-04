import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import SectionHeader from "../../components/ui/SectionHeader";
import Tag from "../../components/ui/Tag";

type NotePreview = {
  id: string;
  title: string;
  subject: string;
  summary: string;
  pages: string;
  updatedAt: string;
  accent: string;
  chip: string;
  tags: string[];
  lines: { width: string; tone?: string }[];
};

const notes: NotePreview[] = [
  {
    id: "diritto-privato",
    title: "Obbligazioni e contratti",
    subject: "Diritto Privato",
    summary: "Sintesi pronta per fissare definizioni, strutture e passaggi ricorrenti dell'esame.",
    pages: "26 pagine",
    updatedAt: "Aggiornato ieri",
    accent: "from-[#f8efe6] via-[#fbf6ef] to-white",
    chip: "Sintesi premium",
    tags: ["sintesi", "teoria", "ripasso"],
    lines: [
      { width: "w-[72%]", tone: "bg-[#d6b48f]" },
      { width: "w-[88%]" },
      { width: "w-[84%]" },
      { width: "w-[65%]", tone: "bg-[#e7d7c1]" },
      { width: "w-[90%]" },
      { width: "w-[58%]" },
    ],
  },
  {
    id: "responsabilita-civile",
    title: "Responsabilita civile",
    subject: "Diritto Civile",
    summary: "Schema operativo con blocchi chiari per collegare casi, principi e domande d'orale.",
    pages: "18 pagine",
    updatedAt: "2 giorni fa",
    accent: "from-[#eef3eb] via-[#f8fbf7] to-white",
    chip: "Schema visuale",
    tags: ["schemi", "orale", "casi"],
    lines: [
      { width: "w-[68%]", tone: "bg-[#8fa38d]" },
      { width: "w-[80%]" },
      { width: "w-[52%]", tone: "bg-[#dfe8dc]" },
      { width: "w-[86%]" },
      { width: "w-[78%]" },
      { width: "w-[61%]" },
    ],
  },
  {
    id: "persone-giuridiche",
    title: "Persone giuridiche",
    subject: "Istituzioni di Diritto",
    summary: "Appunti ordinati per capitolo con richiami rapidi ai punti che il professore riprende spesso.",
    pages: "31 pagine",
    updatedAt: "Questa settimana",
    accent: "from-[#edf2f8] via-[#f8fbff] to-white",
    chip: "Appunti completi",
    tags: ["appunti", "teoria", "capitoli"],
    lines: [
      { width: "w-[75%]", tone: "bg-[#a8b9ce]" },
      { width: "w-[83%]" },
      { width: "w-[70%]" },
      { width: "w-[55%]", tone: "bg-[#dce5f1]" },
      { width: "w-[88%]" },
      { width: "w-[63%]" },
    ],
  },
  {
    id: "orale-professore",
    title: "Domande ricorrenti d'orale",
    subject: "Preparazione Esame",
    summary: "Raccolta breve e leggibile delle tracce piu frequenti con micro-risposte da riaprire al volo.",
    pages: "12 pagine",
    updatedAt: "Oggi",
    accent: "from-[#f7eee7] via-[#fff9f4] to-white",
    chip: "Focus orale",
    tags: ["orale", "sintesi", "flash"],
    lines: [
      { width: "w-[66%]", tone: "bg-[#d7a77f]" },
      { width: "w-[81%]" },
      { width: "w-[59%]", tone: "bg-[#efd9ca]" },
      { width: "w-[87%]" },
      { width: "w-[74%]" },
      { width: "w-[56%]" },
    ],
  },
];

function NoteSheetPreview({
  accent,
  chip,
  lines,
}: Pick<NotePreview, "accent" | "chip" | "lines">) {
  return (
    <div className="relative aspect-[1.08/1] overflow-hidden rounded-[1.6rem] border border-white/70 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.95),rgba(245,248,246,0.82))] p-3 shadow-[0_18px_40px_rgba(88,100,92,0.12)]">
      <div className="absolute inset-x-4 bottom-3 top-7 rounded-[1.35rem] border border-black/5 bg-white/70 blur-xl" />
      <div className="absolute inset-x-5 top-4 h-[82%] rounded-[1.35rem] border border-[#e8ece8] bg-white/92 shadow-[0_18px_28px_rgba(102,115,107,0.1)]" />
      <div className="absolute inset-x-8 top-7 h-[82%] rotate-[-4deg] rounded-[1.35rem] border border-[#e6ebe7] bg-white/84 shadow-[0_18px_28px_rgba(92,105,98,0.08)]" />

      <div
        className={`relative z-10 ml-auto flex h-full w-[86%] flex-col rounded-[1.35rem] border border-[#dfe6e1] bg-gradient-to-br ${accent} px-4 py-4 shadow-[0_24px_42px_rgba(92,105,98,0.12)]`}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full border border-black/5 bg-white/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5f6c62]">
            {chip}
          </span>
          <div className="space-y-1 pt-0.5">
            <div className="h-1.5 w-1.5 rounded-full bg-[#d8dfd9]" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#d8dfd9]" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#d8dfd9]" />
          </div>
        </div>

        <div className="mt-4 rounded-[1rem] border border-white/80 bg-white/72 px-3 py-3">
          <div className="space-y-2.5">
            {lines.map((line, index) => (
              <div
                key={`${line.width}-${index}`}
                className={`h-2.5 rounded-full ${line.tone ?? "bg-[#d7dfd9]"} ${line.width}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-[0.95rem] border border-white/80 bg-white/72 px-3 py-2">
            <div className="h-2 w-[68%] rounded-full bg-[#d6ddd7]" />
            <div className="mt-2 h-6 rounded-[0.8rem] bg-[#eef3ef]" />
          </div>
          <div className="rounded-[0.95rem] border border-white/80 bg-white/72 px-3 py-2">
            <div className="h-2 w-[54%] rounded-full bg-[#d6ddd7]" />
            <div className="mt-2 h-6 rounded-[0.8rem] bg-[#f3efe7]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AppuntiPage() {
  return (
    <div className="space-y-8 pb-8">
      <SectionHeader
        eyebrow="Appunti UniFlow"
        title="Un archivio visivo pensato per riconoscere gli appunti giusti al primo sguardo."
        description="Anteprime realistiche, materiali ordinati per esame e card piu leggibili per entrare subito nel contenuto senza l&apos;effetto freddo di una lista file."
      />

      <div className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
        <Card className="overflow-hidden border-white/45 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(244,248,245,0.92))] p-0">
          <div className="border-b border-ink/8 px-6 py-6 md:px-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.26em] text-muted">
                  Archivio visuale
                </p>
                <h2 className="text-2xl font-semibold text-ink">
                  Appunti che sembrano gia pronti da aprire
                </h2>
                <p className="max-w-2xl text-sm leading-6 text-muted">
                  Ogni card mette davanti l&apos;anteprima del materiale, poi il contesto
                  essenziale per capire in pochi secondi se si tratta di teoria,
                  schema o sintesi da ripasso.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Tag className="bg-paper">18 materiali curati</Tag>
                <Tag className="bg-paper">Preview sostituibili</Tag>
              </div>
            </div>
          </div>

          <div className="grid gap-5 p-5 md:grid-cols-2 md:p-6">
            {notes.map((note) => (
              <article
                key={note.id}
                className="group overflow-hidden rounded-[1.85rem] border border-ink/8 bg-white/82 shadow-[0_14px_30px_rgba(93,105,98,0.08)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(93,105,98,0.12)]"
              >
                <div className="p-3">
                  <NoteSheetPreview
                    accent={note.accent}
                    chip={note.chip}
                    lines={note.lines}
                  />
                </div>

                <div className="space-y-4 px-4 pb-4 pt-1">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                        {note.subject}
                      </p>
                      <span className="text-xs text-muted">{note.pages}</span>
                    </div>
                    <div>
                      <h3 className="text-[1.05rem] font-semibold text-ink">
                        {note.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {note.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {note.tags.map((tag) => (
                      <Tag key={tag} className="bg-paper">
                        {tag}
                      </Tag>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-[1.1rem] border border-ink/8 bg-[rgba(246,249,246,0.86)] px-3.5 py-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-ink">{note.updatedAt}</p>
                      <p className="truncate text-xs text-muted">
                        Preview demo realistica in attesa di thumbnail reali.
                      </p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-ink">
                      Apri
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Card>

        <Card className="space-y-5 border-white/45 bg-[linear-gradient(180deg,rgba(250,252,250,0.98),rgba(243,247,244,0.94))]">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.26em] text-muted">
              Come si legge
            </p>
            <h2 className="text-2xl font-semibold text-ink">
              Meno archivio tecnico, piu materiale utile da riconoscere subito
            </h2>
            <p className="text-sm leading-6 text-muted">
              Le anteprime simulano la prima pagina di un appunto reale: blocchi,
              ritmo visivo e segnali rapidi per orientarsi senza aprire ogni file.
            </p>
          </div>

          <div className="rounded-[1.7rem] border border-ink/8 bg-white/78 p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Preview prima pagina", "Capisci subito formato e densita del contenuto."],
                ["Tag rapidi", "Schemi, teoria e sintesi restano leggibili a colpo d'occhio."],
                ["Contesto esame", "Ogni card mostra materia e stato del materiale."],
                ["Mobile chiaro", "Le card restano scansionabili anche su schermi stretti."],
              ].map(([title, copy]) => (
                <div
                  key={title}
                  className="rounded-[1.25rem] border border-ink/8 bg-[rgba(248,250,248,0.9)] px-4 py-4"
                >
                  <p className="text-sm font-semibold text-ink">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {["schemi", "teoria", "sintesi", "orale", "ripasso finale"].map((item) => (
              <Tag key={item} className="bg-paper">
                {item}
              </Tag>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href="/auth?mode=register" label="Crea il tuo spazio" variant="primary" />
            <Button href="/community" label="Vai alla community" variant="secondary" />
          </div>
        </Card>
      </div>
    </div>
  );
}
