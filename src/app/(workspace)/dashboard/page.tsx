import { Github } from "lucide-react";
import Link from "next/link";

import { ProfileHighlight } from "@/components/dashboard/profile-highlight";
import { PageContainer } from "@/components/layout/page-container";
import { ResumeDocumentView } from "@/components/profile/resume-document-view";
import { getProfile } from "@/lib/profile";
import { getSettings } from "@/lib/settings";

export default async function DashboardPage() {
  const [profile, settings] = await Promise.all([getProfile(), getSettings()]);

  return (
    <PageContainer>
      <section className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">Dashboard</p>
          <p className="mt-1 text-sm font-medium text-[var(--foreground)]">Professional summary</p>
        </div>
        <div className="sm:shrink-0">
          {settings.githubLink ? (
            <a
              href={settings.githubLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-xs text-[var(--foreground)] shadow-[var(--card-shadow)] transition hover:border-[var(--border-strong)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span className="max-w-[220px] truncate">{settings.githubLink}</span>
            </a>
          ) : (
            <Link
              href="/settings"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-xs text-[var(--foreground)] shadow-[var(--card-shadow)] transition hover:border-[var(--border-strong)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Add GitHub link</span>
            </Link>
          )}
        </div>
      </section>

      <ProfileHighlight profile={profile} compact />

      <ResumeDocumentView profile={profile} compact />
    </PageContainer>
  );
}
