import fs from "node:fs/promises";
import path from "node:path";
import initSqlJs, { type Database as SqlJsDatabase } from "sql.js";
import { queryAll } from "./mur-sqlite";

const AUTH_DB_PATH = path.join(process.cwd(), "data", "db", "auth.sqlite");

declare global {
  var __authDb: SqlJsDatabase | undefined;
  var __authDbInit: Promise<SqlJsDatabase> | undefined;
  var __authDbWriteQueue: Promise<void> | undefined;
}

function resolveSqlWasm(file: string) {
  return path.join(process.cwd(), "node_modules", "sql.js", "dist", file);
}

async function persistAuthDb(db: SqlJsDatabase) {
  const data = db.export();
  await fs.mkdir(path.dirname(AUTH_DB_PATH), { recursive: true });
  await fs.writeFile(AUTH_DB_PATH, Buffer.from(data));
}

function ensureSchema(db: SqlJsDatabase) {
  execute(
    db,
    `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      password_salt TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS message_reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reported_message_id TEXT NOT NULL,
      reported_user_id INTEGER,
      reporting_user_id INTEGER,
      reason TEXT NOT NULL,
      note TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (reported_user_id) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (reporting_user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_token_hash ON sessions(token_hash);
    CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_message_reports_message_id ON message_reports(reported_message_id);
    CREATE INDEX IF NOT EXISTS idx_message_reports_reporting_user_id ON message_reports(reporting_user_id);
  `
  );
}

function execute(
  db: SqlJsDatabase,
  sql: string,
  params: Array<string | number | null> = []
) {
  const statement = db.prepare(sql);
  statement.bind(params);
  statement.step();
  statement.free();
}

export type AuthUserRecord = {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  password_salt: string;
  created_at: string;
};

export type MessageReportRecord = {
  id: number;
  reported_message_id: string;
  reported_user_id: number | null;
  reporting_user_id: number | null;
  reason: string;
  note: string | null;
  created_at: string;
};

export async function getAuthDb() {
  if (!globalThis.__authDbInit) {
    globalThis.__authDbInit = (async () => {
      const SQL = await initSqlJs({ locateFile: resolveSqlWasm });
      let db: SqlJsDatabase;

      try {
        const dbBuffer = await fs.readFile(AUTH_DB_PATH);
        db = new SQL.Database(new Uint8Array(dbBuffer));
      } catch {
        db = new SQL.Database();
      }

      ensureSchema(db);
      globalThis.__authDb = db;
      await persistAuthDb(db);
      return db;
    })();
  }

  return globalThis.__authDbInit;
}

export async function runAuthWrite<T>(callback: (db: SqlJsDatabase) => T | Promise<T>) {
  const previous = globalThis.__authDbWriteQueue ?? Promise.resolve();
  let release!: () => void;
  globalThis.__authDbWriteQueue = new Promise<void>((resolve) => {
    release = resolve;
  });

  await previous;

  try {
    const db = await getAuthDb();
    const result = await callback(db);
    await persistAuthDb(db);
    return result;
  } finally {
    release();
  }
}

export async function findUserByEmail(email: string) {
  const db = await getAuthDb();
  const rows = queryAll(db, "SELECT * FROM users WHERE email = ? LIMIT 1", [email]);
  return (rows[0] as AuthUserRecord | undefined) ?? null;
}

export async function createUser(input: {
  email: string;
  name: string;
  passwordHash: string;
  passwordSalt: string;
}) {
  return runAuthWrite(async (db) => {
    const existing = queryAll(db, "SELECT id FROM users WHERE email = ? LIMIT 1", [input.email]);
    if (existing.length > 0) {
      return null;
    }

    const createdAt = new Date().toISOString();
    execute(
      db,
      `
        INSERT INTO users (name, email, password_hash, password_salt, created_at)
        VALUES (?, ?, ?, ?, ?)
      `,
      [input.name, input.email, input.passwordHash, input.passwordSalt, createdAt]
    );

    const row = queryAll(db, "SELECT * FROM users WHERE email = ? LIMIT 1", [input.email])[0];
    return (row as AuthUserRecord | undefined) ?? null;
  });
}

export async function createSession(input: {
  expiresAt: string;
  tokenHash: string;
  userId: number;
}) {
  return runAuthWrite(async (db) => {
    const createdAt = new Date().toISOString();
    execute(
      db,
      `
        INSERT INTO sessions (user_id, token_hash, expires_at, created_at)
        VALUES (?, ?, ?, ?)
      `,
      [input.userId, input.tokenHash, input.expiresAt, createdAt]
    );
  });
}

export async function findSessionByTokenHash(tokenHash: string) {
  const db = await getAuthDb();
  const rows = queryAll(
    db,
    `
      SELECT sessions.user_id, sessions.token_hash, sessions.expires_at, users.name, users.email
      FROM sessions
      JOIN users ON users.id = sessions.user_id
      WHERE sessions.token_hash = ?
      LIMIT 1
    `,
    [tokenHash]
  );

  return (rows[0] as
    | {
        email: string;
        expires_at: string;
        name: string;
        token_hash: string;
        user_id: number;
      }
    | undefined) ?? null;
}

export async function deleteSessionByTokenHash(tokenHash: string) {
  return runAuthWrite(async (db) => {
    execute(db, "DELETE FROM sessions WHERE token_hash = ?", [tokenHash]);
  });
}

export async function deleteExpiredSessions() {
  return runAuthWrite(async (db) => {
    execute(db, "DELETE FROM sessions WHERE expires_at <= ?", [new Date().toISOString()]);
  });
}

export async function createMessageReport(input: {
  reportedMessageId: string;
  reportedUserId?: number | null;
  reportingUserId?: number | null;
  reason: string;
  note?: string | null;
}) {
  return runAuthWrite(async (db) => {
    const createdAt = new Date().toISOString();
    execute(
      db,
      `
        INSERT INTO message_reports (
          reported_message_id,
          reported_user_id,
          reporting_user_id,
          reason,
          note,
          created_at
        )
        VALUES (?, ?, ?, ?, ?, ?)
      `,
      [
        input.reportedMessageId,
        input.reportedUserId ?? null,
        input.reportingUserId ?? null,
        input.reason,
        input.note?.trim() || null,
        createdAt,
      ]
    );

    const row = queryAll(
      db,
      `
        SELECT *
        FROM message_reports
        WHERE id = last_insert_rowid()
        LIMIT 1
      `
    )[0];

    return (row as MessageReportRecord | undefined) ?? null;
  });
}
