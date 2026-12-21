import { Award, BookOpen, FileBadge2, FileText, FolderKanban, Goal, Trophy, type LucideIcon } from "lucide-react";

import type { WorkspaceRecordType } from "@/lib/types";

export const quickAddOptions = [
  { type: "goal", label: "Goal", moduleSlug: "yearly-goals", moduleLabel: "Yearly Goals", moduleHref: "/yearly-goals", icon: Goal },
  { type: "goal-task", label: "Goal Task", moduleSlug: "yearly-goals", moduleLabel: "Yearly Goals", moduleHref: "/yearly-goals", icon: Goal },
  { type: "achievement", label: "Achievement", moduleSlug: "achievements", moduleLabel: "Achievements", moduleHref: "/achievements", icon: Trophy },
  { type: "certificate", label: "Certificate", moduleSlug: "certificates", moduleLabel: "Certificates", moduleHref: "/certificates", icon: FileBadge2 },
  { type: "learning-record", label: "Learning Record", moduleSlug: "my-learning", moduleLabel: "My Learning", moduleHref: "/my-learning", icon: BookOpen },
  { type: "project", label: "Project", moduleSlug: "projects", moduleLabel: "Projects", moduleHref: "/projects", icon: FolderKanban },
  { type: "recognition", label: "Recognition", moduleSlug: "special-mentions", moduleLabel: "Special Mentions", moduleHref: "/special-mentions", icon: Award },
  { type: "document", label: "Document", moduleSlug: "documents", moduleLabel: "Documents", moduleHref: "/documents", icon: FileText },
] as const satisfies ReadonlyArray<{
  type: WorkspaceRecordType;
  label: string;
  moduleSlug: string;
  moduleLabel: string;
  moduleHref: string;
  icon: LucideIcon;
}>;

export function getQuickAddOption(type: string) {
  return quickAddOptions.find((option) => option.type === type);
}

export function getModuleOptions(slug: string) {
  return quickAddOptions.filter((option) => option.moduleSlug === slug);
}
