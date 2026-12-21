import { randomUUID } from "node:crypto";

import { z } from "zod";

import { readJsonFile, writeJsonFile } from "@/lib/storage";
import type { WorkspaceRecord, WorkspaceRecordType } from "@/lib/types";
import { getQuickAddOption } from "@/lib/workspace";

const recordSchema = z.object({
  id: z.string().min(1),
  type: z.enum(["goal", "goal-task", "achievement", "certificate", "learning-record", "project", "recognition", "document"]),
  moduleSlug: z.string().min(1),
  title: z.string().min(2),
  description: z.string().min(5),
  status: z.string().min(1),
  tags: z.array(z.string().min(1)),
  createdAt: z.string().min(1),
});

const createRecordSchema = z.object({
  type: z.enum(["goal", "goal-task", "achievement", "certificate", "learning-record", "project", "recognition", "document"]),
  title: z.string().min(2),
  description: z.string().min(5),
  status: z.string().min(1),
  tags: z.array(z.string().min(1)).default([]),
});

export async function getRecords() {
  const records = await readJsonFile<WorkspaceRecord[]>("records.json", []);
  return records.map((record) => recordSchema.parse(record)).sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

export async function getRecordsByModule(moduleSlug: string) {
  const records = await getRecords();
  return records.filter((record) => record.moduleSlug === moduleSlug);
}

export async function createRecord(input: {
  type: WorkspaceRecordType;
  title: string;
  description: string;
  status: string;
  tags: string[];
}) {
  const parsed = createRecordSchema.parse(input);
  const option = getQuickAddOption(parsed.type);

  if (!option) {
    throw new Error("Unsupported record type");
  }

  const nextRecord: WorkspaceRecord = {
    id: randomUUID(),
    type: parsed.type,
    moduleSlug: option.moduleSlug,
    title: parsed.title,
    description: parsed.description,
    status: parsed.status,
    tags: parsed.tags,
    createdAt: new Date().toISOString(),
  };

  const records = await getRecords();
  const updatedRecords = [nextRecord, ...records];
  await writeJsonFile("records.json", updatedRecords);
  return nextRecord;
}
