import Link from "next/link";

import { PageContainer } from "@/components/layout/page-container";
import { PlaceholderPanel } from "@/components/shared/placeholder-panel";
import { navigationItems } from "@/lib/navigation";
import { getRecordsByModule } from "@/lib/records";
import { formatLabel } from "@/lib/utils";
import { getModuleOptions, quickAddOptions } from "@/lib/workspace";

export function generateStaticParams() {
  const explicitSlugs = new Set(navigationItems.map((item) => item.href.replace(/^\//, "")));

  return [...new Set(quickAddOptions.map((option) => option.moduleSlug))]
    .filter((slug) => !explicitSlugs.has(slug))
    .map((slug) => ({ slug }));
}

export default async function ModulePlaceholderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = navigationItems.find((item) => item.href === `/${slug}`)?.label ?? formatLabel(slug);
  const records = await getRecordsByModule(slug);
  const createOptions = getModuleOptions(slug);

  return (
    <PageContainer>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Workspace Module</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">{title}</h1>
        <p className="max-w-2xl text-sm leading-7 text-[var(--muted-foreground)]">
          This static GitHub Pages version shows stored records only. To add new records, update local data files and redeploy the site.
        </p>
      </div>

      {createOptions.length > 0 ? (
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Update Workflow</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {createOptions.map((option) => (
              <Link
                key={option.type}
                href="/new"
                className="inline-flex h-11 items-center rounded-full border border-[var(--border)] bg-[var(--background)] px-4 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--border-strong)]"
              >
                Update {option.label} locally
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {records.length > 0 ? (
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Stored Records</p>
          <div className="mt-5 space-y-3">
            {records.map((record) => (
              <article key={record.id} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="font-semibold text-[var(--foreground)]">{record.title}</h2>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted-foreground)]">{record.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-[var(--panel)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                      {record.status}
                    </span>
                    <span className="rounded-full bg-[var(--panel)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                      {record.type}
                    </span>
                  </div>
                </div>
                {record.tags.length > 0 ? <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[var(--muted-foreground)]">Tags: {record.tags.join(", ")}</p> : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <PlaceholderPanel
        title={records.length > 0 ? `${title} is ready for deeper workflows` : `${title} is ready to receive new records`}
        description="This exported site is read-only. Keep local JSON as the source of truth, then rebuild and republish whenever you update content."
      />
    </PageContainer>
  );
}
