"use client";

import { useMemo, useState } from "react";
import Card from "../../components/ui/Card";
import SectionHeader from "../../components/ui/SectionHeader";
import Tag from "../../components/ui/Tag";
import { globalNotes } from "../../lib/mock-data";

type Note = {
  id: string;
  title: string;
  exam: string;
  topic: string;
  tags: string[];
  content: string;
  author: string;
  createdAt: number;
};


function normalizeNote(n: any) {
  return {
    ...n,
    exam: n.exam ?? n.course ?? "",
    tags: Array.isArray(n.tags) ? n.tags : (n.tags ? [String(n.tags)] : []),
  };
}

const LS_KEY = "uniflow_public_notes_v1";

function uid() {
  return crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

function loadLocalNotes(): Note[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? (JSON.parse(raw) as Note[]) : [];
  } catch {
    return [];
  }
}

function saveLocalNotes(notes: Note[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(LS_KEY, JSON.stringify(notes));
}

export default function AppuntiPage() {
  const [localNotes, setLocalNotes] = useState<Note[]>(() => loadLocalNotes());

  const [q, setQ] = useState("");
  const [exam, setExam] = useState("");
  const [topic, setTopic] = useState("");

  const [title, setTitle] = useState("");
  const [newExam, setNewExam] = useState("");
  const [newTopic, setNewTopic] = useState("");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");

  const allNotes = useMemo(() => {
    // mock globale + “caricati” localmente
    const merged = [
      ...(globalNotes as any[]),
      ...localNotes,
    ].map(normalizeNote);

    // ordina per più recenti
    return merged.sort((a, b) => b.createdAt - a.createdAt);
  }, [localNotes]);

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return allNotes.filter(n => {
      if (exam && n.exam !== exam) return false;
      if (topic && n.topic !== topic) return false;

      if (!qq) return true;
      const hay = `${n.title} ${n.course} ${n.topic} ${n.tags.join(" ")} ${n.content}`.toLowerCase();
      return hay.includes(qq);
    });
  }, [allNotes, q, exam, topic]);

  const exams = useMemo(() => {
    return Array.from(new Set(allNotes.map(n => n.exam))).sort();
  }, [allNotes]);

  const topics = useMemo(() => {
    const base = exam ? allNotes.filter(n => n.exam === course) : allNotes;
    return Array.from(new Set(base.map(n => n.topic))).sort();
  }, [allNotes, exam]);

  function onCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !newExam.trim() || !newTopic.trim() || !content.trim()) return;

    const note: Note = {
      id: uid(),
      title: title.trim(),
      exam: newCourse.trim(),
      topic: newTopic.trim(),
      tags: tags.split(",").map(s => s.trim()).filter(Boolean),
      content: content.trim(),
      author: "Utente UniFlow",
      createdAt: Date.now(),
    };

    const next = [note, ...localNotes];
    setLocalNotes(next);
    saveLocalNotes(next);

    setTitle("");
    setNewExam("");
    setNewTopic("");
    setTags("");
    setContent("");
  }

  function removeLocal(id: string) {
    const next = localNotes.filter(n => n.id !== id);
    setLocalNotes(next);
    saveLocalNotes(next);
  }

  return (
    <div className="space-y-12">
      <SectionHeader
        eyebrow="Appunti"
        title="Libreria condivisa (MVP)"
        description="Carica appunti utili su un esame. Se approvati e apprezzati (upvote + salvataggi) ottieni crediti sconto sull’abbonamento UniFlow. Requisiti: contenuto originale, chiaro, non duplicato."
      />

      <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">Cerca</p>
              <h3 className="mt-2 text-2xl font-semibold text-ink">Trova appunti</h3>
            </div>
            <Tag className="bg-accent/10 text-accent">{filtered.length} risultati</Tag>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div className="space-y-1">
              <label className="text-sm font-semibold text-ink">Query</label>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Es. integrali, bilancio, verga…"
                className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-ink">Esame</label>
              <select
                value={exam}
                onChange={(e) => { setExam(e.target.value); setTopic(""); }}
                className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm"
              >
                <option value="">Tutti</option>
                {exams.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-ink">Argomento</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm"
              >
                <option value="">Tutti</option>
                {topics.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            {filtered.map((n) => {
              const isLocal = localNotes.some(x => x.id === n.id);
              return (
                <div key={n.id} className="rounded-3xl border border-ink/10 bg-paper p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-muted">{n.course} · {n.topic}</p>
                      <p className="text-sm font-semibold text-ink">{n.title}</p>
                    </div>
                    <div className="flex gap-2">
                      {n.tags?.slice(0,3)?.map((t) => (
                        <Tag key={t} className="bg-surface text-ink">{t}</Tag>
                      ))}
                      {isLocal && (
                        <Tag className="bg-accent-2/15 text-accent-2">Caricato da te</Tag>
                      )}
                    
                      <div className="flex gap-2">
                        <Tag className="bg-emerald-100 text-emerald-700">👍 {Math.floor(Math.random()*40)}</Tag>
                        <Tag className="bg-blue-100 text-blue-700">💾 {Math.floor(Math.random()*25)}</Tag>
                        <Tag className="bg-amber-100 text-amber-700">🏅 {Math.floor(Math.random()*15)} crediti</Tag>
                      </div>

                  </div>
                  </div>

                  <p className="text-sm text-muted whitespace-pre-wrap">{n.content}</p>

                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted">by {n.author}</p>
                    {isLocal && (
                      <button
                        type="button"
                        onClick={() => removeLocal(n.id)}
                        className="rounded-2xl border border-red-400/60 bg-paper px-3 py-2 text-xs font-semibold text-red-600"
                      >
                        Rimuovi
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">Carica</p>
          <h3 className="text-2xl font-semibold text-ink">Aggiungi un appunto</h3>
          <p className="text-sm text-muted">
            In questo MVP appare “pubblico”, ma in realtà viene salvato nel tuo browser. Poi lo renderemo davvero globale.
          </p>

          <form onSubmit={onCreate} className="space-y-3">
            <div className="space-y-1">
              <label className="text-sm font-semibold text-ink">Titolo</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm"
                placeholder="Es. Integrali: tecniche e esercizi"
              />
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-ink">Esame</label>
                <input
                  value={newExam}
                  onChange={(e) => setNewExam(e.target.value)}
                  className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm"
                  placeholder="Es. Analisi 1"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-ink">Argomento</label>
                <input
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm"
                  placeholder="Es. Integrali"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-ink">Tipo appunto</label>
              <select
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm"
              >
                <option value="">Seleziona</option>
                <option value="teoria">Teoria</option>
                <option value="esercizi">Esercizi</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-ink">Contenuto</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full min-h-[160px] rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm"
                placeholder="Incolla qui i tuoi appunti…"
              />
            </div>

            <button
              type="submit"
              className="rounded-2xl bg-ink px-4 py-2 text-sm font-semibold text-paper"
            >
              Pubblica (fake)
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
}
