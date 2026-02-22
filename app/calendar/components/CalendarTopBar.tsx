"use client";

import type { EventType } from "@/lib/calendar/types";

export default function CalendarTopBar({ model }: any) {
  const { filters, setFilters } = model;

  const setQ = (q: string) => setFilters((f: any) => ({ ...f, q }));
  const toggleType = (t: EventType) =>
    setFilters((f: any) => {
      const next = new Set(f.types);
      next.has(t) ? next.delete(t) : next.add(t);
      return { ...f, types: next };
    });

  return (
    <div className="border-b p-3 flex flex-wrap gap-2 items-center">
      <button className="px-2 py-1 border rounded">⬅︎</button>
      <button className="px-2 py-1 border rounded">Oggi</button>
      <button className="px-2 py-1 border rounded">➡︎</button>

      <div className="mx-2 h-6 w-px bg-gray-300" />

      <button className="px-2 py-1 border rounded">Giorno</button>
      <button className="px-2 py-1 border rounded">Settimana</button>
      <button className="px-2 py-1 border rounded">Mese</button>

      <div className="mx-2 h-6 w-px bg-gray-300" />

      <button className="px-2 py-1 border rounded" onClick={() => toggleType("exam")}>Solo esami</button>
      <button className="px-2 py-1 border rounded" onClick={() => toggleType("study")}>Solo studio</button>

      <div className="mx-2 h-6 w-px bg-gray-300" />

      <input
        className="px-2 py-1 border rounded w-64"
        placeholder="Cerca..."
        value={filters.q}
        onChange={(e) => setQ(e.target.value)}
      />

      <div className="flex-1" />

      <button className="px-2 py-1 border rounded">➕ Nuovo</button>
      <button className="px-2 py-1 border rounded">🤖 Auto-pianifica</button>
      <button className="px-2 py-1 border rounded">🎛 Filtri</button>
    </div>
  );
}
