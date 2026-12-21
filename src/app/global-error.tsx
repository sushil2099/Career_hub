"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en" className="dark">
      <body>
        <main className="flex min-h-screen items-center justify-center px-6 py-10">
          <section className="w-full max-w-xl rounded-[28px] border border-[var(--border)] bg-[var(--panel)] p-8 shadow-[var(--card-shadow)]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">Application error</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)]">Something went wrong</h1>
            <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
              CareerHub hit an unexpected error. Try the action again or reload the page.
            </p>
            {error.digest ? <p className="mt-3 text-xs text-[var(--muted-foreground)]">Reference: {error.digest}</p> : null}
            <div className="mt-6">
              <button type="button" onClick={() => reset()} className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-foreground)]">
                Retry
              </button>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
