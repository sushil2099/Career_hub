import type { Profile } from "@/lib/types";

import { ProfilePhoto } from "@/components/profile/profile-photo";
import { isEducationSection } from "@/lib/resume-sections";

export function ProfileHighlight({ profile, compact = false }: { profile: Profile; compact?: boolean }) {
  const educationSection = profile.resumeSections.find(isEducationSection);
  const primaryContactItems = profile.contactItems.filter((item) => {
    const normalizedLabel = item.label.trim().toLowerCase();
    return normalizedLabel === "phone" || normalizedLabel === "email" || normalizedLabel === "language";
  });

  return (
    <section className="overflow-hidden rounded-[30px] border border-[var(--border)] bg-[var(--panel)] shadow-[var(--card-shadow)]">
      <div className={`grid gap-0 ${compact ? "lg:grid-cols-[54px_1fr]" : "lg:grid-cols-[96px_1fr]"}`}>
        <div className="hidden bg-[linear-gradient(180deg,#020402_0%,#0b120b_45%,#0c180e_100%)] lg:block" />
        <div className={`grid gap-5 ${compact ? "p-4 md:grid-cols-[190px_1fr] md:p-5" : "p-6 md:grid-cols-[230px_1fr] md:p-8"}`}>
          <div className="space-y-4">
            <div className={`overflow-hidden rounded-[24px] border border-[rgba(133,255,116,0.22)] bg-[linear-gradient(180deg,rgba(20,30,20,0.96),rgba(5,8,5,0.98))] ${compact ? "p-1.5" : "p-2"} shadow-[0_0_42px_rgba(114,255,129,0.12)]`}>
              <ProfilePhoto className={`rounded-[18px] ${compact ? "min-h-[165px]" : "h-full min-h-[200px]"}`} priority />
            </div>

            {primaryContactItems.length > 0 ? (
              <div className="rounded-[20px] border border-[rgba(140,255,103,0.12)] bg-[rgba(5,10,6,0.54)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
                <div className="space-y-3">
                  {primaryContactItems.map((item) => (
                    <div key={item.id} className="flex items-start gap-3">
                      <span className="mt-2 block h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]/85 shadow-[0_0_10px_rgba(140,255,103,0.7)]" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">{item.label}</p>
                        <p className={`${compact ? "text-sm leading-6" : "text-[15px] leading-6"} mt-1 break-words text-[var(--foreground)]`}>{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-5">
            <div className={`rounded-[24px] border border-[rgba(133,255,116,0.1)] bg-[var(--profile-muted)] ${compact ? "p-4" : "p-5"} shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]`}>
              <div className="space-y-5">
                <div className="grid gap-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(280px,0.85fr)] xl:items-start">
                  <div>
                    <h2 className={`${compact ? "text-[1.35rem] leading-8" : "text-[1.7rem] leading-10"} font-semibold tracking-tight text-[var(--profile-foreground)]`}>{profile.name}</h2>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">{profile.role}</p>
                    <div className={`mt-4 grid gap-3 sm:grid-cols-3 ${compact ? "text-sm" : "text-base"}`}>
                      <div className="rounded-2xl border border-[rgba(140,255,103,0.08)] bg-[rgba(7,12,8,0.56)] px-4 py-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Band</p>
                        <p className="mt-2 text-[var(--profile-soft)]">{profile.band}</p>
                      </div>
                      <div className="rounded-2xl border border-[rgba(140,255,103,0.08)] bg-[rgba(7,12,8,0.56)] px-4 py-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Total Years Of Exp</p>
                        <p className="mt-2 text-[var(--profile-soft)]">{profile.totalExperienceYears}</p>
                      </div>
                      <div className="rounded-2xl border border-[rgba(140,255,103,0.08)] bg-[rgba(7,12,8,0.56)] px-4 py-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Years At Collins</p>
                        <p className="mt-2 text-[var(--profile-soft)]">{profile.collinsExperienceYears}</p>
                      </div>
                    </div>

                    <div className="mt-4 rounded-[20px] border border-[rgba(140,255,103,0.1)] bg-[rgba(5,10,6,0.54)] p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">Professional Summary</p>
                      <p className={`mt-3 ${compact ? "text-sm leading-6" : "text-base leading-7"} text-[var(--foreground)]`}>{profile.summary}</p>
                    </div>
                  </div>

                  {educationSection ? <EducationPanel content={educationSection.content} compact={compact} title={educationSection.title} /> : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationPanel({ title, content, compact }: { title: string; content: string; compact: boolean }) {
  return (
    <div className="rounded-[20px] border border-[rgba(140,255,103,0.12)] bg-[rgba(5,10,6,0.54)] p-4">
      <div className="flex items-center gap-3">
        <span className="block h-2.5 w-2.5 rounded-full border border-[rgba(140,255,103,0.45)] bg-[var(--accent)] shadow-[0_0_12px_rgba(140,255,103,0.85)]" />
        <h3 className="text-sm font-semibold tracking-[0.18em] text-[var(--profile-foreground)] underline decoration-[var(--accent)] decoration-2 underline-offset-4">
          {title}
        </h3>
        <span className="h-px flex-1 border-t border-dotted border-[rgba(140,255,103,0.35)]" />
      </div>
      <div className="mt-4 border-l border-dotted border-[rgba(140,255,103,0.32)] pl-5">
        <div className="space-y-4">
          {content.split(/\n\n+/).map((paragraph, paragraphIndex) => (
            <div key={`education-${paragraphIndex}`} className="flex items-start gap-3">
              <span className="mt-2 block h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]/85 shadow-[0_0_10px_rgba(140,255,103,0.7)]" />
              <p className={`${compact ? "text-sm leading-6" : "text-base leading-7"} whitespace-pre-line text-[var(--profile-soft)]`}>
                {paragraph}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
