import DashboardHeader from "@/components/layout/DashboardHeader";
import BottomNav from "@/components/layout/BottomNav";
import { ReactNode } from "react";

interface ProtectedLayoutProps {
  children: ReactNode;
}

export default function ProtectedLayout({ children }: ProtectedLayoutProps) {
  return (
    <div className="dark bg-background dark:bg-background flex min-h-screen flex-col">
      <DashboardHeader />

      <div className="container mx-auto flex-1 px-4 py-6">{children}</div>

      <BottomNav />
    </div>
  );
}
