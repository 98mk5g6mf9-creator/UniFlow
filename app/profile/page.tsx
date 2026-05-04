"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import UniversityCourseContext from "../../components/forms/UniversityCourseContext";
import UniversityCoursePicker from "../../components/forms/UniversityCoursePicker";
import ProfileField from "../../components/profile/ProfileField";
import ProfileIdentityHeader from "../../components/profile/ProfileIdentityHeader";
import SettingsRow from "../../components/profile/SettingsRow";
import SettingsToggleRow from "../../components/profile/SettingsToggleRow";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Tag from "../../components/ui/Tag";
import { useProfile } from "../../hooks/useProfile";
import { saveProfile } from "../../lib/profile-store";
import {
  getProfileCourse,
  getProfileDisplayName,
  getProfileUniversity,
} from "../../lib/profile-utils";

type ProfileDraft = {
  firstName: string;
  lastName: string;
  email: string;
  academicYear: string;
  city: string;
  campus: string;
};

type ProfileTab = "profile" | "settings";

function createProfileDraft(profile: ReturnType<typeof useProfile>): ProfileDraft {
  return {
    firstName: profile.firstName,
    lastName: profile.lastName,
    email: profile.email,
    academicYear: profile.academicYear,
    city: profile.city,
    campus: profile.campus,
  };
}

function OverviewItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[1.4rem] border border-ink/8 bg-white/72 px-4 py-4">
      <p className="text-[11px] uppercase tracking-[0.24em] text-muted">{label}</p>
      <p className="mt-2 text-sm font-semibold text-ink">{value}</p>
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const profile = useProfile();
  const [draft, setDraft] = useState<ProfileDraft>(() => createProfileDraft(profile));
  const [activeTab, setActiveTab] = useState<ProfileTab>("profile");

  useEffect(() => {
    setDraft(createProfileDraft(profile));
  }, [profile]);

  const handleDraftChange = (field: keyof ProfileDraft, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const handleSavePersonalInfo = () => {
    const firstName = draft.firstName.trim();
    const lastName = draft.lastName.trim();
    const fullName = [firstName, lastName].filter(Boolean).join(" ").trim();

    saveProfile({
      firstName,
      lastName,
      name: fullName || profile.name,
      email: draft.email.trim(),
      academicYear: draft.academicYear.trim(),
      city: draft.city.trim(),
      campus: draft.campus.trim(),
    });
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    router.push("/");
    router.refresh();
  };

  const toggleSetting = (
    field: "notificationsEnabled" | "focusRemindersEnabled"
  ) => {
    saveProfile({ [field]: !profile[field] });
  };

  return (
    <div className="space-y-8 pb-8">
      <ProfileIdentityHeader profile={profile} onLogout={handleLogout} />

      <div className="rounded-[2rem] border border-ink/8 bg-surface/45 p-1">
        <div className="flex flex-wrap gap-2 rounded-[1.6rem] border border-ink/8 bg-white/72 p-2">
          {[
            { id: "profile" as const, label: "Profilo" },
            { id: "settings" as const, label: "Impostazioni" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={activeTab === tab.id}
              className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? "bg-accent text-paper shadow-[0_12px_24px_rgba(104,138,126,0.18)]"
                  : "bg-transparent text-muted hover:bg-paper hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-4">
          {activeTab === "profile" ? (
            <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
              <Card className="space-y-5 border-white/40 bg-surface-strong/82">
                <div className="space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
                    Profilo
                  </p>
                  <h2 className="text-2xl font-semibold text-ink">
                    Identita personale
                  </h2>
                  <p className="text-sm leading-6 text-muted">
                    I dati principali del tuo account studente, raccolti in uno
                    spazio chiaro e compatto.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <OverviewItem
                    label="Nome completo"
                    value={getProfileDisplayName(profile)}
                  />
                  <OverviewItem label="Email" value={profile.email} />
                  <OverviewItem
                    label="Universita"
                    value={getProfileUniversity(profile) || "Da selezionare"}
                  />
                  <OverviewItem
                    label="Corso"
                    value={getProfileCourse(profile) || "Da selezionare"}
                  />
                  <OverviewItem
                    label="Anno accademico"
                    value={profile.academicYear || "Da aggiungere"}
                  />
                  <OverviewItem
                    label="Focus studio"
                    value={profile.focus || "Non impostato"}
                  />
                </div>

                <div className="rounded-[1.5rem] border border-ink/8 bg-white/72 px-4 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Tag className="bg-paper">{profile.city}</Tag>
                    <Tag className="bg-paper">Privacy {profile.privacyLevel}</Tag>
                    <Tag className="bg-paper">Community {profile.communityScore}</Tag>
                  </div>
                </div>
              </Card>

              <Card className="space-y-6 border-white/40 bg-surface-strong/82">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
                      Modifica profilo
                    </p>
                    <h2 className="text-2xl font-semibold text-ink">
                      Dati personali e accademici
                    </h2>
                    <p className="text-sm leading-6 text-muted">
                      Aggiorna il tuo profilo e il percorso universitario senza
                      uscire da questa vista.
                    </p>
                  </div>
                  <Button
                    label="Salva dati"
                    variant="ghost"
                    onClick={handleSavePersonalInfo}
                    className="min-w-36"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <ProfileField
                    label="Nome"
                    value={draft.firstName}
                    onChange={(value) => handleDraftChange("firstName", value)}
                  />
                  <ProfileField
                    label="Cognome"
                    value={draft.lastName}
                    onChange={(value) => handleDraftChange("lastName", value)}
                  />
                  <ProfileField
                    label="Email"
                    type="email"
                    value={draft.email}
                    onChange={(value) => handleDraftChange("email", value)}
                  />
                  <ProfileField
                    label="Anno accademico"
                    description="Formato libero, ad esempio 2 anno o Magistrale 1."
                    value={draft.academicYear}
                    onChange={(value) => handleDraftChange("academicYear", value)}
                  />
                  <ProfileField
                    label="Citta"
                    value={draft.city}
                    onChange={(value) => handleDraftChange("city", value)}
                  />
                </div>

                <div className="rounded-[1.7rem] border border-ink/10 bg-paper/60 p-5">
                  <UniversityCoursePicker />
                </div>

                <div className="rounded-[1.5rem] border border-dashed border-ink/10 bg-paper/45 px-4 py-4">
                  <UniversityCourseContext emptyLabel="Seleziona universita e corso per completare il profilo accademico." />
                </div>
              </Card>
            </div>
          ) : (
            <Card className="space-y-5 border-white/40 bg-surface-strong/82">
              <div className="space-y-1.5 border-b border-ink/8 pb-4">
                <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
                  Impostazioni
                </p>
                <h2 className="text-2xl font-semibold text-ink">
                  Essenziali account
                </h2>
                <p className="text-sm leading-6 text-muted">
                  Solo i controlli utili per gestire notifiche, privacy e accesso.
                </p>
              </div>

              <div className="space-y-4">
                <SettingsToggleRow
                  title="Notifiche studio"
                  description="Aggiornamenti su promemoria, sessioni condivise e attivita utili."
                  checked={profile.notificationsEnabled}
                  onChange={() => toggleSetting("notificationsEnabled")}
                />
                <SettingsRow
                  title="Privacy account"
                  description="Visibilita e impostazione generale usata nel profilo."
                  value={profile.privacyLevel}
                />
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-paper/70 px-4 py-4 transition hover:bg-paper/90">
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-semibold text-ink">Logout account</p>
                    <p className="text-xs text-muted">
                      Chiudi la sessione corrente mantenendo intatti i dati locali del profilo.
                    </p>
                  </div>
                  <Button
                    label="Logout"
                    variant="secondary"
                    onClick={handleLogout}
                    className="min-w-28"
                  />
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
