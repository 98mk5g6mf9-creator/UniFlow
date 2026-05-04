import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createUserSession,
  getSessionCookieName,
  getSessionCookieOptions,
  loginUser,
} from "../../../../lib/auth";

const loginSchema = z.object({
  email: z.string().trim().email("Inserisci un'email valida."),
  password: z.string().min(1, "Inserisci la password."),
});

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dati non validi." },
      { status: 400 }
    );
  }

  const result = await loginUser(parsed.data);
  if (result.error || !result.user) {
    return NextResponse.json({ error: result.error }, { status: 401 });
  }

  const session = await createUserSession(result.user);
  const response = NextResponse.json({ user: result.user });
  response.cookies.set(getSessionCookieName(), session.cookieValue, getSessionCookieOptions());
  return response;
}
