import { NextResponse } from "next/server";
import { getMurDb, queryAll } from "../../../lib/mur-sqlite";
import {
  CourseSearchParamsSchema,
  mapCourseSearchItem,
} from "../../../lib/university-course-api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const params = Object.fromEntries(searchParams.entries());
  const { universityId, query } = CourseSearchParamsSchema.parse(params);
  const trimmed = query;
  if (!trimmed) {
    return NextResponse.json([]);
  }

  const db = await getMurDb();
  const whereClause = universityId
    ? `WHERE courses.university_id = ?
       AND courses.name LIKE ? COLLATE NOCASE`
    : `WHERE courses.name LIKE ? COLLATE NOCASE`;
  const paramsList = universityId
    ? [universityId, `%${trimmed}%`]
    : [`%${trimmed}%`];
  const results = queryAll(
    db,
    `SELECT
       courses.id,
       courses.university_id,
       courses.name,
       courses.class_code,
       courses.class_name,
       courses.campus_city,
       universities.display_name AS university_name
     FROM courses
     LEFT JOIN universities ON universities.id = courses.university_id
     ${whereClause}
     ORDER BY courses.name, universities.display_name
     LIMIT 20`,
    paramsList
  );

  return NextResponse.json(
    results.map((row) =>
      mapCourseSearchItem(
        row,
        typeof row.university_name === "string" ? row.university_name : ""
      )
    )
  );
}
