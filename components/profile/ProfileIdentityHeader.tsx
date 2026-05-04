"use client";

import Image from "next/image";
import { useEffect, useId, useState, type ChangeEvent } from "react";
import type { ProfileData } from "../../lib/profile-default";
import { readAvatarFile, validateAvatarFile } from "../../lib/profile-avatar";
import { saveProfile } from "../../lib/profile-store";
import {
  getProfileAcademicSubtitle,
  getProfileBadges,
  getProfileDisplayName,
  getProfileInitials,
} from "../../lib/profile-utils";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Tag from "../ui/Tag";

interface ProfileIdentityHeaderProps {
  onLogout: () => void;
  profile: ProfileData;
}

const badgeToneClasses = {
  founder: "border-[#d5ddd7] bg-white/92 text-ink",
  cofounder: "border-[#d5ddd7] bg-white/92 text-ink",
  moderator: "border-[#d8e1db] bg-[#f5f8f6] text-[#476356]",
} as const;

export default function ProfileIdentityHeader({
  onLogout,
  profile,
}: ProfileIdentityHeaderProps) {
  const subtitle = getProfileAcademicSubtitle(profile);
  const badges = getProfileBadges(profile);
  const inputId = useId();
  const [pendingAvatarUrl, setPendingAvatarUrl] = useState("");
  const [avatarError, setAvatarError] = useState("");
  const [isSavingAvatar, setIsSavingAvatar] = useState(false);
  const avatarSrc = pendingAvatarUrl || profile.avatarUrl;

  useEffect(() => {
    setPendingAvatarUrl("");
    setAvatarError("");
    setIsSavingAvatar(false);
  }, [profile.avatarUrl]);

  const handleAvatarChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      validateAvatarFile(file);
      const nextAvatarUrl = await readAvatarFile(file);
      setPendingAvatarUrl(nextAvatarUrl);
      setAvatarError("");
    } catch (error) {
      setAvatarError(
        error instanceof Error
          ? error.message
          : "Impossibile aggiornare la foto profilo."
      );
    } finally {
      event.target.value = "";
    }
  };

  const handleSaveAvatar = () => {
    if (!pendingAvatarUrl) {
      return;
    }

    setIsSavingAvatar(true);
    saveProfile({ avatarUrl: pendingAvatarUrl });
  };

  const handleRemoveAvatar = () => {
    setPendingAvatarUrl("");
    setAvatarError("");
    setIsSavingAvatar(false);
    saveProfile({ avatarUrl: "" });
  };

  return (
    <Card className="overflow-hidden border-white/45 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(245,249,246,0.9))] p-0">
      <div className="border-b border-ink/8 px-6 py-6 md:px-8 md:py-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4 md:gap-5">
            <div className="space-y-2">
              <div className="relative aspect-square w-16 shrink-0 md:w-20">
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-white/70 bg-accent text-lg font-semibold text-paper shadow-[0_18px_36px_rgba(104,138,126,0.18)] md:text-xl">
                  {avatarSrc ? (
                    <Image
                      src={avatarSrc}
                      alt={`Foto profilo di ${getProfileDisplayName(profile)}`}
                      fill
                      unoptimized
                      sizes="80px"
                      className="rounded-full object-cover object-center"
                    />
                  ) : (
                    getProfileInitials(profile)
                  )}
                </div>
                <label
                  htmlFor={inputId}
                  className="absolute -bottom-1 left-1/2 inline-flex -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-white/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink shadow-[0_10px_20px_rgba(32,41,36,0.08)] transition hover:bg-white"
                >
                  Modifica
                </label>
                <input
                  id={inputId}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleAvatarChange}
                />
              </div>
              <div className="min-h-10 space-y-1">
                {pendingAvatarUrl ? (
                  <div className="flex flex-wrap gap-2">
                    <Button
                      label={isSavingAvatar ? "Salvataggio..." : "Salva foto"}
                      variant="ghost"
                      onClick={handleSaveAvatar}
                      disabled={isSavingAvatar}
                      className="min-w-24 bg-white/72 px-3 py-2 text-xs"
                    />
                    <Button
                      label="Rimuovi"
                      variant="ghost"
                      onClick={handleRemoveAvatar}
                      className="min-w-24 bg-white/72 px-3 py-2 text-xs text-[#9d5c52] hover:bg-white"
                    />
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="text-[11px] text-muted">PNG o JPG, max 2 MB.</p>
                    {profile.avatarUrl ? (
                      <button
                        type="button"
                        onClick={handleRemoveAvatar}
                        className="text-[11px] font-semibold text-[#9d5c52] transition hover:text-[#874b43]"
                      >
                        Rimuovi foto
                      </button>
                    ) : null}
                  </div>
                )}
                {avatarError ? (
                  <p className="max-w-36 text-[11px] text-[#9d5c52]">{avatarError}</p>
                ) : null}
              </div>
            </div>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
                  Account center
                </p>
                <div className="space-y-2">
                  <h1 className="font-display text-[2.1rem] leading-none tracking-[-0.05em] text-ink md:text-[2.7rem]">
                    {getProfileDisplayName(profile)}
                  </h1>
                  <p className="max-w-2xl text-sm leading-6 text-muted md:text-[0.95rem]">
                    {subtitle || "Aggiungi il tuo percorso accademico per completare il profilo."}
                  </p>
                </div>
              </div>

              {badges.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {badges.map((badge) => (
                    <Tag
                      key={badge.id}
                      className={`rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.14em] ${badgeToneClasses[badge.id]}`}
                    >
                      {badge.label}
                    </Tag>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              href="/community"
              label="Apri community"
              variant="ghost"
              className="min-w-40 bg-white/70"
            />
            <Button
              label="Logout"
              variant="secondary"
              onClick={onLogout}
              className="min-w-32 bg-white/80"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-3 px-6 py-5 md:grid-cols-3 md:px-8 md:py-6">
        <div className="rounded-[1.5rem] border border-ink/8 bg-white/80 px-4 py-4">
          <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
            Email
          </p>
          <p className="mt-2 text-sm font-semibold text-ink">{profile.email}</p>
        </div>
        <div className="rounded-[1.5rem] border border-ink/8 bg-white/80 px-4 py-4">
          <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
            Focus
          </p>
          <p className="mt-2 text-sm font-semibold text-ink">{profile.focus}</p>
        </div>
        <div className="rounded-[1.5rem] border border-ink/8 bg-white/80 px-4 py-4">
          <p className="text-[11px] uppercase tracking-[0.24em] text-muted">
            Privacy
          </p>
          <p className="mt-2 text-sm font-semibold text-ink">{profile.privacyLevel}</p>
        </div>
      </div>
    </Card>
  );
}
