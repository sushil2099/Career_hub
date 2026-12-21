"use server";

import { revalidatePath } from "next/cache";

import { getProfile, saveProfile } from "@/lib/profile";
import { inferResumeSectionId, normalizeResumeSectionKey } from "@/lib/resume-sections";
import { parseLineList, getSettings, saveSettings } from "@/lib/settings";
import type { ActionState, Profile, ProfileContactItem, ResumeSection, SettingsData, SkillSection } from "@/lib/types";

function parseCommaList(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseSkillSectionLines(value: string): SkillSection[] {
  return value
    .split(/\r?\n/)
    .map((line, index) => {
      const [title, ...rest] = line.split(":");
      return {
        id: `section-${index + 1}`,
        title: title?.trim() ?? "",
        items: rest.join(":").split(",").map((item) => item.trim()).filter(Boolean),
      };
    })
    .filter((section) => section.title && section.items.length > 0);
}

function parseContactLines(value: string): ProfileContactItem[] {
  return value
    .split(/\r?\n/)
    .map((line, index) => {
      const [label, ...rest] = line.split(":");
      return {
        id: `contact-${index + 1}`,
        label: label?.trim() ?? "",
        value: rest.join(":").trim(),
      };
    })
    .filter((item) => item.label && item.value);
}

function parseResumeSections(value: string): ResumeSection[] {
  const normalizedValue = value.replace(/\r\n/g, "\n");

  const parsedSections = normalizedValue
    .split(/\n---\n/g)
    .map((block, index) => {
      const [title, ...rest] = block.split(/\r?\n/);
      const normalizedTitle = title?.trim() ?? "";
      const content = rest.join("\n").trim();
      const normalizedId = inferResumeSectionId(normalizedTitle, content) ?? normalizeResumeSectionKey(normalizedTitle);

      return {
        id: normalizedId || `resume-section-${index + 1}`,
        title: normalizedTitle,
        content,
      };
    })
    .filter((section) => section.title && section.content);

  if (parsedSections.length > 1) {
    return parsedSections;
  }

  const lines = normalizedValue.split("\n");
  let cursor = 0;
  const headingMatches = lines
    .map((line) => {
      const start = cursor;
      cursor += line.length + 1;
      return { line, start };
    })
    .filter(({ line }) => isLikelyResumeSectionHeading(line));

  if (headingMatches.length <= 1) {
    return parsedSections;
  }

  return headingMatches
    .map((match, index) => {
      const start = match.start;
      const end = index + 1 < headingMatches.length ? headingMatches[index + 1].start : normalizedValue.length;
      const block = normalizedValue.slice(start, end).trim();
      const [title, ...rest] = block.split("\n");
      const normalizedTitle = title.trim();
      const content = rest.join("\n").trim();
      return {
        id: inferResumeSectionId(normalizedTitle, content) ?? normalizeResumeSectionKey(normalizedTitle),
        title: normalizedTitle,
        content,
      };
    })
    .filter((section) => section.title && section.content);
}

function isLikelyResumeSectionHeading(line: string) {
  const trimmedLine = line.trim();

  if (!trimmedLine) {
    return false;
  }

  if (trimmedLine !== trimmedLine.toUpperCase()) {
    return false;
  }

  return Boolean(inferResumeSectionId(trimmedLine));
}

export async function unlockSettingsAction(_state: ActionState, formData: FormData): Promise<ActionState> {
  const settings = await getSettings();
  const password = String(formData.get("password") ?? "");

  if (password === settings.password) {
    return { status: "success", message: "Settings unlocked." };
  }

  return { status: "error", message: "Incorrect password." };
}

export async function saveProfileSettingsAction(_state: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const currentProfile = await getProfile();
    const nextProfile: Profile = {
      name: String(formData.get("name") ?? "").trim(),
      band: String(formData.get("band") ?? "").trim(),
      totalExperienceYears: Number(formData.get("totalExperienceYears") ?? 0),
      collinsExperienceYears: Number(formData.get("collinsExperienceYears") ?? 0),
      role: String(formData.get("role") ?? "").trim(),
      summary: String(formData.get("summary") ?? "").trim(),
      contactItems: parseContactLines(String(formData.get("contactItems") ?? "")),
      topSkills: parseCommaList(formData.get("topSkills")),
      skillSections: parseSkillSectionLines(String(formData.get("skillSections") ?? "")),
      growthAreas: currentProfile.growthAreas,
      resumeSections: parseResumeSections(String(formData.get("resumeSections") ?? "")),
    };

    await saveProfile(nextProfile);
    revalidatePath("/dashboard");
    revalidatePath("/profile");
    revalidatePath("/settings");

    return { status: "success", message: "Profile short data updated." };
  } catch {
    return { status: "error", message: "Unable to save profile data." };
  }
}

export async function saveAppSettingsAction(_state: ActionState, formData: FormData): Promise<ActionState> {
  try {
    const currentSettings = await getSettings();
    const nextSettings: SettingsData = {
      password: String(formData.get("newPassword") ?? currentSettings.password).trim() || currentSettings.password,
      githubLink: String(formData.get("githubLink") ?? "").trim(),
      companies: parseLineList(String(formData.get("companies") ?? "")),
    };

    await saveSettings(nextSettings);
    revalidatePath("/dashboard");
    revalidatePath("/yearly-goals");
    revalidatePath("/achievements");
    revalidatePath("/my-learning");
    revalidatePath("/settings");

    return { status: "success", message: "App settings updated." };
  } catch {
    return { status: "error", message: "Unable to save app settings." };
  }
}
