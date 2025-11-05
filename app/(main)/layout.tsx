
"use client"; 

import DashboardHeader from "@/components/layout/DashboardHeader";
import BottomNav from "@/components/layout/BottomNav";
import { ReactNode } from "react";
import { Home, Users, CheckSquare, Calendar } from "lucide-react";

interface ProtectedLayoutProps {
  children: ReactNode;
}

const navItems = [
  { name: "Home", path: "/dashboard", icon: Home },
  { name: "Groups", path: "/groups", icon: Users },
  { name: "Tasks", path: "/tasks", icon: CheckSquare },
  { name: "Schedule", path: "/schedule", icon: Calendar },
];

export default function ProtectedLayout({ children }: ProtectedLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden text-black">
      
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>

      <DashboardHeader className="relative z-10" navItems={navItems} />

      <div className="container relative z-10 mx-auto flex-1 px-4 py-6">
        {children}
      </div>

      <BottomNav className="relative z-10" navItems={navItems} />
    </div>
  );
}