"use client";

import { useActionState, useMemo, useState } from "react";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

import type { ActionState, Profile, SettingsData } from "@/lib/types";

const initialState: ActionState = { status: "idle", message: "" };

type SettingsAccessProps = {
  profile: Profile;
  settings: SettingsData;
  unlockAction: (state: ActionState, formData: FormData) => Promise<ActionState>;
  saveProfileAction: (state: ActionState, formData: FormData) => Promise<ActionState>;
  saveAppAction: (state: ActionState, formData: FormData) => Promise<ActionState>;
};

export function SettingsAccess({ profile, settings, unlockAction, saveProfileAction, saveAppAction }: SettingsAccessProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [unlockState, unlockFormAction, unlockPending] = useActionState(async (state: ActionState, formData: FormData) => {
    const result = await unlockAction(state, formData);
    if (result.status === "success") {
      setUnlocked(true);
    }
    return result;
  }, initialState);

  const [profileState, profileFormAction, profilePending] = useActionState(saveProfileAction, initialState);
  const [appState, appFormAction, appPending] = useActionState(saveAppAction, initialState);

  const skillSectionsValue = useMemo(
    () => profile.skillSections.map((section) => `${section.title}: ${section.items.join(", ")}`).join("\n"),
    [profile.skillSections],
  );
  const contactItemsValue = useMemo(
    () => profile.contactItems.map((item) => `${item.label}: ${item.value}`).join("\n"),
    [profile.contactItems],
  );
  const resumeSectionsValue = useMemo(
    () => profile.resumeSections.map((section) => `${section.title}\n${section.content}`).join("\n---\n"),
    [profile.resumeSections],
  );

  if (!unlocked) {
    return (
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Protected Settings</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">Unlock settings</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted-foreground)]">
          Enter the default password `careerhub123` to update profile-short details, GitHub link, company list, and password.
        </p>

        <form action={unlockFormAction} className="mt-6 flex max-w-md flex-col gap-4">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-[var(--foreground)]">Password</span>
            <input name="password" type="password" required className="h-12 rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 text-[var(--foreground)] outline-none" />
          </label>
          {unlockState.message ? <MessageBox state={unlockState} /> : null}
          <button type="submit" disabled={unlockPending} className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-foreground)]">
            {unlockPending ? "Checking..." : "Unlock Settings"}
          </button>
        </form>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Profile-Short Settings</p>
        <form action={profileFormAction} className="mt-5 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Name" name="name" defaultValue={profile.name} />
            <Field label="Band" name="band" defaultValue={profile.band} />
            <Field label="Total Experience" name="totalExperienceYears" type="number" defaultValue={String(profile.totalExperienceYears)} />
            <Field label="Collins Experience" name="collinsExperienceYears" type="number" defaultValue={String(profile.collinsExperienceYears)} />
          </div>
          <Field label="Role" name="role" defaultValue={profile.role} />
          <TextAreaField
            label="Professional Summary"
            name="summary"
            defaultValue={profile.summary}
            rows={4}
            helperText="This text appears in the dashboard top card. Keep it as normal paragraph text."
          />
          <TextAreaField
            label="Contact Items"
            name="contactItems"
            defaultValue={contactItemsValue}
            rows={6}
            helperText="Use one line per item in the format Label: Value. On the dashboard top card, only Phone, Email, and Language are shown."
          />
          <TextAreaField label="Top Skills" name="topSkills" defaultValue={profile.topSkills.join(", ")} rows={4} />
          <TextAreaField
            label="Resume Detail Sections"
            name="skillSections"
            defaultValue={skillSectionsValue}
            rows={8}
            helperText="Use one line per section in the format Title: item 1, item 2, item 3."
          />
          <TextAreaField
            label="DOCX Resume Sections"
            name="resumeSections"
            defaultValue={resumeSectionsValue}
            rows={24}
            helperText="Keep each resume section separated with --- on its own line. Keep section headings such as EDUCATION, TECHNICAL SKILL, CURRENT WORK EXPERIENCE, PREVIOUS WORK EXPERIENCE, CERTIFICATION, AWARDS & ACCOMPLISHMENTS, and PERSONAL DETAILS. Inside certification and awards, every new line becomes a green-dot bullet on the dashboard/resume view."
          />
          {profileState.message ? <MessageBox state={profileState} /> : null}
          <button type="submit" disabled={profilePending} className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-foreground)]">
            {profilePending ? "Saving..." : "Save Profile-Short"}
          </button>
        </form>
      </section>

      <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">App Settings</p>
        <form action={appFormAction} className="mt-5 space-y-4">
          <Field label="GitHub Link" name="githubLink" defaultValue={settings.githubLink} placeholder="https://github.com/your-profile" />
          <TextAreaField label="Company List" name="companies" defaultValue={settings.companies.join("\n")} rows={5} />
          <Field label="New Password" name="newPassword" defaultValue={settings.password} type="text" />
          {appState.message ? <MessageBox state={appState} /> : null}
          <button type="submit" disabled={appPending} className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-foreground)]">
            {appPending ? "Saving..." : "Save App Settings"}
          </button>
        </form>
      </section>
    </div>
  );
}

function MessageBox({ state }: { state: ActionState }) {
  return (
    <div className={`rounded-2xl px-4 py-3 text-sm ${state.status === "error" ? "bg-red-950/35 text-red-200" : "bg-emerald-950/35 text-emerald-200"}`}>
      {state.message}
    </div>
  );
}

function Field({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-[var(--foreground)]">{label}</span>
      <input {...props} className="h-12 rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 text-[var(--foreground)] outline-none" />
    </label>
  );
}

function TextAreaField({ label, helperText, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; helperText?: string }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-[var(--foreground)]">{label}</span>
      {helperText ? <span className="text-xs leading-6 text-[var(--muted-foreground)]">{helperText}</span> : null}
      <textarea {...props} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] outline-none" />
    </label>
  );
}
