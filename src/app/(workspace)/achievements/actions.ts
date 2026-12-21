"use server";

import { revalidatePath } from "next/cache";

import { createAchievement } from "@/lib/achievements";
import { getSettings, saveSettings } from "@/lib/settings";

export async function createAchievementAction(formData: FormData) {
  const settings = await getSettings();
  const selectedCompany = String(formData.get("company") ?? "").trim();
  const newCompany = String(formData.get("newCompany") ?? "").trim();
  const company = newCompany || selectedCompany;

  await createAchievement({
    company,
    note: String(formData.get("note") ?? ""),
    certificate: String(formData.get("certificate") ?? ""),
  });

  if (newCompany && !settings.companies.includes(newCompany)) {
    await saveSettings({ ...settings, companies: [...settings.companies, newCompany] });
  }

  revalidatePath("/achievements");
  revalidatePath("/settings");
}
