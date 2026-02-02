import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import SectionHeader from "../../../components/ui/SectionHeader";
import UniversityCoursePicker from "../../../components/forms/UniversityCoursePicker";

export default function UniversityOnboardingPage() {
  return (
    <div className="space-y-12">
      <SectionHeader
        eyebrow="Step 1"
        title="Seleziona universita e corso"
        description="Sblocca la community locale e personalizza calendario e chat tematiche."
      />

      <Card className="space-y-6">
        <UniversityCoursePicker />
        <div className="flex flex-wrap gap-3">
          <Button href="/calendar" label="Continua" />
          <Button href="/onboarding" label="Indietro" variant="ghost" />
        </div>
      </Card>
    </div>
  );
}
