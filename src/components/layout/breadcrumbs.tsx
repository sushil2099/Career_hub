"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { formatLabel } from "@/lib/utils";

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted-foreground)]">
      <Link href="/dashboard" className="transition hover:text-[var(--foreground)]">
        CareerHub
      </Link>
      {segments.map((segment, index) => {
        const href = `/${segments.slice(0, index + 1).join("/")}`;

        return (
          <span key={href} className="flex items-center gap-2">
            <span>/</span>
            <Link href={href} className="transition hover:text-[var(--foreground)]">
              {formatLabel(segment)}
            </Link>
          </span>
        );
      })}
    </nav>
  );
}
