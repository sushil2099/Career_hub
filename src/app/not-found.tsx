import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-10">
      <section className="w-full max-w-xl rounded-[28px] border border-[var(--border)] bg-[var(--panel)] p-8 shadow-[var(--card-shadow)]">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)]">Page not found</h1>
        <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
          The page you requested does not exist in this CareerHub workspace.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-foreground)]">
            Go to dashboard
          </Link>
          <Link href="/settings" className="inline-flex items-center justify-center rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)]">
            Open settings
          </Link>
        </div>
      </section>
    </main>
  );
}
