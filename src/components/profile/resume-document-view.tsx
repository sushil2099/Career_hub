import type { Profile } from "@/lib/types";

import {
  getResumeSectionRank,
  isCertificationSection,
  isCurrentExperienceSection,
  isEducationSection,
  isPersonalDetailsSection,
  isPreviousExperienceSection,
} from "@/lib/resume-sections";

export function ResumeDocumentView({ profile, compact = false }: { profile: Profile; compact?: boolean }) {
  const sections = profile.resumeSections
    .filter((section) => !isEducationSection(section))
    .map((section, index) => ({ section, index }))
    .sort((left, right) => {
      const rankDifference = getResumeSectionRank(left.section) - getResumeSectionRank(right.section);
      return rankDifference !== 0 ? rankDifference : left.index - right.index;
    })
    .map(({ section }) => section);

  return (
    <section className="rounded-[30px] border border-[var(--border)] bg-[rgba(10,14,10,0.94)] shadow-[var(--card-shadow)]">
      <div>
        {sections.map((section, index) => (
          <article
            key={section.id}
            className={`${compact ? "px-4 py-5 sm:px-5" : "px-5 py-6 sm:px-6"} ${index !== sections.length - 1 ? "border-b border-[var(--border)]" : ""}`}
          >
            {renderSection(section, compact)}
          </article>
        ))}
      </div>
    </section>
  );
}

function renderSection(
  section: Profile["resumeSections"][number],
  compact: boolean,
) {
  if (isCurrentExperienceSection(section)) {
    return <CurrentExperienceSection title={section.title} content={section.content} compact={compact} />;
  }

  if (isPreviousExperienceSection(section)) {
    return <PreviousExperienceSection title={section.title} content={section.content} compact={compact} />;
  }

  if (isCertificationSection(section)) {
    return <CertificationSection title={section.title} content={section.content} compact={compact} />;
  }

  if (isPersonalDetailsSection(section)) {
    return <PersonalDetailsSection title={section.title} content={section.content} compact={compact} />;
  }

  return <StandardSection title={section.title} content={section.content} compact={compact} />;
}

function SectionHeading({ title, compact }: { title: string; compact: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="block h-3 w-3 rounded-full border border-[rgba(140,255,103,0.45)] bg-[var(--accent)] shadow-[0_0_14px_rgba(140,255,103,0.9)]" />
      <h2 className={`${compact ? "text-lg" : "text-xl"} font-semibold tracking-[0.08em] text-[var(--profile-foreground)] underline decoration-[var(--accent)] decoration-2 underline-offset-6`}>
        {title}
      </h2>
      <span className="h-px flex-1 border-t border-dotted border-[rgba(140,255,103,0.35)]" />
    </div>
  );
}

