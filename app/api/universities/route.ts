import { NextResponse } from "next/server";
import { getMurDb, queryAll } from "../../../lib/mur-sqlite";
import {
  mapUniversitySearchItem,
  SEARCH_DATA_SOURCE,
  UniversitySearchParamsSchema,
} from "../../../lib/university-course-api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const params = Object.fromEntries(searchParams.entries());
  const trimmed = UniversitySearchParamsSchema.parse(params);
  if (!trimmed) {
    return NextResponse.json([]);
  }

  const db = await getMurDb();
  const results = queryAll(
    db,
    `SELECT id, name, display_name, city, province
     FROM universities
     WHERE search_text LIKE ?
     ORDER BY display_name
     LIMIT 20`,
    [`%${trimmed}%`]
  );

  console.info(
    `[universities] source=${SEARCH_DATA_SOURCE} query="${trimmed}" results=${results.length}`
  );

  return NextResponse.json(results.map(mapUniversitySearchItem));
}
