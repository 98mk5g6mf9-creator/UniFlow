import { Badge } from "@/components/ui/badge";

export default function EventPill({ type }: any) {
  const map: any = {
    exam:   { label: "Esame", cls: "bg-red-50 text-red-700 border-red-200" },
    study:  { label: "Studio", cls: "bg-blue-50 text-blue-700 border-blue-200" },
    deadline:{ label:"Scadenza", cls: "bg-amber-50 text-amber-800 border-amber-200" },
    lesson: { label: "Lezione", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  };

  const m = map[type] || map.study;

  return (
    <Badge className={`rounded-full border ${m.cls}`}>
      {m.label}
    </Badge>
  );
}
