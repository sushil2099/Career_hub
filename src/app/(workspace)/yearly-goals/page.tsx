import { PageContainer } from "@/components/layout/page-container";
import { getGoals } from "@/lib/goals";

export default async function GoalsPage() {
  const goals = await getGoals();

  return (
    <PageContainer>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Goal</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Goals and task progress</h1>
        <p className="max-w-3xl text-sm leading-7 text-[var(--muted-foreground)]">
          This GitHub Pages version is read-only. Update goals locally in `data/goals.json`, then rebuild and redeploy the site.
        </p>
      </div>

      <section className="space-y-4">
        {goals.length > 0 ? (
          goals.map((goal) => (
            <article key={goal.id} className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-[var(--foreground)]">{goal.title}</h2>
                  <p className="mt-1 text-sm text-[var(--muted-foreground)]">{goal.company}</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">{goal.description}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-3">
                {goal.tasks.length > 0 ? (
                  goal.tasks.map((task) => (
                    <div key={task.id} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-medium text-[var(--foreground)]">{task.title}</p>
                        <span className="rounded-full bg-[var(--panel)] px-3 py-1 text-xs font-semibold text-[var(--muted-foreground)]">{task.progress}%</span>
                      </div>
                      <div className="mt-3 h-2 rounded-full bg-[var(--panel)]">
                        <div className="h-2 rounded-full bg-[var(--accent)]" style={{ width: `${task.progress}%` }} />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--background)] px-4 py-4 text-sm text-[var(--muted-foreground)]">
                    No tasks stored for this goal yet.
                  </div>
                )}
              </div>
            </article>
          ))
        ) : (
          <section className="rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--panel)] p-6 text-sm text-[var(--muted-foreground)]">
            No goals added yet.
          </section>
        )}
      </section>
    </PageContainer>
  );
}
