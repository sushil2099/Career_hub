import { cn } from "@/lib/utils";

export function PageContainer({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("mx-auto flex w-full max-w-[1580px] flex-col gap-5 px-3 py-3 md:px-5 lg:px-6 lg:py-4", className)}>{children}</div>;
}
