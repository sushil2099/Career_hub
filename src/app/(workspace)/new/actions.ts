"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createRecord } from "@/lib/records";
import { getQuickAddOption } from "@/lib/workspace";

function parseTags(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function createWorkspaceRecordAction(formData: FormData) {
  const type = String(formData.get("type") ?? "");
  const option = getQuickAddOption(type);

  if (!option) {
    throw new Error("Unsupported record type");
  }

  await createRecord({
    type: option.type,
    title: String(formData.get("title") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    status: String(formData.get("status") ?? "Planned").trim(),
    tags: parseTags(formData.get("tags")),
  });

  revalidatePath("/dashboard");
  revalidatePath(option.moduleHref);
  revalidatePath("/search");
  redirect(option.moduleHref);
}
