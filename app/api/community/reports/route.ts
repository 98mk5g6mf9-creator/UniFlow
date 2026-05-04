import { NextResponse } from "next/server";
import { z } from "zod";
import { createMessageReport } from "../../../../lib/auth-db";
import { getCurrentUser } from "../../../../lib/auth";

const reportSchema = z.object({
  reportedMessageId: z.string().trim().min(1, "Messaggio non valido."),
  reportedUserId: z.number().int().positive().nullable().optional(),
  reason: z.enum(["Spam", "Offensivo", "Molestie", "Informazioni false", "Altro"], {
    message: "Seleziona un motivo valido.",
  }),
  note: z.string().trim().max(500, "Il testo è troppo lungo.").optional(),
});

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = reportSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dati non validi." },
      { status: 400 }
    );
  }

  const session = await getCurrentUser();
  const report = await createMessageReport({
    reportedMessageId: parsed.data.reportedMessageId,
    reportedUserId: parsed.data.reportedUserId ?? null,
    reportingUserId: session?.user.id ?? null,
    reason: parsed.data.reason,
    note: parsed.data.note ?? null,
  });

  if (!report) {
    return NextResponse.json(
      { error: "Impossibile inviare la segnalazione in questo momento." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    report: {
      id: Number(report.id),
      createdAt: report.created_at,
    },
  });
}
