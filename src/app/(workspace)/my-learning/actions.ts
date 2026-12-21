"use server";

import { revalidatePath } from "next/cache";

import { createLearningItem } from "@/lib/learning";
import type { GoalTaskProgress } from "@/lib/types";

export async function createLearningAction(formData: FormData) {
  await createLearningItem({
    company: String(formData.get("company") ?? ""),
    title: String(formData.get("title") ?? ""),
    progress: Number(formData.get("progress") ?? 25) as GoalTaskProgress,
  });

  revalidatePath("/my-learning");
}
