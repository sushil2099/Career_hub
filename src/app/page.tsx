import DashboardPage from "@/app/(workspace)/dashboard/page";
import WorkspaceLayout from "@/app/(workspace)/layout";

export default function HomePage() {
  return (
    <WorkspaceLayout>
      <DashboardPage />
    </WorkspaceLayout>
  );
}
