import fs from "node:fs/promises";
import path from "node:path";

const RAW_DIR = path.join(process.cwd(), "data", "raw");

const FILES = [
  "https://dati-ustat.mur.gov.it/dataset/bed0c71e-9f86-4a0f-a266-963b6f7bbbd2/resource/a332a119-6c4b-44f5-80eb-3aca45a9e8e8/download/atenei.xlsx",
  "https://dati-ustat.mur.gov.it/dataset/bed0c71e-9f86-4a0f-a266-963b6f7bbbd2/resource/c0e63906-7190-4568-892b-0cf399f56071/download/corsidilaurea_2010-2024.csv",
];

async function downloadFile(url: string) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Download failed (${response.status}): ${url}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  const filename = path.basename(new URL(url).pathname);
  const outputPath = path.join(RAW_DIR, filename);
  await fs.writeFile(outputPath, buffer);
  return outputPath;
}

async function run() {
  await fs.mkdir(RAW_DIR, { recursive: true });
  const outputs = await Promise.all(FILES.map((url) => downloadFile(url)));
  console.log(`Saved ${outputs.length} files in ${RAW_DIR}.`);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
