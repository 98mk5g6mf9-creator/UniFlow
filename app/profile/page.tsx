import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import SectionHeader from "../../components/ui/SectionHeader";
import Tag from "../../components/ui/Tag";
import { profile, weekSchedule } from "../../lib/mock-data";

export default function ProfilePage() {
  return (
    <div className="space-y-12">
      <SectionHeader
        eyebrow="Profilo"
        title="Il tuo spazio personale"
        description="Progressi, preferenze di studio e accesso rapido alle azioni chiave."
      />

      <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
        <Card className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Studente
            </p>
            <h3 className="font-display text-3xl text-ink">{profile.name}</h3>
            <p className="text-sm text-muted">{profile.course}</p>
            <p className="text-sm text-muted">{profile.university}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Tag className="bg-accent/10 text-accent">{profile.focus}</Tag>
            <Tag className="bg-accent-2/15 text-accent-2">Streak {profile.streak}</Tag>
            <Tag>Community {profile.communityScore}</Tag>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/calendar" label="Apri calendario" variant="ghost" />
            <Button href="/settings" label="Gestisci preferenze" variant="secondary" />
          </div>
        </Card>

        <Card className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            Prossime sessioni
          </p>
          <div className="space-y-3">
            {weekSchedule[1].slots.map((slot) => (
              <div key={slot.time} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-ink">{slot.title}</p>
                  <p className="text-xs text-muted">{slot.time}</p>
                </div>
                <Tag className="bg-paper">{weekSchedule[1].day}</Tag>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
