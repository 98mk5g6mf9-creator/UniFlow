import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import SectionHeader from "../../components/ui/SectionHeader";
import Tag from "../../components/ui/Tag";

export default function AiPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Supporto AI"
        title="Un aiuto rapido, integrato nel flusso di studio."
        description="UniFlow mostra gia la direzione: chiarimenti, sintesi e supporto operativo dentro un'interfaccia semplice e credibile."
      />

      <div className="grid gap-6 xl:grid-cols-[0.96fr_1.04fr]">
        <Card className="space-y-5 border-white/45 bg-[linear-gradient(180deg,rgba(251,252,251,0.96),rgba(244,248,245,0.94))]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
                Esempio
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">
                Da dubbio sparso a risposta chiara
              </h2>
            </div>
            <Tag className="bg-paper">Future-facing</Tag>
          </div>

          <div className="rounded-[1.4rem] border border-ink/8 bg-white/84 px-4 py-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
              Prompt
            </p>
            <p className="mt-2 text-sm leading-6 text-ink">
              Spiegami in modo semplice la differenza tra possesso e detenzione.
            </p>
          </div>

          <div className="rounded-[1.4rem] bg-[#edf4ef] px-4 py-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#6d8176]">
              Risposta
            </p>
            <p className="mt-2 text-sm leading-6 text-[#405149]">
              Il possesso implica un potere di fatto sulla cosa con atteggiamento
              da titolare; la detenzione invece usa il bene riconoscendo il diritto
              di un altro soggetto.
            </p>
          </div>
        </Card>

        <Card className="space-y-5 border-white/45 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(246,249,247,0.92))]">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
              Dove aiuta
            </p>
            <h2 className="text-2xl font-semibold text-ink">
              Supporto operativo sul materiale che stai usando
            </h2>
            <p className="text-sm leading-6 text-muted">
              L&apos;obiettivo non e riempire la pagina di promesse, ma mostrare un
              assistente utile per riassumere, chiarire concetti e preparare il ripasso.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {[
              ["Riassumi", "Riduce un capitolo in punti chiave leggibili."],
              ["Chiarisci", "Spiega un concetto con meno rumore e piu ordine."],
              ["Allena", "Prepara domande rapide per controllare il ripasso."],
            ].map(([title, copy]) => (
              <div
                key={title}
                className="rounded-[1.35rem] border border-ink/8 bg-white/82 px-4 py-4"
              >
                <p className="text-sm font-semibold text-ink">{title}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href="/auth?mode=register" label="Apri UniFlow" variant="primary" />
            <Button href="/appunti" label="Vedi Appunti" variant="secondary" />
          </div>
        </Card>
      </div>
    </div>
  );
}
