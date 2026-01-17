import Card from "../../components/ui/Card";
import SectionHeader from "../../components/ui/SectionHeader";
import Tag from "../../components/ui/Tag";
import { settings } from "../../lib/mock-data";

export default function SettingsPage() {
  return (
    <div className="space-y-12">
      <SectionHeader
        eyebrow="Impostazioni"
        title="Personalizza il tuo focus"
        description="Attiva modalita specifiche per studio, notifiche e backup automatici."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {settings.map((item, index) => (
          <Card key={item.id} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
              <Tag className={index % 2 === 0 ? "bg-accent/10 text-accent" : "bg-accent-2/15 text-accent-2"}>
                Attivo
              </Tag>
            </div>
            <p className="text-sm text-muted">{item.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
