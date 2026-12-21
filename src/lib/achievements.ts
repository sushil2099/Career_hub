import { randomUUID } from "node:crypto";

import { z } from "zod";

import { readJsonFile, writeJsonFile } from "@/lib/storage";
import type { AchievementItem } from "@/lib/types";

const achievementSchema = z.object({
  id: z.string().min(1),
  company: z.string().min(1),
  note: z.string().min(2),
  certificate: z.string(),
  createdAt: z.string().min(1),
});

export async function getAchievements() {
  const achievements = await readJsonFile<AchievementItem[]>("achievements.json", []);
  return achievements.map((achievement) => achievementSchema.parse(achievement));
}

export async function createAchievement(input: { company: string; note: string; certificate: string }) {
  const achievements = await getAchievements();
  const achievement: AchievementItem = {
    id: randomUUID(),
    company: input.company.trim(),
    note: input.note.trim(),
    certificate: input.certificate.trim(),
    createdAt: new Date().toISOString(),
  };

  await writeJsonFile("achievements.json", [achievement, ...achievements]);
  return achievement;
}
