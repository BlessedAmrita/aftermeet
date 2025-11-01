"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Home, Users, CheckSquare, Calendar } from "lucide-react";

const navItems = [
  { name: "Home", path: "/dashboard", icon: Home },
  { name: "Groups", path: "/groups", icon: Users },
  { name: "Tasks", path: "/tasks", icon: CheckSquare },
  { name: "Schedule", path: "/schedule", icon: Calendar },
];

export default function BottomNav() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="glass-card border-border/50 sticky bottom-0 z-50 border-t md:hidden">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.name} href={item.path} passHref>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`flex flex-col items-center gap-1 ${
                    isActive(item.path) ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs">{item.name}</span>
                </Button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
