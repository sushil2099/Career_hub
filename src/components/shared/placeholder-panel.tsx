import { cn } from "@/lib/utils";

export function PlaceholderPanel({
  title,
  description,
  className,
}: {
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <section className={cn("rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--panel)] p-6 shadow-[var(--card-shadow)]", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Planned Next</p>
      <h2 className="mt-2 text-xl font-semibold text-[var(--foreground)]">{title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted-foreground)]">{description}</p>
    </section>
  );
}
