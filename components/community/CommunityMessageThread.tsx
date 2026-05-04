"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useProfile } from "../../hooks/useProfile";
import type { ChatMessage } from "../../lib/mock-data";
import { getProfileDisplayName, getProfileInitials } from "../../lib/profile-utils";
import { cn } from "../../lib/utils";

const reportReasons = ["Spam", "Offensivo", "Molestie", "Informazioni false", "Altro"] as const;

type ReportReason = (typeof reportReasons)[number];

type CommunityMessageThreadProps = {
  messages: ChatMessage[];
};

function getMessageInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export default function CommunityMessageThread({
  messages,
}: CommunityMessageThreadProps) {
  const profile = useProfile();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [reportTarget, setReportTarget] = useState<ChatMessage | null>(null);
  const [reportReason, setReportReason] = useState<ReportReason | null>(null);
  const [reportNote, setReportNote] = useState("");
  const [reportError, setReportError] = useState<string | null>(null);
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openMenuId || reportTarget) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };

    window.addEventListener("mousedown", handlePointerDown);
    return () => window.removeEventListener("mousedown", handlePointerDown);
  }, [openMenuId, reportTarget]);

  useEffect(() => {
    if (!toastMessage) {
      return;
    }

    const timeoutId = window.setTimeout(() => setToastMessage(null), 2200);
    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  const handleCopy = async (messageId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessageId(messageId);
      window.setTimeout(() => {
        setCopiedMessageId((current) => (current === messageId ? null : current));
      }, 1600);
    } catch {
      setCopiedMessageId(null);
    }

    setOpenMenuId(null);
  };

  const openReportModal = (message: ChatMessage) => {
    setReportTarget(message);
    setReportReason(null);
    setReportNote("");
    setReportError(null);
    setOpenMenuId(null);
  };

  const closeReportModal = () => {
    if (isSubmittingReport) {
      return;
    }

    setReportTarget(null);
    setReportReason(null);
    setReportNote("");
    setReportError(null);
  };

  const submitReport = async () => {
    if (!reportTarget) {
      return;
    }

    if (!reportReason) {
      setReportError("Seleziona un motivo prima di inviare la segnalazione.");
      return;
    }

    setIsSubmittingReport(true);
    setReportError(null);

    try {
      const response = await fetch("/api/community/reports", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          reportedMessageId: reportTarget.id,
          reason: reportReason,
          note: reportNote,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        setReportError(payload?.error ?? "Impossibile inviare la segnalazione.");
        return;
      }

      setReportTarget(null);
      setReportReason(null);
      setReportNote("");
      setToastMessage("Segnalazione inviata");
    } catch {
      setReportError("Impossibile inviare la segnalazione.");
    } finally {
      setIsSubmittingReport(false);
    }
  };

  return (
    <div ref={containerRef} className="mx-auto flex h-full max-w-4xl flex-col justify-end gap-3">
      {messages.map((message) => {
        const isOwnMessage = message.author === "Tu";
        const isMenuOpen = openMenuId === message.id;
        const isCopied = copiedMessageId === message.id;
        const avatarLabel = isOwnMessage ? getProfileDisplayName(profile) : message.author;
        const avatarInitials = isOwnMessage
          ? getProfileInitials(profile)
          : getMessageInitials(message.author);
        const avatarSrc = isOwnMessage ? profile.avatarUrl : "";

        return (
          <article
            key={message.id}
            className={cn(
              "group relative flex",
              isOwnMessage ? "justify-end" : "justify-start"
            )}
          >
            <div className="flex items-start gap-3">
              <div className="relative mt-1 h-9 w-9 shrink-0 overflow-hidden rounded-full border border-ink/8 bg-[linear-gradient(180deg,#f4f8f5,#e3ece6)] text-[11px] font-semibold text-[#486154] shadow-[0_10px_24px_rgba(67,82,74,0.08)]">
                {avatarSrc ? (
                  <Image
                    src={avatarSrc}
                    alt={`Foto profilo di ${avatarLabel}`}
                    fill
                    unoptimized
                    sizes="36px"
                    className="object-cover"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center">
                    {avatarInitials}
                  </span>
                )}
              </div>
              <div
                className={cn(
                  "relative max-w-[88%] rounded-[1.7rem] px-4 py-3 shadow-sm md:max-w-[72%]",
                  isOwnMessage
                    ? "rounded-br-md bg-accent text-paper"
                    : "rounded-bl-md border border-ink/8 bg-paper text-ink"
                )}
              >
                <button
                  type="button"
                  aria-label="Azioni messaggio"
                  aria-expanded={isMenuOpen}
                  onClick={() => setOpenMenuId((current) => (current === message.id ? null : message.id))}
                  className={cn(
                    "absolute top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border transition",
                    isOwnMessage
                      ? "left-[-2.75rem] border-white/15 bg-white/10 text-paper/76 hover:bg-white/16"
                      : "right-[-2.75rem] border-ink/10 bg-paper text-muted hover:bg-surface hover:text-ink",
                    "opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100",
                    isMenuOpen ? "opacity-100" : ""
                  )}
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <circle cx="5" cy="12" r="1.7" />
                    <circle cx="12" cy="12" r="1.7" />
                    <circle cx="19" cy="12" r="1.7" />
                  </svg>
                </button>

                {isMenuOpen ? (
                  <div
                    className={cn(
                      "absolute top-12 z-30 min-w-[11rem] rounded-[1.15rem] border bg-[rgba(255,255,255,0.98)] p-1.5 shadow-[0_20px_42px_rgba(67,82,74,0.16)] backdrop-blur-xl",
                      isOwnMessage ? "left-[-0.75rem]" : "right-[-0.75rem]",
                      isOwnMessage ? "border-white/70" : "border-ink/10"
                    )}
                  >
                    <Link
                      href="/profile"
                      onClick={() => setOpenMenuId(null)}
                      className="block rounded-[0.9rem] px-3 py-2 text-sm text-[#33413a] transition hover:bg-[#f2f7f4]"
                    >
                      Vai al profilo
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleCopy(message.id, message.text)}
                      className="block w-full rounded-[0.9rem] px-3 py-2 text-left text-sm text-[#33413a] transition hover:bg-[#f2f7f4]"
                    >
                      Copia testo
                    </button>
                    <button
                      type="button"
                      onClick={() => openReportModal(message)}
                      className="block w-full rounded-[0.9rem] px-3 py-2 text-left text-sm text-[#7b4f58] transition hover:bg-[#fbf2f4]"
                    >
                      Segnala
                    </button>
                  </div>
                ) : null}

                <div className="mb-2 flex items-center gap-2 text-xs">
                  <span
                    className={cn("font-semibold", isOwnMessage ? "text-paper" : "text-ink")}
                  >
                    {message.author}
                  </span>
                  <span className={isOwnMessage ? "text-paper/70" : "text-muted"}>
                    {message.role}
                  </span>
                </div>
                <p
                  className={cn(
                    "text-sm leading-6",
                    isOwnMessage ? "text-paper" : "text-ink"
                  )}
                >
                  {message.text}
                </p>
                <p
                  className={cn(
                    "mt-2 text-[11px]",
                    isOwnMessage ? "text-paper/70" : "text-muted"
                  )}
                >
                  {message.time}
                </p>
                {isCopied ? (
                  <p
                    className={cn(
                      "mt-2 text-[11px]",
                      isOwnMessage ? "text-paper/72" : "text-[#5d7467]"
                    )}
                  >
                    Testo copiato
                  </p>
                ) : null}
              </div>
            </div>
          </article>
        );
      })}

      {reportTarget ? (
        <div className="fixed inset-0 z-[90] flex items-end justify-center bg-[rgba(26,31,28,0.34)] p-4 md:items-center">
          <div
            className="absolute inset-0"
            onClick={closeReportModal}
            aria-hidden="true"
          />
          <div className="relative z-[91] w-full max-w-lg rounded-[2rem] border border-white/80 bg-[rgba(255,255,255,0.98)] p-5 shadow-[0_30px_80px_rgba(67,82,74,0.20)] backdrop-blur-xl md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-muted">Moderazione</p>
                <h2 className="mt-2 font-display text-[1.9rem] tracking-[-0.04em] text-ink">
                  Segnala messaggio
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Seleziona il motivo principale della segnalazione. Puoi aggiungere un dettaglio opzionale per aiutare il controllo.
                </p>
              </div>
              <button
                type="button"
                onClick={closeReportModal}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-paper text-muted transition hover:bg-surface"
                aria-label="Chiudi modal"
              >
                ×
              </button>
            </div>

            <div className="mt-6 grid gap-2">
              {reportReasons.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  onClick={() => {
                    setReportReason(reason);
                    setReportError(null);
                  }}
                  className={cn(
                    "rounded-[1.15rem] border px-4 py-3 text-left text-sm transition",
                    reportReason === reason
                      ? "border-accent/20 bg-accent text-paper"
                      : "border-ink/10 bg-paper text-ink hover:bg-surface"
                  )}
                >
                  {reason}
                </button>
              ))}
            </div>

            <label className="mt-5 block space-y-2">
              <span className="text-sm font-medium text-ink">Dettagli aggiuntivi</span>
              <textarea
                value={reportNote}
                onChange={(event) => setReportNote(event.target.value)}
                placeholder="Spiega il motivo (opzionale)"
                rows={4}
                className="w-full resize-none rounded-[1.3rem] border border-ink/10 bg-paper px-4 py-3 text-sm text-ink outline-none transition focus:border-accent/30"
              />
            </label>

            {reportError ? (
              <p className="mt-3 text-sm text-[#8a5560]">{reportError}</p>
            ) : null}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeReportModal}
                className="inline-flex h-11 items-center justify-center rounded-full border border-ink/10 bg-paper px-5 text-sm font-semibold text-ink transition hover:bg-surface"
              >
                Annulla
              </button>
              <button
                type="button"
                onClick={submitReport}
                disabled={isSubmittingReport}
                className={cn(
                  "inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold text-paper transition",
                  isSubmittingReport ? "cursor-wait bg-accent/60" : "bg-accent hover:bg-accent-strong"
                )}
              >
                {isSubmittingReport ? "Invio..." : "Invia segnalazione"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {toastMessage ? (
        <div className="pointer-events-none fixed bottom-5 left-1/2 z-[95] -translate-x-1/2 rounded-full border border-[#d8e4dc] bg-[rgba(255,255,255,0.96)] px-4 py-2 text-sm font-medium text-[#35584b] shadow-[0_14px_30px_rgba(67,82,74,0.12)] backdrop-blur-xl">
          {toastMessage}
        </div>
      ) : null}
    </div>
  );
}
