import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import SectionHeader from "../../../components/ui/SectionHeader";
import { universities } from "../../../lib/mock-data";

export default function UniversityOnboardingPage() {
  return (
    <div className="space-y-12">
      <SectionHeader
        eyebrow="Step 1"
        title="Seleziona la tua universita"
        description="Sblocca la community locale e orari aggiornati per il tuo campus."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {universities.map((university) => (
          <Card key={university.id} className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-ink">
                  {university.name}
                </h3>
                <p className="text-sm text-muted">{university.city}</p>
              </div>
              <p className="text-sm text-muted">{university.students} studenti</p>
            </div>
            <p className="text-sm text-muted">
              Collegati ai gruppi del campus e agli eventi di orientamento.
            </p>
            <Button href="/onboarding/course" label="Seleziona" />
          </Card>
        ))}
      </div>
    </div>
  );
}
