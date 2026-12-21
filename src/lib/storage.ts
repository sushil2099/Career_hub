import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const dataDirectory = path.join(process.cwd(), "data");

async function ensureDataDirectory() {
  await mkdir(dataDirectory, { recursive: true });
}

export async function readJsonFile<T>(fileName: string, fallback: T): Promise<T> {
  await ensureDataDirectory();

  const filePath = path.join(dataDirectory, fileName);

  try {
    const fileContents = await readFile(filePath, "utf8");
    return JSON.parse(fileContents) as T;
  } catch {
    await writeJsonFile(fileName, fallback);
    return fallback;
  }
}

export async function writeJsonFile<T>(fileName: string, data: T) {
  await ensureDataDirectory();
  const filePath = path.join(dataDirectory, fileName);
  await writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}
