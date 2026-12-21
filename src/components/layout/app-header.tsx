import { Breadcrumbs } from "./breadcrumbs";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_68%,transparent)] backdrop-blur-xl">
      <div className="px-3 py-2.5 md:px-5 lg:px-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Private Career Workspace</p>
            <span className="text-[10px] text-[var(--muted-foreground)]">/</span>
            <h1 className="text-sm font-semibold tracking-tight text-[var(--foreground)]">CareerHub</h1>
          </div>
          <Breadcrumbs />
        </div>
      </div>
    </header>
  );
}
