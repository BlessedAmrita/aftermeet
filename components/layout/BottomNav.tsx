"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface NavItem {
  name: string;
  path: string;
  icon: LucideIcon;
}

export default function BottomNav({
  className,
  navItems,
}: {
  className?: string;
  navItems: NavItem[];
}) {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;

  return (
    <nav
      className={`sticky bottom-0 z-50 bg-white shadow-[0_-1px_3px_0_rgba(0,0,0,0.1),_0_-1px_2px_-1px_rgba(0,0,0,0.1)] md:hidden ${className}`}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.name} href={item.path} passHref>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`flex flex-col items-center gap-1 transition-all duration-200 ${
                    isActive(item.path)
                      ? "font-bold"
                      : "text-muted-foreground hover:bg-gray-100 hover:shadow-md"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive(item.path) ? "text-fuchsia-500" : ""}`} />
                  <span
                    className={`text-xs ${
                      isActive(item.path)
                        ? "bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent"
                        : ""
                    }`}
                  >
                    {item.name}
                  </span>
                </Button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
