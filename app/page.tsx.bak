import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import SectionHeader from "../components/ui/SectionHeader";
import Tag from "../components/ui/Tag";
import { weekSchedule } from "../lib/mock-data";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="space-y-6">
          <Tag className="bg-accent/10 text-accent">Nuovo MVP studenti</Tag>
          <h1 className="font-display text-4xl text-ink md:text-5xl">
            UniFlow, la regia quotidiana per la vita universitaria.
          </h1>
          <p className="text-lg text-muted">
            Onboarding rapido, calendario studio su misura e community attiva per
            universita e corsi. Tutto in un flusso semplice.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/onboarding" label="Inizia onboarding" />
            <Button href="/calendar" label="Apri calendario" variant="ghost" />
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-muted">
            <span>Calendario core con focus time</span>
            <span>Chat globali e tematiche</span>
            <span>Profilo e preferenze rapide</span>
          </div>
        </div>
        <Card className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">
                Oggi
              </p>
              <p className="font-display text-2xl text-ink">Lunedi focus</p>
            </div>
            <Tag className="bg-accent-2/15 text-accent-2">Pomodoro x4</Tag>
          </div>
          <div className="space-y-4">
            {weekSchedule[0].slots.map((slot) => (
              <div
                key={slot.time}
                className="flex items-center justify-between rounded-2xl bg-paper px-4 py-3"
              >
                <p className="text-sm text-muted">{slot.time}</p>
                <p className="text-sm font-semibold text-ink">{slot.title}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-muted">
            <span>Stato: completo 45%</span>
            <span>Focus: 3 ore pianificate</span>
          </div>
        </Card>
      </section>

      <section className="space-y-8">
        <SectionHeader
          eyebrow="Percorso"
          title="Onboarding guidato in 3 step"
          description="Scegli universita, corso e modalita studio per attivare un calendario coerente e una community mirata."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Universita",
              text: "Abbina campus, sedi, orari e community locale.",
            },
            {
              step: "02",
              title: "Corso",
              text: "Programma, sessioni, materie chiave e chat dedicate.",
            },
            {
              step: "03",
              title: "Calendario",
              text: "Ritmo personale con focus blocks e revisioni.",
            },
          ].map((item) => (
            <Card key={item.step} className="fade-up">
              <p className="text-xs text-muted">Step {item.step}</p>
              <h3 className="mt-2 text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-muted">{item.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
        <Card className="space-y-4">
          <SectionHeader
            eyebrow="Community"
            title="Una chat che segue il tuo contesto"
            description="Passa dalla chat globale alle stanze per universita e corso senza perdere il filo."
          />
          <Button href="/community" label="Vai alla community" variant="secondary" />
        </Card>
        <Card className="space-y-4">
          <SectionHeader
            eyebrow="Profilo"
            title="Profilo operativo"
            description="Tieni traccia dei progressi, dei focus days e delle preferenze personali."
          />
          <div className="flex flex-wrap gap-3">
            <Button href="/profile" label="Apri profilo" variant="ghost" />
            <Button href="/settings" label="Impostazioni" variant="ghost" />
          </div>
        </Card>
      </section>
    </div>
  );
}
