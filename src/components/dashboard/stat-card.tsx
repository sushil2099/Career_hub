type StatCardProps = {
  label: string;
  value: string;
  hint: string;
  trend: string;
};

export function StatCard({ label, value, hint, trend }: StatCardProps) {
  return (
    <article className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-5 shadow-[var(--card-shadow)]">
      <p className="text-sm text-[var(--muted-foreground)]">{label}</p>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-[var(--foreground)]">{value}</p>
      <p className="mt-2 text-sm text-[var(--muted-foreground)]">{hint}</p>
      <div className="mt-5 inline-flex rounded-full bg-[var(--panel-strong)] px-3 py-1 text-xs font-semibold tracking-[0.2em] text-[var(--muted-foreground)] uppercase">
        {trend}
      </div>
    </article>
  );
}
