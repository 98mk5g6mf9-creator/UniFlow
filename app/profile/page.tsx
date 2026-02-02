"use client";

import { useSyncExternalStore } from "react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import SectionHeader from "../../components/ui/SectionHeader";
import Tag from "../../components/ui/Tag";
import UniversityCoursePicker from "../../components/forms/UniversityCoursePicker";
import { weekSchedule } from "../../lib/mock-data";
import { defaultProfile } from "../../lib/profile-default";
import { getProfileSnapshot, subscribeProfile } from "../../lib/profile-store";

export default function ProfilePage() {
  const profile = useSyncExternalStore(
    subscribeProfile,
    getProfileSnapshot,
    () => defaultProfile
  );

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
            <p className="text-sm text-muted">{profile.courseName || profile.course}</p>
            <p className="text-sm text-muted">
              {profile.universityName || profile.university}
            </p>
            {profile.classNumber ? (
              <p className="text-xs text-muted">Classe {profile.classNumber}</p>
            ) : null}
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

      <Card className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            Percorso di studio
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-ink">
            Aggiorna universita e corso
          </h3>
          <p className="mt-2 text-sm text-muted">
            Usa la ricerca per ateneo e corso senza caricare tutti i dati sul client.
          </p>
        </div>
        <UniversityCoursePicker />
      </Card>
    </div>
  );
}
