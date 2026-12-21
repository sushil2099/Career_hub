import { cn } from "@/lib/utils";

export function ListPanel({
  title,
  eyebrow,
  items,
  className,
}: {
  title: string;
  eyebrow: string;
  items: string[];
  className?: string;
}) {
  return (
    <section className={cn("rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">{eyebrow}</p>
      <h2 className="mt-2 text-xl font-semibold text-[var(--foreground)]">{title}</h2>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <div key={item} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm leading-6 text-[var(--foreground)]">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
