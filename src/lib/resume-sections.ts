import type { ResumeSection } from "@/lib/types";

export function normalizeResumeSectionKey(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getSectionSearchText(sectionOrTitle: ResumeSection | string, content = "") {
  if (typeof sectionOrTitle === "string") {
    return `${normalizeResumeSectionKey(sectionOrTitle)} ${normalizeResumeSectionKey(content)}`.trim();
  }

  return `${normalizeResumeSectionKey(sectionOrTitle.id)} ${normalizeResumeSectionKey(sectionOrTitle.title)} ${normalizeResumeSectionKey(sectionOrTitle.content)}`.trim();
}

function hasAllTokens(source: string, tokens: string[]) {
  return tokens.every((token) => source.includes(token));
}

function hasAnyToken(source: string, tokens: string[]) {
  return tokens.some((token) => source.includes(token));
}

export function inferResumeSectionId(sectionOrTitle: ResumeSection | string, content = "") {
  const searchText = getSectionSearchText(sectionOrTitle, content);

  if (hasAnyToken(searchText, ["education", "qualification", "academic"])) {
    return "education";
  }

  if (hasAllTokens(searchText, ["technical", "skill"])) {
    return "technical-skill";
  }

  if (hasAllTokens(searchText, ["current", "work", "experience"])) {
    return "current-work-experience";
  }

  if (hasAllTokens(searchText, ["previous", "work", "experience"])) {
    return "previous-work-experience";
  }

  if (hasAllTokens(searchText, ["personal", "detail"])) {
    return "personal-details";
  }

  if (
    hasAnyToken(searchText, ["certification", "certifications", "certificate", "certificates", "course", "courses"]) ||
    hasAnyToken(searchText, ["award", "awards", "accomplishment", "accomplishments"])
  ) {
    return "certification-courses-awards-accomplishments";
  }

  return null;
}

function matchesResumeSection(section: ResumeSection, keys: string[], titles: string[]) {
  const inferredId = inferResumeSectionId(section);
  const normalizedKeys = new Set(
    [section.id, section.title, inferredId ?? ""]
      .filter(Boolean)
      .map((value) => normalizeResumeSectionKey(value)),
  );

  return (
    keys.some((key) => normalizedKeys.has(normalizeResumeSectionKey(key))) ||
    titles.some((title) => section.title.trim().toUpperCase() === title)
  );
}

export function isEducationSection(section: ResumeSection) {
  return matchesResumeSection(section, ["education"], ["EDUCATION"]);
}

export function isCertificationSection(section: ResumeSection) {
  return matchesResumeSection(
    section,
    ["certification-courses-awards", "certification-courses-awards-accomplishments", "certification-awards-accomplishments"],
    ["CERTIFICATION, COURSES, AWARDS & ACCOMPLISHMENTS"],
  );
}

export function isCurrentExperienceSection(section: ResumeSection) {
  return matchesResumeSection(section, ["current-work-experience"], ["CURRENT WORK EXPERIENCE"]);
}

export function isPreviousExperienceSection(section: ResumeSection) {
  return matchesResumeSection(section, ["previous-work-experience"], ["PREVIOUS WORK EXPERIENCE"]);
}

export function isPersonalDetailsSection(section: ResumeSection) {
  return matchesResumeSection(section, ["personal-details"], ["PERSONAL DETAILS"]);
}

export function getResumeSectionRank(section: ResumeSection) {
  switch (inferResumeSectionId(section)) {
    case "education":
      return 0;
    case "technical-skill":
      return 1;
    case "current-work-experience":
      return 2;
    case "previous-work-experience":
      return 3;
    case "certification-courses-awards-accomplishments":
      return 4;
    case "personal-details":
      return 5;
    default:
      return 99;
  }
}
