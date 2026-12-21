import { z } from "zod";

import { readJsonFile, writeJsonFile } from "@/lib/storage";
import type { SettingsData } from "@/lib/types";

const settingsSchema = z.object({
  password: z.string().min(4),
  githubLink: z.string(),
  companies: z.array(z.string().min(1)),
});

const defaultSettings: SettingsData = {
  password: "careerhub123",
  githubLink: "",
  companies: ["Collins Aerospace"],
};

export async function getSettings() {
  const settings = await readJsonFile<SettingsData>("settings.json", defaultSettings);
  return settingsSchema.parse(settings);
}

export async function saveSettings(input: SettingsData) {
  const settings = settingsSchema.parse(input);
  await writeJsonFile("settings.json", settings);
  return settings;
}

export function parseLineList(value: string) {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}
