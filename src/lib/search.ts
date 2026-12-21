import { navigationItems } from "@/lib/navigation";
import { getProfile } from "@/lib/profile";
import { getRecords } from "@/lib/records";
import type { SearchResult } from "@/lib/types";
import { getQuickAddOption } from "@/lib/workspace";

export async function searchWorkspace(query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [] as SearchResult[];
  }

  const [profile, records] = await Promise.all([getProfile(), getRecords()]);

  const moduleResults: SearchResult[] = navigationItems.map((item) => ({
    id: item.href,
    title: item.label,
    description: `Open the ${item.label} module`,
    href: item.href,
    kind: "module",
  }));

  const profileResults: SearchResult[] = [
    {
      id: "profile-summary",
      title: `${profile.name} profile summary`,
      description: `${profile.role} | Band ${profile.band}`,
      href: "/profile",
      kind: "profile",
    },
    ...profile.skillSections.map((section) => ({
      id: `profile-${section.id}`,
      title: section.title,
      description: section.items.join(", "),
      href: "/profile",
      kind: "profile" as const,
    })),
  ];

  const recordResults: SearchResult[] = records.map((record) => ({
    id: record.id,
    title: record.title,
    description: `${getQuickAddOption(record.type)?.label ?? record.type} | ${record.description}`,
    href: `/${record.moduleSlug}`,
    kind: "record",
  }));

  return [...moduleResults, ...profileResults, ...recordResults]
    .map((result) => ({
      result,
      haystack: `${result.title} ${result.description}`.toLowerCase(),
    }))
    .filter(({ haystack }) => haystack.includes(normalizedQuery))
    .sort((left, right) => {
      const leftStarts = left.haystack.startsWith(normalizedQuery) ? 1 : 0;
      const rightStarts = right.haystack.startsWith(normalizedQuery) ? 1 : 0;
      return rightStarts - leftStarts;
    })
    .slice(0, 12)
    .map(({ result }) => result);
}
