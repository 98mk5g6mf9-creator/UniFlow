import fs from "node:fs/promises";
import fsSync from "node:fs";
import path from "node:path";
import initSqlJs, { type SqlJsStatic } from "sql.js";
import xlsx from "xlsx";
import { parse } from "csv-parse/sync";

type UniversityRow = {
  id: string;
  name: string;
  city: string | null;
  province: string | null;
  region: string | null;
};

type CourseRow = {
  universityId: string;
  universityName: string;
  name: string;
  classCode: string | null;
  className: string | null;
  campusCity: string | null;
  campusProvince: string | null;
  accessType: string | null;
  teachingMode: string | null;
  academicYear: number;
};

const RAW_DIR = path.join(process.cwd(), "data", "raw");
const DB_DIR = path.join(process.cwd(), "data", "db");
const DB_PATH = path.join(DB_DIR, "mur.sqlite");
const ATENEI_PATH = path.join(RAW_DIR, "atenei.xlsx");
const COURSES_PATH = path.join(RAW_DIR, "corsidilaurea_2010-2024.csv");

function normalizeHeader(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function normalizeName(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function detectDelimiter(text: string) {
  const firstLine = text.split(/\r?\n/, 1)[0] ?? "";
  const comma = (firstLine.match(/,/g) || []).length;
  const semicolon = (firstLine.match(/;/g) || []).length;
  return semicolon > comma ? ";" : ",";
}

function toNumber(value: unknown) {
  if (typeof value === "number") {
    return value;
  }
  const match = String(value ?? "").match(/\d{4}/);
  return match ? Number(match[0]) : 0;
}

function pickValue(record: Record<string, string>, keys: string[]) {
  for (const key of keys) {
    const value = record[key];
    if (value) {
      return value;
    }
  }
  return "";
}

function parseXlsx(filePath: string) {
  const workbook = xlsx.readFile(filePath, { cellText: false, cellDates: false });
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) {
    return [] as Record<string, string>[];
  }
  const sheet = workbook.Sheets[sheetName];
  const rows = xlsx.utils.sheet_to_json<string[]>(sheet, {
    header: 1,
    defval: "",
  });
  if (rows.length === 0) {
    return [] as Record<string, string>[];
  }
  const [rawHeaders, ...dataRows] = rows;
  const headers = rawHeaders.map((header) =>
    normalizeHeader(String(header))
  );
  return dataRows.map((row) => {
    const record: Record<string, string> = {};
    headers.forEach((header, index) => {
      record[header] = String(row[index] ?? "").trim();
    });
    return record;
  });
}

function parseCsv(filePath: string) {
  const text = fsSync.readFileSync(filePath, "utf-8");
  return parse(text, {
    columns: (header: string[]) => header.map((item) => normalizeHeader(item)),
    skip_empty_lines: true,
    delimiter: detectDelimiter(text),
    relax_column_count: true,
    bom: true,
  }) as Record<string, string>[];
}

function loadUniversities() {
  const rows = parseXlsx(ATENEI_PATH);
  const universities = new Map<string, UniversityRow>();
  const codeByName = new Map<string, string>();

  for (const row of rows) {
    const code = pickValue(row, [
      "cod_ateneo",
      "codice_ateneo",
      "codice",
      "codice_universita",
      "codice_ente",
    ]).toUpperCase();
    const name = pickValue(row, [
      "nomeesteso",
      "nome_esteso",
      "nomeoperativo",
      "nome_operativo",
      "denominazione",
      "ateneo",
      "nome",
    ]);
    const operativeName = pickValue(row, [
      "nomeoperativo",
      "nome_operativo",
      "ateneo",
      "nome",
    ]);
    if (!code && !name) {
      continue;
    }
    const id = code || name;
    universities.set(id, {
      id,
      name: name || operativeName || id,
      city: pickValue(row, ["citta", "comune", "sede", "localita"]) || null,
      province: pickValue(row, ["provincia", "sigla_provincia"]) || null,
      region: pickValue(row, ["regione"]) || null,
    });

    if (name) {
      codeByName.set(normalizeName(name), id);
    }
    if (operativeName) {
      codeByName.set(normalizeName(operativeName), id);
    }
  }

  return {
    universities: Array.from(universities.values()).sort((a, b) =>
      a.name.localeCompare(b.name, "it")
    ),
    codeByName,
  };
}

function resolveAcademicYear(row: Record<string, string>) {
  return (
    toNumber(row.anno_validita) ||
    toNumber(row.anno_accademico) ||
    toNumber(row.aa) ||
    toNumber(row.anno) ||
    toNumber(row.anno_accademico_inizio) ||
    toNumber(row.anno_inizio)
  );
}

function loadCourses(codeByName: Map<string, string>) {
  const rows = parseCsv(COURSES_PATH);
  const courses = new Map<string, { year: number; data: CourseRow }>();
  const missingUniversities = new Map<string, string>();

  for (const row of rows) {
    const universityName = pickValue(row, [
      "nomeoperativo",
      "nome_operativo",
      "nome_ateneo",
      "ateneo",
      "universita",
    ]);
    const universityId =
      codeByName.get(normalizeName(universityName)) || universityName;
    const name = pickValue(row, [
      "nome_corso",
      "nome_corsi",
      "nome",
      "denominazione_corso",
      "corso",
      "denominazione",
    ]);
    if (!universityId || !name || !universityName) {
      continue;
    }
    const classCode = pickValue(row, [
      "numero",
      "classe",
      "codice_classe",
      "classe_di_laurea",
    ]);
    const className = pickValue(row, [
      "des",
      "descrizione",
      "classe_di_laurea_descrizione",
      "descrizione_classe",
      "classe_nome",
    ]);
    const campusCity = pickValue(row, [
      "comune",
      "sede",
      "sede_corso",
      "localita",
    ]);
    const campusProvince = pickValue(row, [
      "provincia",
      "provincia_sede",
      "sigla_provincia",
    ]);
    const accessType = pickValue(row, ["accesso", "tipo_accesso"]);
    const teachingMode = pickValue(row, [
      "didattica",
      "modalita_didattica",
      "modalita",
      "tipo_didattica",
    ]);
    const academicYear = resolveAcademicYear(row);
    if (!codeByName.has(normalizeName(universityName))) {
      missingUniversities.set(universityId, universityName);
    }

    const dedupeKey = [
      universityId,
      name.toLowerCase(),
      classCode.toLowerCase(),
      campusCity.toLowerCase(),
    ].join("|");
    const payload: CourseRow = {
      universityId,
      universityName,
      name,
      classCode: classCode || null,
      className: className || null,
      campusCity: campusCity || null,
      campusProvince: campusProvince || null,
      accessType: accessType || null,
      teachingMode: teachingMode || null,
      academicYear,
    };

    const existing = courses.get(dedupeKey);
    if (!existing || academicYear >= existing.year) {
      courses.set(dedupeKey, { year: academicYear, data: payload });
    }
  }

  return {
    courses: Array.from(courses.values()).map((entry) => entry.data),
    missingUniversities,
  };
}

function seedDatabase(
  universities: UniversityRow[],
  courses: CourseRow[],
  SQL: SqlJsStatic
) {
  const db = new SQL.Database();

  db.exec(`
    DROP TABLE IF EXISTS courses;
    DROP TABLE IF EXISTS universities;

    CREATE TABLE universities (
      id TEXT PRIMARY KEY,
      name TEXT,
      city TEXT,
      province TEXT,
      region TEXT
    );

    CREATE TABLE courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      university_id TEXT,
      name TEXT,
      class_code TEXT,
      class_name TEXT,
      campus_city TEXT,
      campus_province TEXT,
      access_type TEXT,
      teaching_mode TEXT,
      academic_year INTEGER
    );

    CREATE INDEX idx_universities_name ON universities(name);
    CREATE INDEX idx_courses_university_name ON courses(university_id, name);
  `);

  const insertUniversity = db.prepare(
    `INSERT INTO universities (id, name, city, province, region)
     VALUES (?, ?, ?, ?, ?)`
  );
  const insertCourse = db.prepare(
    `INSERT INTO courses (
      university_id,
      name,
      class_code,
      class_name,
      campus_city,
      campus_province,
      access_type,
      teaching_mode,
      academic_year
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  db.exec("BEGIN");
  for (const row of universities) {
    insertUniversity.run([
      row.id,
      row.name,
      row.city,
      row.province,
      row.region,
    ]);
  }
  for (const row of courses) {
    insertCourse.run([
      row.universityId,
      row.name,
      row.classCode,
      row.className,
      row.campusCity,
      row.campusProvince,
      row.accessType,
      row.teachingMode,
      row.academicYear,
    ]);
  }
  db.exec("COMMIT");

  insertUniversity.free();
  insertCourse.free();

  const output = db.export();
  fsSync.writeFileSync(DB_PATH, Buffer.from(output));
}

async function run() {
  await fs.mkdir(DB_DIR, { recursive: true });
  await fs.access(ATENEI_PATH);
  await fs.access(COURSES_PATH);
  await fs.rm(DB_PATH, { force: true });

  const { universities, codeByName } = loadUniversities();
  const { courses, missingUniversities } = loadCourses(codeByName);
  if (missingUniversities.size > 0) {
    for (const [id, name] of missingUniversities.entries()) {
      universities.push({
        id,
        name,
        city: null,
        province: null,
        region: null,
      });
    }
  }
  const SQL = await initSqlJs({
    locateFile: (file) =>
      path.join(process.cwd(), "node_modules", "sql.js", "dist", file),
  });
  seedDatabase(universities, courses, SQL);

  console.log(
    `Seeded ${universities.length} universities and ${courses.length} courses into ${DB_PATH}.`
  );
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