function StandardSection({ title, content, compact }: { title: string; content: string; compact: boolean }) {
  return (
    <>
      <SectionHeading title={title} compact={compact} />
      <div className="mt-4 border-l border-dotted border-[rgba(140,255,103,0.32)] pl-5">
        <div className="space-y-4">
          {content.split(/\n\n+/).map((paragraph, paragraphIndex) => (
            <div key={`${title}-${paragraphIndex}`} className="flex items-start gap-3">
              <span className="mt-2 block h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]/85 shadow-[0_0_10px_rgba(140,255,103,0.7)]" />
              <p className={`${compact ? "text-sm leading-7" : "text-base leading-8"} whitespace-pre-line text-[var(--profile-soft)]`}>
                {paragraph}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function splitBulletEntries(value: string) {
  return value
    .split(/\n+/)
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function CertificationSection({ title, content, compact }: { title: string; content: string; compact: boolean }) {
  const splitMarker = "Awards & Accomplishments -";
  const [leftPart, rightPart] = content.includes(splitMarker)
    ? content.split(splitMarker)
    : [content, ""];
  const certificationEntries = splitBulletEntries(leftPart);
  const awardEntries = splitBulletEntries(rightPart);

  return (
    <div className="rounded-[24px] border border-[rgba(140,255,103,0.18)] bg-[rgba(9,14,10,0.9)] p-4 sm:p-5 shadow-[0_0_24px_rgba(140,255,103,0.06)]">
      <SectionHeading title={title} compact={compact} />
      <div className="mt-5 grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[18px] border border-[rgba(140,255,103,0.12)] bg-[rgba(5,10,6,0.56)] p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">Certification & Courses</p>
          <div className="mt-3 space-y-4">
            {certificationEntries.map((entry, index) => (
              <div key={`certification-${index}`} className="flex items-start gap-3">
                <span className="mt-2 block h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]/85 shadow-[0_0_10px_rgba(140,255,103,0.7)]" />
                <p className={`${compact ? "text-sm leading-7" : "text-base leading-8"} text-[var(--profile-soft)]`}>{entry}</p>
              </div>
            ))}
          </div>
        </div>
        {rightPart.trim() ? (
          <div className="rounded-[18px] border border-[rgba(140,255,103,0.12)] bg-[rgba(5,10,6,0.56)] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">Awards & Accomplishments</p>
            <div className="mt-3 space-y-4">
              {awardEntries.map((entry, index) => (
                <div key={`award-${index}`} className="flex items-start gap-3">
                  <span className="mt-2 block h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]/85 shadow-[0_0_10px_rgba(140,255,103,0.7)]" />
                  <p className={`${compact ? "text-sm leading-7" : "text-base leading-8"} text-[var(--profile-soft)]`}>{entry}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function PersonalDetailsSection({ title, content, compact }: { title: string; content: string; compact: boolean }) {
  const entries = content
    .split(/\n+/)
    .map((line) => {
      const [label, ...rest] = line.split("-");
      return {
        label: label?.trim() ?? "",
        value: rest.join("-").trim(),
      };
    })
    .filter((entry) => entry.label && entry.value);

  const placeEntry = entries.find((entry) => entry.label.toLowerCase() === "place");
  const signatureEntry = entries.find((entry) => entry.label.toLowerCase() === "signature");
  const standardEntries = entries.filter((entry) => {
    const normalizedLabel = entry.label.toLowerCase();
    return normalizedLabel !== "place" && normalizedLabel !== "signature";
  });

  return (
    <div className="rounded-[24px] border border-[rgba(140,255,103,0.18)] bg-[rgba(9,14,10,0.9)] p-4 sm:p-5 shadow-[0_0_24px_rgba(140,255,103,0.06)]">
      <SectionHeading title={title} compact={compact} />
      <div className="mt-4 rounded-[20px] border border-[rgba(140,255,103,0.1)] bg-[rgba(6,10,7,0.55)] px-4 py-4 sm:px-5">
        <div className="space-y-4">
          {standardEntries.map((entry, index) => (
            <div key={`personal-${index}`} className="border-b border-[rgba(140,255,103,0.08)] pb-4 last:border-b-0 last:pb-0">
              <div className="grid gap-1 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-start sm:gap-x-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">{entry.label}:</p>
                {entry.label.toLowerCase() === "interest" ? (
                  <p className={`${compact ? "text-sm leading-7" : "text-base leading-8"} min-w-0 text-[var(--profile-soft)]`}>
                    {formatInterestValue(entry.value)}
                  </p>
                ) : (
                  <p className={`${compact ? "text-sm leading-7" : "text-base leading-8"} min-w-0 text-[var(--profile-soft)]`}>{entry.value}</p>
                )}
              </div>
            </div>
          ))}

          {placeEntry || signatureEntry ? (
            <div className="flex flex-col gap-4 border-t border-[rgba(140,255,103,0.08)] pt-4 sm:flex-row sm:items-end sm:justify-between">
              {placeEntry ? (
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">{placeEntry.label}</p>
                  <p className={`${compact ? "text-sm leading-7" : "text-base leading-8"} mt-2 text-[var(--profile-soft)]`}>{placeEntry.value}</p>
                </div>
              ) : <div />}

              {signatureEntry ? (
                <div className="sm:text-right">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">{signatureEntry.label}</p>
                  <p className={`${compact ? "text-sm leading-7" : "text-base leading-8"} mt-2 text-[var(--profile-soft)]`}>{signatureEntry.value}</p>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function formatInterestValue(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => `• ${item}`)
    .join("  ");
}

function CurrentExperienceSection({ title, content, compact }: { title: string; content: string; compact: boolean }) {
  const paragraphs = content.split(/\n\n+/);
  const [header, ...details] = paragraphs;

  return (
    <>
      <SectionHeading title={title} compact={compact} />
      <div className="mt-4 border-l border-dotted border-[rgba(140,255,103,0.32)] pl-5">
        <ExperienceEntry heading={header} details={details} compact={compact} />
      </div>
    </>
  );
}

function PreviousExperienceSection({ title, content, compact }: { title: string; content: string; compact: boolean }) {
  const entries = content.split(/\n\n+/);

  return (
    <>
      <SectionHeading title={title} compact={compact} />
      <div className="mt-4 border-l border-dotted border-[rgba(140,255,103,0.32)] pl-5">
        <div className="space-y-6">
          {entries.map((entry, index) => {
            const lines = entry.split(/\n+/);
            const [heading, ...details] = lines;
            return <ExperienceEntry key={`${title}-${index}`} heading={heading} details={details} compact={compact} />;
          })}
        </div>
      </div>
    </>
  );
}

function ExperienceEntry({ heading, details, compact }: { heading: string; details: string[]; compact: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-2 block h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_10px_rgba(140,255,103,0.75)]" />
      <div className="space-y-3">
        <h3 className={`${compact ? "text-sm" : "text-base"} font-semibold leading-7 text-[var(--profile-foreground)] underline decoration-[var(--accent)] decoration-1 underline-offset-4`}>
          {heading}
        </h3>
        <div className="space-y-3">
          {details.map((detail, index) => (
            <p key={`${heading}-${index}`} className={`${compact ? "text-sm leading-7" : "text-base leading-8"} whitespace-pre-line text-[var(--profile-soft)]`}>
              {detail}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
