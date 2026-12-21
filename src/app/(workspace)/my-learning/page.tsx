import { PageContainer } from "@/components/layout/page-container";
import { getLearningItems } from "@/lib/learning";
import { getSettings } from "@/lib/settings";

export default async function MyLearningPage() {
  const [items, settings] = await Promise.all([getLearningItems(), getSettings()]);
  const grouped = settings.companies.map((company) => ({
    company,
    items: items.filter((item) => item.company === company),
  }));

  return (
    <PageContainer>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">My Learning</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Company-wise learning tracker</h1>
        <p className="max-w-3xl text-sm leading-7 text-[var(--muted-foreground)]">
          This GitHub Pages version is read-only. Update learning records locally in `data/learning.json`, then rebuild and redeploy the site.
        </p>
      </div>

      <section className="grid gap-6 xl:grid-cols-2">
        {grouped.map((group) => (
          <section key={group.company} className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
            <h2 className="text-xl font-semibold text-[var(--foreground)]">{group.company}</h2>
            <div className="mt-5 space-y-3">
              {group.items.length > 0 ? (
                group.items.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-[var(--foreground)]">{item.title}</p>
                      <span className="rounded-full bg-[var(--panel)] px-3 py-1 text-xs font-semibold text-[var(--muted-foreground)]">{item.progress}%</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-[var(--panel)]">
                      <div className="h-2 rounded-full bg-[var(--accent)]" style={{ width: `${item.progress}%` }} />
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--background)] px-4 py-4 text-sm text-[var(--muted-foreground)]">
                  No learning items yet for this company.
                </div>
              )}
            </div>
          </section>
        ))}
      </section>
    </PageContainer>
  );
}
