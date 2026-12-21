"use server";

import { revalidatePath } from "next/cache";

import { addGoalTask, createGoal } from "@/lib/goals";
import type { GoalTaskProgress } from "@/lib/types";

export async function createGoalAction(formData: FormData) {
  await createGoal({
    title: String(formData.get("title") ?? ""),
    company: String(formData.get("company") ?? ""),
    description: String(formData.get("description") ?? ""),
  });

  revalidatePath("/yearly-goals");
}

export async function addGoalTaskAction(formData: FormData) {
  await addGoalTask({
    goalId: String(formData.get("goalId") ?? ""),
    title: String(formData.get("title") ?? ""),
    progress: Number(formData.get("progress") ?? 25) as GoalTaskProgress,
  });

  revalidatePath("/yearly-goals");
}
