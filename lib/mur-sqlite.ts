import fs from "node:fs/promises";
import path from "node:path";
import initSqlJs, { type Database as SqlJsDatabase } from "sql.js";

const DB_PATH = path.join(process.cwd(), "data", "db", "mur.sqlite");

declare global {
  // eslint-disable-next-line no-var
  var __murDb: SqlJsDatabase | undefined;
  // eslint-disable-next-line no-var
  var __murDbInit: Promise<SqlJsDatabase> | undefined;
}

function resolveSqlWasm(file: string) {
  return path.join(process.cwd(), "node_modules", "sql.js", "dist", file);
}

export async function getMurDb() {
  if (!globalThis.__murDbInit) {
    globalThis.__murDbInit = (async () => {
      const SQL = await initSqlJs({ locateFile: resolveSqlWasm });
      const dbBuffer = await fs.readFile(DB_PATH);
      const db = new SQL.Database(new Uint8Array(dbBuffer));
      globalThis.__murDb = db;
      return db;
    })();
  }
  return globalThis.__murDbInit;
}

export function queryAll(
  db: SqlJsDatabase,
  sql: string,
  params: Array<string | number | null> = []
) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows: Record<string, unknown>[] = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}
