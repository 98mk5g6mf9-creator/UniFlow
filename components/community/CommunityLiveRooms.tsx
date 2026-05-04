"use client";

import { useMemo, useState } from "react";
import type { ChatMessage } from "../../lib/mock-data";
import { useProfile } from "../../hooks/useProfile";
import { cn } from "../../lib/utils";
import CommunityMessageThread from "./CommunityMessageThread";
import Tag from "../ui/Tag";

type RoomVisibility = "Pubblica" | "Universita" | "Corso";
type TimerPreset = "Nessun timer" | "25/5" | "50/10";

type LiveRoom = {
  id: string;
  name: string;
  subject: string;
  visibility: RoomVisibility;
  participants: number;
  timerPreset: TimerPreset;
  participantNames: string[];
  messages: ChatMessage[];
};

const visibilityOptions: RoomVisibility[] = ["Pubblica", "Universita", "Corso"];
const timerOptions: TimerPreset[] = ["Nessun timer", "25/5", "50/10"];

const initialRooms: LiveRoom[] = [
  {
    id: "room-design-sprint",
    name: "Sprint UX del pomeriggio",
    subject: "Design del Prodotto",
    visibility: "Pubblica",
    participants: 14,
    timerPreset: "25/5",
    participantNames: ["Marta Rossi", "Luca Bianchi", "Sara Greco", "Tommaso Villa"],
    messages: [
      {
        id: "design-1",
        author: "Luca",
        role: "Focus lead",
        text: "Partiamo con 25 minuti su wireframe e raccolta insight.",
        time: "14:10",
      },
      {
        id: "design-2",
        author: "Sara",
        role: "Studentessa",
        text: "Io sono sul case study finale, condivido gli appunti a fine blocco.",
        time: "14:12",
      },
    ],
  },
  {
    id: "room-poli-statistica",
    name: "Ripasso Statistica pre-esame",
    subject: "Statistica",
    visibility: "Universita",
    participants: 9,
    timerPreset: "50/10",
    participantNames: ["Giulia Neri", "Andrea Fontana", "Paolo Moretti"],
    messages: [
      {
        id: "stat-1",
        author: "Giulia",
        role: "Moderatrice",
        text: "Ultimi 20 minuti sul capitolo di regressione, poi pausa.",
        time: "16:05",
      },
    ],
  },
  {
    id: "room-algoritmi",
    name: "Sessione debug Algoritmi",
    subject: "Algoritmi e Strutture Dati",
    visibility: "Corso",
    participants: 6,
    timerPreset: "Nessun timer",
    participantNames: ["Elena Sala", "Marco Conti", "Nadia Ricci"],
    messages: [
      {
        id: "algo-1",
        author: "Marco",
        role: "Tutor peer",
        text: "Sto ricontrollando gli esercizi sul greedy. Scrivete pure il dubbio che avete.",
        time: "18:21",
      },
    ],
  },
];

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function buildRoomMessage(id: string, author: string, role: string, text: string): ChatMessage {
  return {
    id,
    author,
    role,
    text,
    time: new Date().toLocaleTimeString("it-IT", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

export default function CommunityLiveRooms() {
  const profile = useProfile();
  const [rooms, setRooms] = useState<LiveRoom[]>(initialRooms);
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [joinedRoomIds, setJoinedRoomIds] = useState<string[]>([]);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [messageDraft, setMessageDraft] = useState("");
  const [roomNameDraft, setRoomNameDraft] = useState("");
  const [subjectDraft, setSubjectDraft] = useState(profile.courseName || "Design del Prodotto");
  const [visibilityDraft, setVisibilityDraft] = useState<RoomVisibility>("Pubblica");
  const [timerDraft, setTimerDraft] = useState<TimerPreset>("Nessun timer");

  const activeRoom = useMemo(
    () => rooms.find((room) => room.id === activeRoomId) ?? null,
    [activeRoomId, rooms]
  );

  const liveCount = rooms.length;
  const currentUserName = profile.name || "Tu";
  const previewRooms = rooms.slice(0, 3);

  const enterRoom = (roomId: string) => {
    setActiveRoomId(roomId);

    if (joinedRoomIds.includes(roomId)) {
      return;
    }

    setJoinedRoomIds((current) => [...current, roomId]);
    setRooms((current) =>
      current.map((room) =>
        room.id === roomId
          ? {
              ...room,
              participants: room.participants + 1,
              participantNames: room.participantNames.includes(currentUserName)
                ? room.participantNames
                : [currentUserName, ...room.participantNames].slice(0, 5),
            }
          : room
      )
    );
  };

  const leaveRoom = () => {
    setActiveRoomId(null);
    setMessageDraft("");
  };

  const createRoom = () => {
    const roomName = roomNameDraft.trim();
    const subject = subjectDraft.trim();

    if (!roomName || !subject) {
      return;
    }

    const roomId = `room-${Date.now()}`;
    const newRoom: LiveRoom = {
      id: roomId,
      name: roomName,
      subject,
      visibility: visibilityDraft,
      participants: 1,
      timerPreset: timerDraft,
      participantNames: [currentUserName],
      messages: [
        buildRoomMessage(
          `${roomId}-welcome`,
          "UniFlow",
          "Sistema",
          `Sessione creata. Inizia a coordinare il focus su ${subject.toLowerCase()}.`
        ),
      ],
    };

    setRooms((current) => [newRoom, ...current]);
    setJoinedRoomIds((current) => [...current, roomId]);
    setActiveRoomId(roomId);
    setIsCreateOpen(false);
    setRoomNameDraft("");
    setSubjectDraft(profile.courseName || "Design del Prodotto");
    setVisibilityDraft("Pubblica");
    setTimerDraft("Nessun timer");
  };

  const sendMessage = () => {
    const text = messageDraft.trim();
    if (!text || !activeRoom) {
      return;
    }

    setRooms((current) =>
      current.map((room) =>
        room.id === activeRoom.id
          ? {
              ...room,
              messages: [
                ...room.messages,
                buildRoomMessage(
                  `${room.id}-${Date.now()}`,
                  "Tu",
                  "Partecipante",
                  text
                ),
              ],
            }
          : room
      )
    );
    setMessageDraft("");
  };

  return (
    <>
      <section className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(246,250,247,0.98))] shadow-soft">
        <div className="border-b border-ink/8 px-5 py-6 md:px-8 md:py-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
                  Sessioni studio
                </p>
                <Tag className="border-emerald-200 bg-emerald-50 text-emerald-700">
                  {liveCount} attive ora
                </Tag>
              </div>
              <h2 className="font-display text-[2rem] leading-[1.02] tracking-[-0.04em] text-ink md:text-[2.35rem]">
                Sessioni di studio rapide, sotto la community.
              </h2>
              <p className="text-sm leading-6 text-muted">
                Uno spazio secondario per entrare al volo in una sessione attiva, vedere chi sta studiando e aprire un focus condiviso senza spostare il baricentro della pagina dalle discussioni.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  if (previewRooms[0]) {
                    enterRoom(previewRooms[0].id);
                  }
                }}
                className="inline-flex h-11 items-center justify-center rounded-full border border-ink/10 bg-paper px-5 text-sm font-semibold text-ink transition hover:bg-surface"
              >
                Unisciti
              </button>
              <button
                type="button"
                onClick={() => setIsCreateOpen(true)}
                className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-paper transition hover:bg-accent-strong"
              >
                Crea sessione
              </button>
            </div>
          </div>
        </div>

        <div className="px-5 py-5 md:px-8 md:py-6">
          <div className="grid gap-4 lg:grid-cols-3">
            {previewRooms.length > 0 ? (
              previewRooms.map((room) => (
                <article
                  key={room.id}
                  className="rounded-[1.7rem] border border-ink/10 bg-paper/92 p-5 shadow-sm transition hover:bg-paper"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Tag className="border-emerald-200 bg-emerald-50 text-emerald-700">
                          Live now
                        </Tag>
                        <Tag>{room.visibility}</Tag>
                      </div>
                      <h3 className="text-lg font-semibold tracking-[-0.03em] text-ink">
                        {room.name}
                      </h3>
                      <p className="text-sm text-muted">{room.subject}</p>
                    </div>
                    <div className="text-right text-sm text-muted">
                      <p>{room.participants} partecipanti</p>
                      {room.timerPreset !== "Nessun timer" ? <p>{room.timerPreset}</p> : null}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4">
                    <div className="flex -space-x-2">
                      {room.participantNames.slice(0, 3).map((name) => (
                        <span
                          key={name}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white bg-[#dce9e1] text-[11px] font-semibold text-[#35584b]"
                        >
                          {getInitials(name)}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => enterRoom(room.id)}
                      className="inline-flex h-10 items-center justify-center rounded-full border border-accent/15 bg-accent px-4 text-sm font-semibold text-paper transition hover:bg-accent-strong"
                    >
                      Entra
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className="lg:col-span-3 rounded-[1.8rem] border border-dashed border-ink/10 bg-paper/70 px-6 py-10 text-center">
                <p className="text-lg font-semibold text-ink">Nessuna sessione attiva</p>
                <p className="mt-2 text-sm text-muted">
                  Crea la prima sessione studio per avviare una sessione condivisa di focus.
                </p>
              </div>
            )}
          </div>
        </div>

        {activeRoom ? (
          <div className="border-t border-ink/8 bg-surface-strong/90 px-5 py-5 md:px-8 md:py-6">
            <div className="rounded-[1.9rem] border border-ink/10 bg-paper/94 shadow-sm">
              <div className="border-b border-ink/8 px-5 py-5 md:px-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-[1.85rem] tracking-[-0.04em] text-ink">
                      {activeRoom.name}
                    </h3>
                    <p className="text-sm leading-6 text-muted">
                      Vista sessione essenziale per coordinarsi, tenere il focus e scambiarsi messaggi rapidi.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={leaveRoom}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-ink/10 bg-paper px-4 text-sm font-semibold text-ink transition hover:bg-surface"
                  >
                    Lascia sessione
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Tag>{activeRoom.subject}</Tag>
                  <Tag>{activeRoom.visibility}</Tag>
                  {activeRoom.timerPreset !== "Nessun timer" ? (
                    <Tag className="border-emerald-200 bg-emerald-50 text-emerald-700">
                      Timer {activeRoom.timerPreset}
                    </Tag>
                  ) : null}
                  <Tag>{activeRoom.participants} partecipanti</Tag>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {activeRoom.participantNames.slice(0, 4).map((name) => (
                        <span
                          key={name}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white bg-[#dce9e1] text-xs font-semibold text-[#35584b]"
                        >
                          {getInitials(name)}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-muted">
                      Sessione focalizzata su {activeRoom.subject.toLowerCase()}.
                    </p>
                  </div>
                  <p className="text-sm text-muted">
                    {activeRoom.timerPreset === "Nessun timer"
                      ? "Focus libero"
                      : `Ciclo attivo ${activeRoom.timerPreset}`}
                  </p>
                </div>
              </div>

              <div className="px-4 py-5 md:px-6">
                <CommunityMessageThread messages={activeRoom.messages} />
              </div>

              <div className="border-t border-ink/8 bg-surface px-4 py-4 md:px-6">
                <div className="mx-auto max-w-4xl">
                  <div className="rounded-[1.7rem] border border-ink/10 bg-paper p-2 shadow-sm">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                      <label className="min-w-0 flex-1">
                        <span className="sr-only">Scrivi un messaggio nella sessione</span>
                        <input
                          value={messageDraft}
                          onChange={(event) => setMessageDraft(event.target.value)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter") {
                              event.preventDefault();
                              sendMessage();
                            }
                          }}
                          placeholder="Scrivi un messaggio rapido alla sessione..."
                          className="h-[52px] w-full bg-transparent px-3 text-sm text-ink outline-none placeholder:text-muted"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={sendMessage}
                        className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-paper transition hover:bg-accent-strong"
                      >
                        Invia
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </section>

      {isCreateOpen ? (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-[rgba(26,31,28,0.36)] p-4 md:items-center">
          <div className="w-full max-w-xl rounded-[2rem] border border-white/80 bg-[rgba(255,255,255,0.97)] p-5 shadow-[0_30px_80px_rgba(67,82,74,0.20)] backdrop-blur-xl md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-muted">Nuova sessione</p>
                <h2 className="mt-2 font-display text-[2rem] tracking-[-0.04em] text-ink">
                  Crea una sessione studio
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-paper text-muted transition hover:bg-surface"
                aria-label="Chiudi modal"
              >
                ×
              </button>
            </div>

            <div className="mt-6 grid gap-4">
              <label className="space-y-2">
                <span className="text-sm font-medium text-ink">Nome sessione</span>
                <input
                  value={roomNameDraft}
                  onChange={(event) => setRoomNameDraft(event.target.value)}
                  placeholder="Es. Sprint pomeridiano Statistica"
                  className="h-12 w-full rounded-2xl border border-ink/10 bg-paper px-4 text-sm text-ink outline-none transition focus:border-accent/30"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-ink">Materia o corso</span>
                <input
                  value={subjectDraft}
                  onChange={(event) => setSubjectDraft(event.target.value)}
                  placeholder="Es. Economia Aziendale"
                  className="h-12 w-full rounded-2xl border border-ink/10 bg-paper px-4 text-sm text-ink outline-none transition focus:border-accent/30"
                />
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-ink">Visibilita</span>
                  <select
                    value={visibilityDraft}
                    onChange={(event) => setVisibilityDraft(event.target.value as RoomVisibility)}
                    className="h-12 w-full rounded-2xl border border-ink/10 bg-paper px-4 text-sm text-ink outline-none transition focus:border-accent/30"
                  >
                    {visibilityOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-ink">Timer</span>
                  <select
                    value={timerDraft}
                    onChange={(event) => setTimerDraft(event.target.value as TimerPreset)}
                    className="h-12 w-full rounded-2xl border border-ink/10 bg-paper px-4 text-sm text-ink outline-none transition focus:border-accent/30"
                  >
                    {timerOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setIsCreateOpen(false)}
                className="inline-flex h-11 items-center justify-center rounded-full border border-ink/10 bg-paper px-5 text-sm font-semibold text-ink transition hover:bg-surface"
              >
                Annulla
              </button>
              <button
                type="button"
                onClick={createRoom}
                className={cn(
                  "inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold text-paper transition",
                  roomNameDraft.trim() && subjectDraft.trim()
                    ? "bg-accent hover:bg-accent-strong"
                    : "cursor-not-allowed bg-accent/50"
                )}
              >
                Crea sessione
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
