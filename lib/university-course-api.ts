import { z } from "zod";

export const SEARCH_DATA_SOURCE = "sqlite";

const SearchQuerySchema = z
  .object({
    q: z.string().optional(),
    query: z.string().optional(),
  })
  .transform(({ q, query }) => normalizeSearchText(query ?? q ?? ""));

export const UniversitySearchParamsSchema = SearchQuerySchema;

export const CourseSearchParamsSchema = z
  .object({
    universityId: z.string().optional().default(""),
    q: z.string().optional(),
    query: z.string().optional(),
  })
  .transform(({ universityId, q, query }) => ({
    universityId,
    query: (query ?? q ?? "").trim(),
  }));

export type UniversitySearchItem = {
  id: string;
  name: string;
  rawName?: string;
  city?: string;
  code?: string;
};

export type CourseSearchItem = {
  id: string;
  name: string;
  universityId: string;
  universityName: string;
  classNumber?: string;
  className?: string;
  campusCity?: string;
};

function stringOrEmpty(value: unknown) {
  return typeof value === "string" ? value : String(value ?? "");
}

function optionalString(value: unknown) {
  const normalized = stringOrEmpty(value).trim();
  return normalized || undefined;
}

export function normalizeSearchText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function buildUniversitySearchUrl(query: string) {
  return `/api/universities?query=${encodeURIComponent(query)}`;
}

export function buildCourseSearchUrl(universityId: string, query: string) {
  const searchParams = new URLSearchParams();
  if (universityId) {
    searchParams.set("universityId", universityId);
  }
  searchParams.set("query", query);
  return `/api/courses?${searchParams.toString()}`;
}

export function mapUniversitySearchItem(
  row: Record<string, unknown>
): UniversitySearchItem {
  return {
    id: stringOrEmpty(row.id),
    name: stringOrEmpty(row.display_name || row.name),
    rawName: optionalString(row.name),
    city: optionalString(row.city),
  };
}

export function mapCourseSearchItem(
  row: Record<string, unknown>,
  universityName: string
): CourseSearchItem {
  return {
    id: stringOrEmpty(row.id),
    name: stringOrEmpty(row.name),
    universityId: stringOrEmpty(row.university_id),
    universityName,
    classNumber: optionalString(row.class_code),
    className: optionalString(row.class_name),
    campusCity: optionalString(row.campus_city),
  };
}
