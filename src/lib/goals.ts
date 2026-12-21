import { randomUUID } from "node:crypto";

import { z } from "zod";

import { readJsonFile, writeJsonFile } from "@/lib/storage";
import type { GoalItem, GoalTask, GoalTaskProgress } from "@/lib/types";

const progressSchema = z.union([z.literal(25), z.literal(50), z.literal(75), z.literal(100)]);

const taskSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  progress: progressSchema,
});

const goalSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(2),
  company: z.string().min(1),
  description: z.string().min(2),
  tasks: z.array(taskSchema),
  createdAt: z.string().min(1),
});

export async function getGoals() {
  const goals = await readJsonFile<GoalItem[]>("goals.json", []);
  return goals.map((goal) => goalSchema.parse(goal));
}

export async function createGoal(input: { title: string; company: string; description: string }) {
  const goals = await getGoals();
  const goal: GoalItem = {
    id: randomUUID(),
    title: input.title.trim(),
    company: input.company.trim(),
    description: input.description.trim(),
    tasks: [],
    createdAt: new Date().toISOString(),
  };

  await writeJsonFile("goals.json", [goal, ...goals]);
  return goal;
}

export async function addGoalTask(input: { goalId: string; title: string; progress: GoalTaskProgress }) {
  const goals = await getGoals();
  const task: GoalTask = {
    id: randomUUID(),
    title: input.title.trim(),
    progress: progressSchema.parse(input.progress),
  };

  const updatedGoals = goals.map((goal) =>
    goal.id === input.goalId ? { ...goal, tasks: [...goal.tasks, task] } : goal,
  );

  await writeJsonFile("goals.json", updatedGoals);
  return task;
}
