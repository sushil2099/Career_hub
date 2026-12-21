"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useState } from "react";

import { quickAddOptions } from "@/lib/workspace";

export function QuickAddMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-foreground)] transition hover:brightness-110"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <Plus className="h-4 w-4" />
        Add New
      </button>

      {open ? (
        <div className="absolute right-0 top-[calc(100%+0.75rem)] z-30 min-w-[280px] rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-3 shadow-[var(--card-shadow)]">
          <div className="mb-2 px-2 pt-1">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Quick Add</p>
          </div>
          <div className="space-y-1">
            {quickAddOptions.map((option) => {
              const Icon = option.icon;

              return (
                <Link
                  key={option.type}
                  href={`/new?type=${option.type}`}
                  className="flex items-center gap-3 rounded-2xl px-3 py-3 text-sm text-[var(--foreground)] transition hover:bg-[var(--background)]"
                  onClick={() => setOpen(false)}
                >
                  <Icon className="h-4 w-4" />
                  <div>
                    <p className="font-semibold">{option.label}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">Create inside {option.moduleLabel}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
