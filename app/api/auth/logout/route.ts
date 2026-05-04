import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { destroySession, getSessionCookieName, getSessionCookieOptions } from "../../../../lib/auth";

export async function POST() {
  const cookieStore = await cookies();
  await destroySession(cookieStore.get(getSessionCookieName())?.value);

  const response = NextResponse.json({ ok: true });
  response.cookies.set(getSessionCookieName(), "", {
    ...getSessionCookieOptions(),
    expires: new Date(0),
    maxAge: 0,
  });
  return response;
}
