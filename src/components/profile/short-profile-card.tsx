import Link from "next/link";

import type { Profile } from "@/lib/types";

import { ProfilePhoto } from "./profile-photo";

export function ShortProfileCard({ profile }: { profile: Profile }) {
  return (
    <section className="overflow-hidden rounded-[30px] border border-[rgba(255,255,255,0.08)] bg-[#fafaf7] shadow-[0_28px_90px_rgba(0,0,0,0.32)]">
      <div className="grid lg:grid-cols-[92px_1fr]">
        <div className="hidden bg-black lg:block" />

        <div className="p-4 sm:p-5 lg:p-6">
          <div className="grid gap-4 lg:grid-cols-[230px_1fr]">
            <div className="overflow-hidden rounded-[8px] border border-black/10 bg-white">
              <ProfilePhoto className="min-h-[215px] rounded-none" priority />
            </div>

            <div className="rounded-[8px] bg-[#e7e7e5] p-4 sm:p-5">
              <h1 className="text-[2rem] font-semibold leading-tight tracking-tight text-black">Name: {profile.name}</h1>
              <div className="mt-3 space-y-1 text-[1.05rem] leading-8 text-black/90 sm:text-[1.25rem]">
                <p>Band : {profile.band}</p>
                <p>Total Years of EXP: {profile.totalExperienceYears}</p>
                <p>Years of Exp at Collins : {profile.collinsExperienceYears}</p>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-[8px] bg-white p-4 sm:p-5">
            <h2 className="text-[1.8rem] font-semibold leading-tight text-black">Top Skills:</h2>
            <p className="mt-2 text-[1.05rem] leading-8 text-black/90 sm:text-[1.2rem]">
              {profile.topSkills.join(", ")}
            </p>
          </div>

          <div className="mt-4 rounded-[8px] bg-white p-4 sm:p-5">
            <div className="space-y-3 text-[1rem] leading-8 text-black/90 sm:text-[1.15rem]">
              {profile.skillSections.map((section) => (
                <div key={section.id} className="flex items-start gap-3">
                  <span className="mt-[0.85rem] block h-2.5 w-2.5 shrink-0 rounded-full bg-black" />
                  <p>
                    <span className="font-semibold text-black">{section.title} : </span>
                    {section.items.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <Link
              href="/settings"
              className="inline-flex h-10 items-center rounded-full bg-black px-4 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Edit And Save In Settings
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
