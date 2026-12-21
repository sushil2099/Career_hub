import { randomUUID } from "node:crypto";

import { z } from "zod";

import { readJsonFile, writeJsonFile } from "@/lib/storage";
import type { GoalTaskProgress, LearningItem } from "@/lib/types";

const progressSchema = z.union([z.literal(25), z.literal(50), z.literal(75), z.literal(100)]);

const learningSchema = z.object({
  id: z.string().min(1),
  company: z.string().min(1),
  title: z.string().min(2),
  progress: progressSchema,
  createdAt: z.string().min(1),
});

export async function getLearningItems() {
  const items = await readJsonFile<LearningItem[]>("learning.json", []);
  return items.map((item) => learningSchema.parse(item));
}

export async function createLearningItem(input: { company: string; title: string; progress: GoalTaskProgress }) {
  const items = await getLearningItems();
  const item: LearningItem = {
    id: randomUUID(),
    company: input.company.trim(),
    title: input.title.trim(),
    progress: progressSchema.parse(input.progress),
    createdAt: new Date().toISOString(),
  };

  await writeJsonFile("learning.json", [item, ...items]);
  return item;
}
