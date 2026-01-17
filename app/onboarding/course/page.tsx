import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";
import SectionHeader from "../../../components/ui/SectionHeader";
import { courses } from "../../../lib/mock-data";

export default function CourseOnboardingPage() {
  return (
    <div className="space-y-12">
      <SectionHeader
        eyebrow="Step 2"
        title="Scegli il tuo corso"
        description="Personalizziamo calendario e chat tematiche con focus sulle tue materie."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {courses.map((course) => (
          <Card key={course.id} className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-ink">{course.name}</h3>
              <p className="text-sm text-muted">{course.area}</p>
            </div>
            <p className="text-sm text-muted">
              Percorso di {course.semesters} semestri con community dedicata.
            </p>
            <Button href="/calendar" label="Attiva calendario" />
          </Card>
        ))}
      </div>
    </div>
  );
}
