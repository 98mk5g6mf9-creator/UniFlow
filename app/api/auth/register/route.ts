import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createUserSession,
  getSessionCookieName,
  getSessionCookieOptions,
  registerUser,
} from "../../../../lib/auth";

const registerSchema = z.object({
  name: z.string().trim().min(1, "Inserisci il nome."),
  email: z.string().trim().email("Inserisci un'email valida."),
  password: z.string().min(6, "La password deve avere almeno 6 caratteri."),
});

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dati non validi." },
      { status: 400 }
    );
  }

  const result = await registerUser(parsed.data);
  if (result.error || !result.user) {
    return NextResponse.json({ error: result.error }, { status: 409 });
  }

  const session = await createUserSession(result.user);
  const response = NextResponse.json({ user: result.user });
  response.cookies.set(getSessionCookieName(), session.cookieValue, getSessionCookieOptions());
  return response;
}
