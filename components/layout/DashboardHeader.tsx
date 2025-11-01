"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LogOut } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase/firebase";
import { useAuth } from "@/firebase/AuthProvider";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { logout } from "@/firebase/auth";

export default function DashboardHeader() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [userName, setUserName] = useState("Guest");
  const [userInitials, setUserInitials] = useState("G");

  const isAuthenticated = !!user;

  // ✅ Handle logout correctly inside the component
  const handleLogout = useCallback(async () => {
    try {
      await logout();
      Cookies.remove("authToken");
      toast.info("Logged out successfully");
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Logout failed. Try again.");
    }
  }, [router]);

  useEffect(() => {
    const loadUser = async () => {
      if (!user) return;

      try {
        // ✅ Fetch user profile from Firestore
        const docRef = doc(db, "Users", user.uid);
        const docSnap = await getDoc(docRef);

        let name: string;

        if (docSnap.exists() && docSnap.data()?.name) {
          name = docSnap.data()?.name as string;
        } else {
          // ✅ fallback to email or displayName
          name = user.displayName || user.email?.split("@")[0] || "User";
        }

        setUserName(name);
        setUserInitials(name.substring(0, 2).toUpperCase());
      } catch (error) {
        console.error("Error loading user data:", error);
        setUserName("User");
        setUserInitials("U");
      }
    };

    if (isAuthenticated) loadUser();
    else if (!loading) {
      setUserName("Guest");
      setUserInitials("G");
    }
  }, [user, isAuthenticated, loading]);

  return (
    <header className="glass-card border-border/50 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        {/* User Info */}
        <div className="flex items-center gap-4">
          <Avatar className="bg-gradient-to-r from-purple-500 to-pink-500">
            <AvatarFallback className="bg-transparent font-semibold text-white">
              {userInitials}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-muted-foreground text-sm">Welcome back</p>
            <p className="font-semibold">{userName}</p>
          </div>
        </div>

        {/* Logout Button */}
        {isAuthenticated && (
          <Button
            onClick={handleLogout}
            variant="ghost"
            size="icon"
            className="hover:bg-destructive/10 hover:text-destructive transition-all"
            disabled={loading}
          >
            <LogOut className="h-5 w-5" />
          </Button>
        )}
      </div>
    </header>
  );
}
