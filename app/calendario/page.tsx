"use client";

import { useMemo, useState } from "react";
import { useStudyEvents } from "@/hooks/useStudyEvents";
import type { StudyEvent } from "@/lib/eventsStorage";

function todayYMD() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function CalendarioPage() {
  const { events, isReady, create, update, remove } = useStudyEvents();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(todayYMD());
  const [start, setStart] = useState("18:00");
  const [durationMin, setDurationMin] = useState(60);
  const [editingId, setEditingId] = useState<string | null>(null);

  const sorted = useMemo(() => {
    return [...events].sort((a, b) => {
      const ka = `${a.date} ${a.start}`;
      const kb = `${b.date} ${b.start}`;
      return ka.localeCompare(kb);
    });
  }, [events]);

  function resetForm() {
    setTitle("");
    setDate(todayYMD());
    setStart("18:00");
    setDurationMin(60);
    setEditingId(null);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    if (!editingId) {
      create({ title: title.trim(), date, start, durationMin });
    } else {
      update(editingId, { title: title.trim(), date, start, durationMin });
    }
    resetForm();
  }

  function startEdit(ev: StudyEvent) {
    setEditingId(ev.id);
    setTitle(ev.title);
    setDate(ev.date);
    setStart(ev.start);
    setDurationMin(ev.durationMin);
  }

  return (
    <div style={{ padding: 20, maxWidth: 760, margin: "0 auto", display: "grid", gap: 16 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800 }}>Calendario (Core)</h1>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 10, border: "1px solid #ddd", padding: 12, borderRadius: 12 }}>
        <div style={{ display: "grid", gap: 6 }}>
          <label style={{ fontWeight: 600 }}>Titolo</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Es. Ripasso chimica"
            style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
          />
        </div>

        <div style={{ display: "grid", gap: 6 }}>
          <label style={{ fontWeight: 600 }}>Data</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
          />
        </div>

        <div style={{ display: "grid", gap: 6 }}>
          <label style={{ fontWeight: 600 }}>Ora inizio</label>
          <input
            type="time"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
          />
        </div>

        <div style={{ display: "grid", gap: 6 }}>
          <label style={{ fontWeight: 600 }}>Durata (min)</label>
          <input
            type="number"
            min={5}
            step={5}
            value={durationMin}
            onChange={(e) => setDurationMin(Number(e.target.value))}
            style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: 10,
            borderRadius: 10,
            border: "1px solid #111",
            background: "#111",
            color: "white",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {editingId ? "Salva modifiche" : "Crea evento"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            style={{
              padding: 10,
              borderRadius: 10,
              border: "1px solid #ccc",
              background: "white",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Annulla
          </button>
        )}
      </form>

      <div style={{ display: "grid", gap: 10 }}>
        <h2 style={{ fontSize: 18, fontWeight: 800 }}>Eventi</h2>

        {!isReady ? (
          <div>Caricamento…</div>
        ) : sorted.length === 0 ? (
          <div style={{ opacity: 0.7 }}>Nessun evento. Creane uno sopra 👆</div>
        ) : (
          sorted.map((ev) => (
            <div
              key={ev.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: 12,
                padding: 12,
                display: "grid",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 800 }}>{ev.title}</div>
                  <div style={{ opacity: 0.7 }}>
                    {ev.date} · {ev.start} · {ev.durationMin} min
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => startEdit(ev)}
                    style={{ padding: "8px 10px", borderRadius: 10, border: "1px solid #ccc", background: "white", cursor: "pointer", fontWeight: 700 }}
                  >
                    Modifica
                  </button>
                  <button
                    onClick={() => remove(ev.id)}
                    style={{ padding: "8px 10px", borderRadius: 10, border: "1px solid #c00", background: "white", cursor: "pointer", fontWeight: 800 }}
                  >
                    Elimina
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
