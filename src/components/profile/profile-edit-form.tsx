"use client";

import { useActionState, useMemo, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

import type { ActionState, Profile, SkillSection } from "@/lib/types";

const initialState: ActionState = {
  status: "idle",
  message: "",
};

type ProfileEditFormProps = {
  profile: Profile;
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
};

export function ProfileEditForm({ profile, action }: ProfileEditFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const [sections, setSections] = useState<SkillSection[]>(profile.skillSections);

  const initialTopSkills = useMemo(() => profile.topSkills.join(", "), [profile.topSkills]);
  const initialGrowthAreas = useMemo(() => profile.growthAreas.join("\n"), [profile.growthAreas]);

  return (
    <section id="editable-sections" className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Editable Master Profile</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)]">Update the content behind the profile card</h2>
        </div>
        <div className="text-sm text-[var(--muted-foreground)]">Changes are saved to local workspace data.</div>
      </div>

      <form action={formAction} className="mt-6 space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Name" name="name" defaultValue={profile.name} required />
          <Field label="Band" name="band" defaultValue={profile.band} required />
          <Field label="Total Experience (years)" name="totalExperienceYears" type="number" defaultValue={String(profile.totalExperienceYears)} required />
          <Field label="Collins Experience (years)" name="collinsExperienceYears" type="number" defaultValue={String(profile.collinsExperienceYears)} required />
        </div>

        <Field label="Role" name="role" defaultValue={profile.role} required />

        <TextAreaField label="Professional Summary" name="summary" defaultValue={profile.summary} rows={5} required />
        <TextAreaField
          label="Top Skills"
          name="topSkills"
          defaultValue={initialTopSkills}
          rows={4}
          hint="Use commas to separate skills."
          required
        />

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[var(--foreground)]">Skill Sections</p>
              <p className="text-sm text-[var(--muted-foreground)]">These sections keep the resume-style bullet layout in the profile view.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSections((current) => [
                  ...current,
                  {
                    id: `custom-${Date.now()}`,
                    title: "New Section",
                    items: ["Add item here"],
                  },
                ]);
              }}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-4 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--border-strong)]"
            >
              <Plus className="h-4 w-4" />
              Add Skill Section
            </button>
          </div>

          <div className="space-y-4">
            {sections.map((section, index) => (
              <div key={section.id} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-[var(--foreground)]">Section {index + 1}</p>
                  <button
                    type="button"
                    onClick={() => setSections((current) => current.filter((item) => item.id !== section.id))}
                    className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--panel)] px-3 text-sm text-[var(--foreground)] transition hover:border-[var(--border-strong)]"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-[1fr_1.6fr]">
                  <Field
                    label="Section Title"
                    name={`section-title-${section.id}`}
                    value={section.title}
                    onChange={(event) => {
                      const nextTitle = event.target.value;
                      setSections((current) =>
                        current.map((item) => (item.id === section.id ? { ...item, title: nextTitle } : item)),
                      );
                    }}
                    required
                  />
                  <TextAreaField
                    label="Items"
                    name={`section-items-${section.id}`}
                    value={section.items.join(", ")}
                    onChange={(event) => {
                      const nextItems = event.target.value
                        .split(",")
                        .map((item) => item.trim())
                        .filter(Boolean);

                      setSections((current) =>
                        current.map((item) => (item.id === section.id ? { ...item, items: nextItems } : item)),
                      );
                    }}
                    rows={4}
                    required
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <input type="hidden" name="skillSections" value={JSON.stringify(sections)} />

        <TextAreaField
          label="Growth Areas"
          name="growthAreas"
          defaultValue={initialGrowthAreas}
          rows={4}
          hint="Use one line per area."
          required
        />

        {state.message ? (
          <div className={`rounded-2xl px-4 py-3 text-sm ${state.status === "error" ? "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-200" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200"}`}>
            {state.message}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-foreground)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Save className="h-4 w-4" />
            {pending ? "Saving..." : "Save Profile"}
          </button>
          <p className="text-sm text-[var(--muted-foreground)]">The profile card above updates from this stored master data.</p>
        </div>
      </form>
    </section>
  );
}

function Field({
  label,
  hint,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; className?: string }) {
  return (
    <label className={`flex flex-col gap-2 ${className ?? ""}`}>
      <span className="text-sm font-semibold text-[var(--foreground)]">{label}</span>
      <input
        {...props}
        className="h-12 rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 text-[var(--foreground)] outline-none transition focus:border-[var(--border-strong)]"
      />
      {hint ? <span className="text-xs text-[var(--muted-foreground)]">{hint}</span> : null}
    </label>
  );
}

function TextAreaField({
  label,
  hint,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string; className?: string }) {
  return (
    <label className={`flex flex-col gap-2 ${className ?? ""}`}>
      <span className="text-sm font-semibold text-[var(--foreground)]">{label}</span>
      <textarea
        {...props}
        className="min-h-[120px] rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] outline-none transition focus:border-[var(--border-strong)]"
      />
      {hint ? <span className="text-xs text-[var(--muted-foreground)]">{hint}</span> : null}
    </label>
  );
}
