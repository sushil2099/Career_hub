import { PageContainer } from "@/components/layout/page-container";
import { getAchievements } from "@/lib/achievements";

export default async function AchievementsPage() {
  const achievements = await getAchievements();

  return (
    <PageContainer>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Achievements</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Company-linked achievement notes</h1>
        <p className="max-w-3xl text-sm leading-7 text-[var(--muted-foreground)]">
          This GitHub Pages version is read-only. Update achievements locally in `data/achievements.json`, then rebuild and redeploy the site.
        </p>
      </div>

      <section className="grid gap-4 xl:grid-cols-2">
        {achievements.length > 0 ? (
          achievements.map((achievement) => (
            <article key={achievement.id} className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">{achievement.company}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">{achievement.note}</p>
              <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                <p className="text-sm font-semibold text-[var(--foreground)]">Certificate</p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted-foreground)]">{achievement.certificate || "No certificate attached."}</p>
              </div>
            </article>
          ))
        ) : (
          <section className="rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--panel)] p-6 text-sm text-[var(--muted-foreground)]">
            No achievements added yet.
          </section>
        )}
      </section>
    </PageContainer>
  );
}
