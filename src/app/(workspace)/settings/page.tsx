import { PageContainer } from "@/components/layout/page-container";
import { getProfile } from "@/lib/profile";
import { getSettings } from "@/lib/settings";

export default async function SettingsPage() {
  const [profile, settings] = await Promise.all([getProfile(), getSettings()]);

  return (
    <PageContainer>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Settings</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Read-only update guide</h1>
        <p className="max-w-3xl text-sm leading-7 text-[var(--muted-foreground)]">
          This GitHub Pages version is static. To update content, edit the local data files, run a new build, and redeploy the generated `out/` site.
        </p>
      </div>

      <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">How to update this website</p>
        <div className="mt-4 space-y-3 text-sm leading-7 text-[var(--foreground)]">
          <p>1. Edit `data/profile.json` for profile, summary, contact items, resume sections, and personal details.</p>
          <p>2. Edit `data/settings.json` for GitHub link and company list.</p>
          <p>3. Edit `data/goals.json`, `data/achievements.json`, and `data/learning.json` for those pages.</p>
          <p>4. Replace `public/profile-photo.jpg` if you want a new profile picture.</p>
          <p>5. Run `npm run build` locally.</p>
          <p>6. Deploy the generated `out/` folder to GitHub Pages again.</p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Current profile source</p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-[var(--foreground)]">
            <p><span className="font-semibold text-[var(--accent)]">Name:</span> {profile.name}</p>
            <p><span className="font-semibold text-[var(--accent)]">Role:</span> {profile.role}</p>
            <p><span className="font-semibold text-[var(--accent)]">Summary source:</span> `data/profile.json` - `summary`</p>
            <p><span className="font-semibold text-[var(--accent)]">Resume sections source:</span> `data/profile.json` - `resumeSections`</p>
          </div>
        </section>

        <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Current app source</p>
          <div className="mt-4 space-y-3 text-sm leading-7 text-[var(--foreground)]">
            <p><span className="font-semibold text-[var(--accent)]">GitHub link:</span> {settings.githubLink || "Add later"}</p>
            <p><span className="font-semibold text-[var(--accent)]">Company list source:</span> `data/settings.json` - `companies`</p>
            <p><span className="font-semibold text-[var(--accent)]">Goals source:</span> `data/goals.json`</p>
            <p><span className="font-semibold text-[var(--accent)]">Achievements source:</span> `data/achievements.json`</p>
            <p><span className="font-semibold text-[var(--accent)]">Learning source:</span> `data/learning.json`</p>
          </div>
        </section>
      </section>
    </PageContainer>
  );
}
