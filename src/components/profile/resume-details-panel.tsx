import type { Profile } from "@/lib/types";

export function ResumeDetailsPanel({ profile, compact = false }: { profile: Profile; compact?: boolean }) {
  return (
    <section className="rounded-[30px] border border-[var(--border)] bg-[var(--profile-paper)] shadow-[var(--card-shadow)]">
      <div className={`${compact ? "p-4 sm:p-5" : "p-5 sm:p-6"}`}>
        <h2 className={`${compact ? "text-2xl" : "text-3xl"} font-semibold tracking-tight text-[var(--profile-foreground)]`}>
          Top Skills:
        </h2>
        <p className={`mt-3 ${compact ? "text-lg leading-8 sm:text-[1.5rem] sm:leading-[2.3rem]" : "text-xl leading-9 sm:text-[2rem] sm:leading-[2.7rem]"} text-[var(--profile-soft)]`}>
          {profile.topSkills.join(", ")}
        </p>
      </div>

      <div className={`border-t border-[var(--border)] ${compact ? "p-4 sm:p-5" : "p-5 sm:p-6"}`}>
        <div className={`space-y-4 ${compact ? "text-base leading-7 sm:text-[1.3rem] sm:leading-[2rem]" : "text-lg leading-8 sm:text-[1.85rem] sm:leading-[2.7rem]"} text-[var(--profile-soft)]`}>
          {profile.skillSections.map((section) => (
            <div key={section.title} className="flex items-start gap-3">
              <span className="mt-[0.7rem] block h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_12px_rgba(140,255,103,0.85)]" />
              <p>
                <span className="font-semibold text-[var(--profile-foreground)]">{section.title} : </span>
                {section.items.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
