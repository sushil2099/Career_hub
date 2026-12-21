import { PageContainer } from "@/components/layout/page-container";

export default function NewRecordPage() {
  return (
    <PageContainer>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Quick Add</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Read-only GitHub Pages mode</h1>
        <p className="max-w-3xl text-sm leading-7 text-[var(--muted-foreground)]">
          New record creation is disabled in the static GitHub Pages deployment. Add records locally in the corresponding `data/*.json` files, then rebuild and redeploy.
        </p>
      </div>

      <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
        <div className="space-y-3 text-sm leading-7 text-[var(--foreground)]">
          <p>1. Edit the correct local file in `data/`.</p>
          <p>2. Run `npm run build`.</p>
          <p>3. Publish the new `out/` folder to GitHub Pages.</p>
        </div>
      </section>
    </PageContainer>
  );
}
