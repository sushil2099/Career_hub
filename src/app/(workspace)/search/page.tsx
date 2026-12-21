import { PageContainer } from "@/components/layout/page-container";

export default function SearchPage() {
  return (
    <PageContainer>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Global Search</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Unavailable in static mode</h1>
        <p className="max-w-3xl text-sm leading-7 text-[var(--muted-foreground)]">
          Live search is disabled on GitHub Pages because this deployment has no server-side search API. Browse the navigation directly or update local data and redeploy.
        </p>
      </div>

      <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
        <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--background)] px-4 py-6 text-sm leading-7 text-[var(--muted-foreground)]">
          Search is only available in the local editable version of CareerHub.
        </div>
      </section>
    </PageContainer>
  );
}
