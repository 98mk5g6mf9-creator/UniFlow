import Card from "../../components/ui/Card";
import SectionHeader from "../../components/ui/SectionHeader";
import Tag from "../../components/ui/Tag";
import { weekSchedule } from "../../lib/mock-data";

export default function CalendarPage() {
  return (
    <div className="space-y-12">
      <SectionHeader
        eyebrow="Calendario"
        title="Il tuo ritmo di studio, sempre visibile"
        description="Blocchi di focus, revisioni e appuntamenti community in un planner leggero."
      />

      <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-ink">Questa settimana</h3>
            <Tag className="bg-accent/10 text-accent">5 giorni attivi</Tag>
          </div>
          <div className="space-y-5">
            {weekSchedule.map((day) => (
              <div
                key={day.day}
                className="rounded-3xl border border-ink/10 bg-paper p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-ink">{day.day}</p>
                  <p className="text-sm text-muted">{day.focus}</p>
                </div>
                <div className="mt-3 grid gap-2 md:grid-cols-3">
                  {day.slots.map((slot) => (
                    <div key={slot.time} className="rounded-2xl bg-surface px-3 py-2">
                      <p className="text-xs text-muted">{slot.time}</p>
                      <p className="text-sm font-semibold text-ink">{slot.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Focus trend
            </p>
            <p className="font-display text-3xl text-ink">+18%</p>
            <p className="text-sm text-muted">
              Ultime 2 settimane con blocchi mattina + community serale.
            </p>
          </Card>
          <Card className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              Prossimo obiettivo
            </p>
            <p className="text-lg font-semibold text-ink">Quiz Analisi II</p>
            <p className="text-sm text-muted">
              3 sessioni di ripasso previste e 1 simulazione.
            </p>
            <Tag className="bg-accent-2/15 text-accent-2">72 ore rimanenti</Tag>
          </Card>
        </div>
      </div>
    </div>
  );
}
