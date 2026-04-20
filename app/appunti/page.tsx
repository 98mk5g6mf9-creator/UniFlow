import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import SectionHeader from "../../components/ui/SectionHeader";
import Tag from "../../components/ui/Tag";

export default function AppuntiPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Appunti UniFlow"
        title="Una libreria compatta per tenere insieme i materiali che contano."
        description="Appunti, sintesi e schemi raccolti in un'area piu pulita e piu leggibile del classico archivio sparso."
      />

      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <Card className="space-y-5 border-white/45 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(246,249,247,0.92))]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
                Archivio
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">
                Materiali pronti da consultare
              </h2>
            </div>
            <Tag className="bg-paper">18 file ordinati</Tag>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {[
              ["Sintesi", "Obbligazioni e contratti", "Versione breve per il ripasso finale"],
              ["Schema", "Responsabilita civile", "Mappa visiva per fissare i passaggi"],
              ["Domande", "Orale del professore", "Traccia rapida dei temi piu frequenti"],
              ["Appunti", "Persone giuridiche", "Capitoli annotati e punti chiave"],
            ].map(([type, title, copy]) => (
              <div
                key={title}
                className="rounded-[1.45rem] border border-ink/8 bg-white/82 px-4 py-4"
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                  {type}
                </p>
                <p className="mt-2 text-sm font-semibold text-ink">{title}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-5 border-white/45 bg-[linear-gradient(180deg,rgba(251,252,251,0.96),rgba(244,248,245,0.94))]">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              Perche questa area
            </p>
            <h2 className="text-2xl font-semibold text-ink">
              Meno dispersione, piu contesto
            </h2>
            <p className="text-sm leading-6 text-muted">
              Qui UniFlow mette in ordine i materiali per esame e rende piu semplice
              trovare la sintesi giusta al momento giusto.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Riassunti", "Schemi", "Orale", "Ripasso finale"].map((item) => (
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
