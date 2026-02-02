import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import SectionHeader from "../../components/ui/SectionHeader";

const steps = [
  { title: "Universita e corso", description: "Seleziona il tuo percorso." },
  { title: "Setup calendario", description: "Imposta focus e revisioni." },
  { title: "Community", description: "Attiva chat e gruppi dedicati." },
];

export default function OnboardingPage() {
  return (
    <div className="space-y-12">
      <SectionHeader
        eyebrow="Onboarding"
        title="Attiva UniFlow in pochi minuti"
        description="Costruiamo il tuo profilo di studio per suggerirti orari, chat e priorita coerenti con il tuo percorso."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <Card key={step.title} className="fade-up">
            <p className="text-xs text-muted">Step {index + 1}</p>
            <h3 className="mt-2 text-xl font-semibold text-ink">
              {step.title}
            </h3>
            <p className="mt-3 text-sm text-muted">{step.description}</p>
          </Card>
        ))}
      </div>

      <Card className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            Pronto a partire
          </p>
          <p className="font-display text-2xl text-ink">
            Inizia dalla tua universita
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/onboarding/university" label="Scegli universita e corso" />
          <Button
            href="/calendar"
            label="Salta per ora"
            variant="ghost"
          />
        </div>
      </Card>
    </div>
  );
}
