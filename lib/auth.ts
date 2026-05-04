import "server-only";

import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import {
  createSession,
  createUser,
  deleteExpiredSessions,
  deleteSessionByTokenHash,
  findSessionByTokenHash,
  findUserByEmail,
  type AuthUserRecord,
} from "./auth-db";

const SESSION_COOKIE = "uniflow_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;
const AUTH_SECRET = "uniflow-dev-auth-secret";

type CookieReader = {
  get(name: string): { value: string } | undefined;
};

export type AuthUser = {
  email: string;
  id: number;
  name: string;
};

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function hashPassword(password: string, salt: string) {
  return scryptSync(password, salt, 64).toString("hex");
}

function signSessionToken(token: string) {
  return createHmac("sha256", AUTH_SECRET).update(token).digest("hex");
}

function createSignedCookieValue(token: string) {
  return `${token}.${signSessionToken(token)}`;
}

function readSignedSessionToken(value?: string) {
  if (!value) {
    return null;
  }

  const [token, signature] = value.split(".");
  if (!token || !signature) {
    return null;
  }

  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(signSessionToken(token));
  if (signatureBuffer.length !== expectedBuffer.length) {
    return null;
  }

  return timingSafeEqual(signatureBuffer, expectedBuffer) ? token : null;
}

function toAuthUser(user: Pick<AuthUserRecord, "email" | "id" | "name">): AuthUser {
  return {
    id: Number(user.id),
    name: user.name,
    email: user.email,
  };
}

export function getSessionCookieName() {
  return SESSION_COOKIE;
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    maxAge: SESSION_TTL_SECONDS,
    path: "/",
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
  };
}

export async function registerUser(input: {
  email: string;
  name: string;
  password: string;
}) {
  const normalizedEmail = normalizeEmail(input.email);
  const existingUser = await findUserByEmail(normalizedEmail);
  if (existingUser) {
    return { error: "Esiste già un account con questa email.", user: null };
  }

  const passwordSalt = randomBytes(16).toString("hex");
  const passwordHash = hashPassword(input.password, passwordSalt);
  const user = await createUser({
    email: normalizedEmail,
    name: input.name.trim(),
    passwordHash,
    passwordSalt,
  });

  if (!user) {
    return { error: "Impossibile creare l'account in questo momento.", user: null };
  }

  return { error: null, user: toAuthUser(user) };
}

export async function loginUser(input: { email: string; password: string }) {
  const normalizedEmail = normalizeEmail(input.email);
  const user = await findUserByEmail(normalizedEmail);

  if (!user) {
    return { error: "Account non trovato. Registrati prima di accedere.", user: null };
  }

  const passwordHash = hashPassword(input.password, user.password_salt);
  const passwordBuffer = Buffer.from(passwordHash);
  const storedBuffer = Buffer.from(user.password_hash);

  if (
    passwordBuffer.length !== storedBuffer.length ||
    !timingSafeEqual(passwordBuffer, storedBuffer)
  ) {
    return { error: "Password non corretta.", user: null };
  }

  return { error: null, user: toAuthUser(user) };
}

export async function createUserSession(user: AuthUser) {
  await deleteExpiredSessions();
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000).toISOString();

  await createSession({
    expiresAt,
    tokenHash: hashToken(token),
    userId: user.id,
  });

  return {
    cookieValue: createSignedCookieValue(token),
    expiresAt,
  };
}

export async function destroySession(cookieValue?: string) {
  const token = readSignedSessionToken(cookieValue);
  if (!token) {
    return;
  }

  await deleteSessionByTokenHash(hashToken(token));
}

export async function getCurrentUser(cookieStore?: CookieReader) {
  await deleteExpiredSessions();
  const store = cookieStore ?? (await cookies());
  const token = readSignedSessionToken(store.get(SESSION_COOKIE)?.value);

  if (!token) {
    return null;
  }

  const session = await findSessionByTokenHash(hashToken(token));
  if (!session) {
    return null;
  }

  if (new Date(session.expires_at).getTime() <= Date.now()) {
    await deleteSessionByTokenHash(session.token_hash);
    return null;
  }

  return {
    user: {
      id: Number(session.user_id),
      name: session.name,
      email: session.email,
    },
  };
}
