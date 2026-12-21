import type { Profile } from "@/lib/types";

import { ProfilePhoto } from "@/components/profile/profile-photo";

export function ResumeProfileCard({ profile }: { profile: Profile }) {
  return (
    <section className="overflow-hidden rounded-[34px] border border-[var(--border)] bg-[var(--panel)] shadow-[var(--card-shadow)]">
      <div className="grid min-h-full lg:grid-cols-[112px_1fr]">
        <div className="hidden bg-[linear-gradient(180deg,#020402_0%,#0b120b_45%,#0d190f_100%)] lg:block" />

        <div className="space-y-6 p-4 sm:p-6 lg:p-8">
          <div className="grid gap-5 lg:grid-cols-[230px_1fr]">
            <div className="rounded-[26px] border border-[rgba(133,255,116,0.22)] bg-[linear-gradient(180deg,rgba(20,30,20,0.96),rgba(5,8,5,0.98))] p-4 shadow-[0_0_42px_rgba(114,255,129,0.12)]">
              <ProfilePhoto className="min-h-[250px] rounded-[20px]" priority />
            </div>

            <div className="rounded-[26px] border border-[rgba(133,255,116,0.1)] bg-[var(--profile-muted)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] sm:p-6">
              <h1 className="text-3xl font-semibold tracking-tight text-[var(--profile-foreground)] sm:text-4xl">Name: {profile.name}</h1>
              <div className="mt-4 space-y-2 text-xl text-[var(--profile-soft)] sm:text-2xl">
                <p>Band : {profile.band}</p>
                <p>Total Years of EXP: {profile.totalExperienceYears}</p>
                <p>Years of Exp at Collins : {profile.collinsExperienceYears}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[26px] border border-[rgba(133,255,116,0.08)] bg-[var(--profile-paper)] p-5 sm:p-6">
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--profile-foreground)]">Top Skills:</h2>
            <p className="mt-3 text-xl leading-9 text-[var(--profile-soft)] sm:text-[2rem] sm:leading-[2.7rem]">{profile.topSkills.join(", ")}</p>
          </div>

          <div className="rounded-[26px] border border-[rgba(133,255,116,0.08)] bg-[var(--profile-paper)] p-5 sm:p-6">
            <div className="space-y-4 text-lg leading-8 text-[var(--profile-soft)] sm:text-[1.85rem] sm:leading-[2.7rem]">
              {profile.skillSections.map((section) => (
                <div key={section.title} className="flex items-start gap-3">
                  <span className="mt-[0.75rem] block h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_12px_rgba(140,255,103,0.85)]" />
                  <p>
                    <span className="font-semibold text-[var(--profile-foreground)]">{section.title} : </span>
                    {section.items.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
