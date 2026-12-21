import { PageContainer } from "@/components/layout/page-container";
import { ShortProfileCard } from "@/components/profile/short-profile-card";
import { getProfile } from "@/lib/profile";

export default async function ProfilePage() {
  const profile = await getProfile();

  return (
    <PageContainer>
      <div className="flex items-center gap-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">My Profile-Short</p>
        <p className="text-sm text-[var(--foreground)]">Short summary card</p>
      </div>

      <div className="max-w-[980px]">
        <ShortProfileCard profile={profile} />
      </div>
    </PageContainer>
  );
}
