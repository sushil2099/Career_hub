import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--background)] lg:flex">
      <AppSidebar />
      <div className="min-w-0 flex-1">
        <AppHeader />
        <main>{children}</main>
      </div>
    </div>
  );
}
