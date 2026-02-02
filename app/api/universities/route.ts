import { NextResponse } from "next/server";
import { z } from "zod";
import { getMurDb, queryAll } from "../../../lib/mur-sqlite";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const params = Object.fromEntries(searchParams.entries());
  const { query } = z
    .object({ query: z.string().optional().default("") })
    .parse(params);
  const trimmed = query.trim();
  if (!trimmed) {
    return NextResponse.json([]);
  }

  const db = await getMurDb();
  const results = queryAll(
    db,
    `SELECT id, name, city, province
     FROM universities
     WHERE name LIKE ? COLLATE NOCASE
     ORDER BY name
     LIMIT 20`,
    [`%${trimmed}%`]
  );

  console.info(
    `[universities] query="${trimmed}" results=${results.length}`
  );

  return NextResponse.json(results);
}
