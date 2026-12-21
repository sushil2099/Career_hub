"use client";

import Link from "next/link";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navigationItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-[var(--border)] bg-[var(--sidebar)] px-3 py-4 backdrop-blur-xl transition-[width] duration-200 lg:flex",
        collapsed ? "w-[84px]" : "w-[258px]",
      )}
    >
      <div className="mb-6 flex items-center justify-between gap-3 px-2">
        <div className={cn("overflow-hidden transition-opacity", collapsed && "opacity-0") }>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">CareerHub</p>
          <p className="mt-1 text-sm text-[var(--sidebar-foreground)]">Professional control center</p>
        </div>
        <button
          type="button"
          onClick={() => setCollapsed((current) => !current)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--panel)] text-[var(--sidebar-foreground)] transition hover:border-[var(--border-strong)] hover:bg-[var(--panel-strong)]"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
        {navigationItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition",
                active
                  ? "bg-[var(--sidebar-active)] text-[var(--foreground)] shadow-[0_0_0_1px_rgba(127,255,107,0.18),0_0_28px_rgba(98,255,132,0.08)]"
                  : "text-[var(--muted-foreground)] hover:bg-[var(--panel)] hover:text-[var(--foreground)]",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className={cn("truncate", collapsed && "hidden")}>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-4 rounded-3xl border border-[var(--border)] bg-[linear-gradient(180deg,rgba(15,22,15,0.94),rgba(9,14,9,0.88))] p-4 shadow-[0_0_32px_rgba(92,255,125,0.06)]">
        <p className={cn("text-sm font-semibold text-[var(--foreground)]", collapsed && "hidden")}>Focused Workspace</p>
        <p className={cn("mt-2 text-sm leading-6 text-[var(--muted-foreground)]", collapsed && "hidden")}>
          Dashboard, short profile, goals, achievements, learning, and settings are active.
        </p>
      </div>
    </aside>
  );
}
