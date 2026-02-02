import { NextResponse } from "next/server";
import { z } from "zod";
import { getMurDb, queryAll } from "../../../lib/mur-sqlite";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const params = Object.fromEntries(searchParams.entries());
  const { universityId, query } = z
    .object({
      universityId: z.string().optional().default(""),
      query: z.string().optional().default(""),
    })
    .parse(params);
  const trimmed = query.trim();
  if (!universityId || !trimmed) {
    return NextResponse.json([]);
  }

  const db = await getMurDb();
  const results = queryAll(
    db,
    `SELECT id, name, class_code, campus_city
     FROM courses
     WHERE university_id = ?
       AND name LIKE ? COLLATE NOCASE
     ORDER BY name
     LIMIT 20`,
    [universityId, `%${trimmed}%`]
  );

  return NextResponse.json(results);
}
