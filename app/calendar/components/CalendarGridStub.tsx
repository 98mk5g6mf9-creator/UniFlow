"use client";

export default function CalendarGridStub({ model }: any) {
  const { filtered, deleteEvent, toggleDone } = model;

  return (
    <div className="space-y-2">
      {filtered.map((e: any) => (
        <div key={e.id} className="border rounded p-3 flex items-center gap-3">
          <div className="min-w-24 text-sm opacity-70">{e.type}</div>
          <div className="flex-1">
            <div className="font-medium">{e.title}</div>
            <div className="text-sm opacity-70">{e.courseName ?? "—"} • {e.status} • {e.priority}</div>
          </div>

          <button className="px-2 py-1 border rounded" onClick={() => toggleDone(e.id)}>
            ✅
          </button>
          <button className="px-2 py-1 border rounded" onClick={() => deleteEvent(e.id)}>
            🗑
          </button>
        </div>
      ))}
    </div>
  );
}
