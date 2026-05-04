import fs from "node:fs/promises";
import fsSync from "node:fs";
import path from "node:path";
import initSqlJs, { type SqlJsStatic } from "sql.js";
import xlsx from "xlsx";

type UniversityRow = {
  id: string;
  name: string;
  displayName: string;
  searchText: string;
  city: string | null;
  province: string | null;
  region: string | null;
};

type CourseRow = {
  id: string;
  universityId: string;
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
const SOURCE_XLSX_PATH = path.join(
  RAW_DIR,
  "Corsi_universitari_italiani_latest_official_MUR_2024.xlsx"
);
const OFFER_SHEET = "Offerta_2024";
const UNIVERSITIES_SHEET = "Atenei_2024";

const displayNameOverrides = new Map<string, string>([
  ["aosta", "Universita della Valle d'Aosta"],
  ["bari", "Universita degli Studi di Bari"],
  ["bari politecnico", "Politecnico di Bari"],
  ["basilicata", "Universita degli Studi della Basilicata"],
  ["bergamo", "Universita degli Studi di Bergamo"],
  ["bologna", "Universita di Bologna"],
  ["bolzano", "Libera Universita di Bolzano"],
  ["brescia", "Universita degli Studi di Brescia"],
  ["cagliari", "Universita degli Studi di Cagliari"],
  ["calabria", "Universita della Calabria"],
  ["camerino", "Universita degli Studi di Camerino"],
  ["cassino", "Universita degli Studi di Cassino e del Lazio Meridionale"],
  ["catania", "Universita degli Studi di Catania"],
  ["ferrara", "Universita degli Studi di Ferrara"],
  ["firenze", "Universita degli Studi di Firenze"],
  ["foggia", "Universita di Foggia"],
  ["genova", "Universita degli Studi di Genova"],
  ["insubria", "Universita degli Studi dell'Insubria"],
  ["l'aquila", "Universita degli Studi dell'Aquila"],
  ["macerata", "Universita degli Studi di Macerata"],
  ["marche", "Universita Politecnica delle Marche"],
  ["messina", "Universita degli Studi di Messina"],
  ["milano", "Universita degli Studi di Milano"],
  ["milano bicocca", "Universita degli Studi di Milano-Bicocca"],
  ["milano politecnico", "Politecnico di Milano"],
  ["modena e reggio emilia", "Universita degli Studi di Modena e Reggio Emilia"],
  ["molise", "Universita degli Studi del Molise"],
  ["padova", "Universita degli Studi di Padova"],
  ["palermo", "Universita degli Studi di Palermo"],
  ["parma", "Universita di Parma"],
  ["pavia", "Universita degli Studi di Pavia"],
  ["perugia", "Universita degli Studi di Perugia"],
  ["perugia stranieri", "Universita per Stranieri di Perugia"],
  ["piemonte orientale", "Universita del Piemonte Orientale"],
  ["pisa", "Universita di Pisa"],
  ["roma foro italico", "Universita degli Studi di Roma Foro Italico"],
  ["roma la sapienza", "Sapienza Universita di Roma"],
  ["roma luiss", "LUISS Guido Carli"],
  ["roma lumsa", "Libera Universita Maria Santissima Assunta"],
  ["roma tor vergata", "Universita degli Studi di Roma Tor Vergata"],
  ["roma tre", "Universita degli Studi Roma Tre"],
  ["salento", "Universita del Salento"],
  ["salerno", "Universita degli Studi di Salerno"],
  ["sannio", "Universita degli Studi del Sannio"],
  ["sassari", "Universita degli Studi di Sassari"],
  ["siena", "Universita degli Studi di Siena"],
  ["siena stranieri", "Universita per Stranieri di Siena"],
  ["teramo", "Universita degli Studi di Teramo"],
  ["torino", "Universita degli Studi di Torino"],
  ["torino politecnico", "Politecnico di Torino"],
  ["trento", "Universita degli Studi di Trento"],
  ["trieste", "Universita degli Studi di Trieste"],
  ["tuscia", "Universita degli Studi della Tuscia"],
  ["udine", "Universita degli Studi di Udine"],
  ["urbino", "Universita degli Studi di Urbino Carlo Bo"],
  ["venezia iuav", "Universita Iuav di Venezia"],
  ["verona", "Universita degli Studi di Verona"],
]);

const aliasOverrides = new Map<string, string[]>([
  ["bologna", ["unibo"]],
  ["brescia", ["unibs"]],
  ["catania", ["unict"]],
  ["firenze", ["unifi"]],
  ["genova", ["unige"]],
  ["milano", ["unimi"]],
  ["milano bicocca", ["unimib"]],
  ["milano politecnico", ["polimi"]],
  ["padova", ["unipd"]],
  ["palermo", ["unipa"]],
  ["parma", ["unipr"]],
  ["pavia", ["unipv"]],
  ["perugia", ["unipg"]],
  ["pisa", ["unipi"]],
  ["roma la sapienza", ["sapienza", "uniroma1"]],
  ["roma tor vergata", ["tor vergata", "uniroma2"]],
  ["roma tre", ["uniroma3"]],
  ["salerno", ["unisa"]],
  ["siena", ["unisi"]],
  ["torino", ["unito"]],
  ["torino politecnico", ["polito"]],
  ["trento", ["unitn"]],
  ["trieste", ["units"]],
  ["udine", ["uniud"]],
  ["verona", ["univr"]],
]);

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

function normalizeSearchText(value: string) {
  return normalizeName(value).replace(/[^a-z0-9]+/g, " ").trim();
}

function slugify(value: string) {
  const normalized = normalizeName(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return normalized || "item";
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

function parseSheet(
  workbook: xlsx.WorkBook,
  sheetName: string
): Record<string, string>[] {
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    throw new Error(`Sheet "${sheetName}" not found in ${SOURCE_XLSX_PATH}.`);
  }

  const rows = xlsx.utils.sheet_to_json<string[]>(sheet, {
    header: 1,
    defval: "",
  });
  if (rows.length === 0) {
    return [];
  }

  const [rawHeaders, ...dataRows] = rows;
  const headers = rawHeaders.map((header) => normalizeHeader(String(header)));

  return dataRows.map((row) => {
    const record: Record<string, string> = {};
    headers.forEach((header, index) => {
      record[header] = String(row[index] ?? "").trim();
    });
    return record;
  });
}

function buildUniversityId(name: string) {
  return slugify(name);
}

function buildUniversityDisplayName(name: string) {
  const normalized = normalizeName(name);
  const override = displayNameOverrides.get(normalized);
  if (override) {
    return override;
  }

  if (/universita|politecnico|bocconi|cattolica|humanitas|luiss|lumsa|iulm|iuav/i.test(name)) {
    return name;
  }

  return `Universita degli Studi di ${name}`;
}

function buildUniversitySearchText({
  name,
  displayName,
  city,
  province,
}: {
  name: string;
  displayName: string;
  city: string | null;
  province: string | null;
}) {
  const normalizedName = normalizeName(name);
  const aliases = aliasOverrides.get(normalizedName) ?? [];
  const terms = new Set<string>([
    name,
    displayName,
    city ?? "",
    province ?? "",
    ...aliases,
  ]);

  if (displayName.startsWith("Universita degli Studi di ")) {
    const shortName = displayName.replace("Universita degli Studi di ", "");
    terms.add(`Universita di ${shortName}`);
    terms.add(`Universita degli studi di ${shortName}`);
  }

  return normalizeSearchText(Array.from(terms).join(" "));
}

function buildCourseId(course: Omit<CourseRow, "id">) {
  return slugify(
    [
      course.universityId,
      course.name,
      course.classCode ?? "",
      course.campusCity ?? "",
    ].join(" ")
  );
}

function loadUniversities(rows: Record<string, string>[]) {
  const universities = new Map<string, UniversityRow>();

  for (const row of rows) {
    const name = pickValue(row, ["ateneo", "nome", "universita"]);
    if (!name) {
      continue;
    }

    const key = normalizeName(name);
    if (universities.has(key)) {
      continue;
    }

    const city = pickValue(row, ["comune", "citta", "sede"]) || null;
    const province = pickValue(row, ["provincia"]) || null;
    const displayName = buildUniversityDisplayName(name);

    universities.set(key, {
      id: buildUniversityId(name),
      name,
      displayName,
      searchText: buildUniversitySearchText({
        name,
        displayName,
        city,
        province,
      }),
      city,
      province,
      region: null,
    });
  }

  return universities;
}

function loadCourses(
  rows: Record<string, string>[],
  universities: Map<string, UniversityRow>
) {
  const courses = new Map<string, { year: number; data: CourseRow }>();

  for (const row of rows) {
    const universityName = pickValue(row, ["ateneo", "universita"]);
    const courseName = pickValue(row, ["corso", "nome_corso"]);
    if (!universityName || !courseName) {
      continue;
    }

    const universityKey = normalizeName(universityName);
    const knownUniversity = universities.get(universityKey);
    if (!knownUniversity) {
      const city = pickValue(row, ["comune", "citta", "sede"]) || null;
      const province = pickValue(row, ["provincia"]) || null;
      const displayName = buildUniversityDisplayName(universityName);
      universities.set(universityKey, {
        id: buildUniversityId(universityName),
        name: universityName,
        displayName,
        searchText: buildUniversitySearchText({
          name: universityName,
          displayName,
          city,
          province,
        }),
        city,
        province,
        region: null,
      });
    }

    const university = universities.get(universityKey);
    if (!university) {
      continue;
    }

    const payloadWithoutId: Omit<CourseRow, "id"> = {
      universityId: university.id,
      name: courseName,
      classCode: pickValue(row, ["classe_numero", "classe"]) || null,
      className: pickValue(row, ["classe_nome"]) || null,
      campusCity: pickValue(row, ["comune", "citta", "sede"]) || null,
      campusProvince: pickValue(row, ["provincia"]) || null,
      accessType: pickValue(row, ["accesso"]) || null,
      teachingMode: pickValue(row, ["didattica"]) || null,
      academicYear: toNumber(
        pickValue(row, ["anno_validita", "anno_accademico", "anno"])
      ),
    };
    const payload: CourseRow = {
      id: buildCourseId(payloadWithoutId),
      ...payloadWithoutId,
    };

    const existing = courses.get(payload.id);
    if (!existing || payload.academicYear >= existing.year) {
      courses.set(payload.id, { year: payload.academicYear, data: payload });
    }
  }

  return Array.from(courses.values()).map((entry) => entry.data);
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
      display_name TEXT,
      search_text TEXT,
      city TEXT,
      province TEXT,
      region TEXT
    );

    CREATE TABLE courses (
      id TEXT PRIMARY KEY,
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
    CREATE INDEX idx_universities_search_text ON universities(search_text);
    CREATE INDEX idx_courses_university_name ON courses(university_id, name);
  `);

  const insertUniversity = db.prepare(
    `INSERT INTO universities (id, name, display_name, search_text, city, province, region)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  );
  const insertCourse = db.prepare(
    `INSERT INTO courses (
      id,
      university_id,
      name,
      class_code,
      class_name,
      campus_city,
      campus_province,
      access_type,
      teaching_mode,
      academic_year
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  db.exec("BEGIN");
  for (const row of universities) {
    insertUniversity.run([
      row.id,
      row.name,
      row.displayName,
      row.searchText,
      row.city,
      row.province,
      row.region,
    ]);
  }
  for (const row of courses) {
    insertCourse.run([
      row.id,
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
  await fs.access(SOURCE_XLSX_PATH);
  await fs.rm(DB_PATH, { force: true });

  const workbook = xlsx.readFile(SOURCE_XLSX_PATH, {
    cellText: false,
    cellDates: false,
  });
  const universityMap = loadUniversities(parseSheet(workbook, UNIVERSITIES_SHEET));
  const courses = loadCourses(parseSheet(workbook, OFFER_SHEET), universityMap);
  const universities = Array.from(universityMap.values()).sort((a, b) =>
    a.name.localeCompare(b.name, "it")
  );

  const SQL = await initSqlJs({
    locateFile: (file: string) =>
      path.join(process.cwd(), "node_modules", "sql.js", "dist", file),
  });

  seedDatabase(universities, courses, SQL);

  console.log(
    `Seeded ${universities.length} universities and ${courses.length} courses from ${path.basename(SOURCE_XLSX_PATH)} into ${DB_PATH}.`
  );
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
