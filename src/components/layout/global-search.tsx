"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState, useTransition } from "react";

import type { SearchResult } from "@/lib/types";

const resultKindLabel: Record<SearchResult["kind"], string> = {
  module: "Module",
  profile: "Profile",
  record: "Record",
};

export function GlobalSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const shouldSearch = deferredQuery.trim().length >= 2;

  useEffect(() => {
    let cancelled = false;

    async function loadResults() {
      if (!shouldSearch) {
        setResults([]);
        return;
      }

      const response = await fetch(`/api/search?q=${encodeURIComponent(deferredQuery.trim())}`);
      const payload = (await response.json()) as { results: SearchResult[] };

      if (!cancelled) {
        setResults(payload.results);
        setOpen(true);
      }
    }

    void loadResults();

    return () => {
      cancelled = true;
    };
  }, [deferredQuery, shouldSearch]);

  const showResults = useMemo(() => open && shouldSearch, [open, shouldSearch]);

  return (
    <div className="relative">
      <form
        onSubmit={(event) => {
          event.preventDefault();

          const trimmedQuery = query.trim();
          if (!trimmedQuery) {
            return;
          }

          setOpen(false);
          startTransition(() => {
            router.push(`/search?q=${encodeURIComponent(trimmedQuery)}`);
          });
        }}
        className="flex h-11 min-w-[250px] items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--panel)] px-4 text-sm text-[var(--muted-foreground)]"
      >
        <Search className="h-4 w-4 shrink-0" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            window.setTimeout(() => setOpen(false), 150);
          }}
          placeholder="Search profile, goals, achievements..."
          className="w-full bg-transparent text-[var(--foreground)] outline-none placeholder:text-[var(--muted-foreground)]"
          aria-label="Global workspace search"
        />
      </form>

      {showResults ? (
        <div className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-30 rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-3 shadow-[var(--card-shadow)]">
          {results.length > 0 ? (
            <div className="space-y-2">
              {results.map((result) => (
                <Link
                  key={result.id}
                  href={result.href}
                  className="block rounded-2xl border border-transparent px-4 py-3 transition hover:border-[var(--border)] hover:bg-[var(--background)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-[var(--foreground)]">{result.title}</p>
                    <span className="rounded-full bg-[var(--panel-strong)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                      {resultKindLabel[result.kind]}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--muted-foreground)]">{result.description}</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[var(--background)] px-4 py-3 text-sm text-[var(--muted-foreground)]">
              {isPending ? "Opening search..." : "No matching workspace items found yet."}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
