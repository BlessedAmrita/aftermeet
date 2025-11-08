// "use client";

// import React, { useEffect, useState, useCallback } from "react";
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { LogOut, LucideIcon } from "lucide-react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { doc, getDoc } from "firebase/firestore";
// import { db } from "@/firebase/firebase";
// import { useAuth } from "@/firebase/AuthProvider";
// import Cookies from "js-cookie";
// import { toast } from "sonner";
// import { useRouter } from "next/navigation";
// import { logout } from "@/firebase/auth";

// interface NavItem {
//   name: string;
//   path: string;
//   icon: LucideIcon;
// }

// export default function DashboardHeader({
//   className,
//   navItems,
// }: {
//   className?: string;
//   navItems: NavItem[];
// }) {
//   const router = useRouter();
//   const { user, loading } = useAuth();
//   const [userName, setUserName] = useState("Guest");
//   const [userInitials, setUserInitials] = useState("G");

 
//   const pathname = usePathname();
//   const isActive = (path: string) => pathname === path;

//   const isAuthenticated = !!user;

//   const handleLogout = useCallback(async () => {
    
//     try {
//       await logout();
//       Cookies.remove("authToken");
//       toast.info("Logged out successfully");
//       router.push("/login");
//     } catch (error) {
//       console.error("Logout failed:", error);
//       toast.error("Logout failed. Try again.");
//     }
//   }, [router]);

//   useEffect(() => {
   
//     const loadUser = async () => {
//       if (!user) return;

//       try {
//         const docRef = doc(db, "Users", user.uid);
//         const docSnap = await getDoc(docRef);

//         let name: string;

//         if (docSnap.exists() && docSnap.data()?.name) {
//           name = docSnap.data()?.name as string;
//         } else {
//           name = user.displayName || user.email?.split("@")[0] || "User";
//         }

//         setUserName(name);
//         setUserInitials(name.substring(0, 2).toUpperCase());
//       } catch (error) {
//         console.error("Error loading user data:", error);
//         setUserName("User");
//         setUserInitials("U");
//       }
//     };

//     if (isAuthenticated) loadUser();
//     else if (!loading) {
//       setUserName("Guest");
//       setUserInitials("G");
//     }
//   }, [user, isAuthenticated, loading]);

//   return (
//     <header className={`sticky top-0 z-50 bg-white shadow-sm ${className}`}>
//       <div className="container mx-auto flex items-center justify-between px-4 py-4">
//         {/* User Info */}
//         <div className="flex items-center gap-4">
//           <Avatar className="bg-gradient-to-r from-purple-500 to-pink-500">
//             <AvatarFallback className="bg-transparent font-semibold text-white">
//               {userInitials}
//             </AvatarFallback>
//           </Avatar>
//           <div>
//             <p className="text-muted-foreground text-sm">Welcome back</p>
//             <p className="font-semibold text-black">{userName}</p>
//           </div>
//         </div>

       
//         <nav className="hidden items-center gap-8 md:flex">
//           {navItems.map((item) => {
//             const Icon = item.icon;
//             return (
//               <Link key={item.name} href={item.path} passHref>
//                 <Button
//                   variant="ghost"
//                   size="lg"
//                   className={`flex items-center gap-2 ${
//                     isActive(item.path)
//                       ? "text-primary bg-accent" // Active style
//                       : "text-muted-foreground"  // Default style
//                   }`}
//                 >
                 
//                   <span>{item.name}</span>
//                 </Button>
//               </Link>
//             );
//           })}
//         </nav>
       

       
//         {isAuthenticated && (
//           <Button
//             onClick={handleLogout}
//             variant="ghost"
//             size="icon"
//             className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
//             disabled={loading}
//           >
//             <LogOut className="h-5 w-5" />
//           </Button>
//         )}
//       </div>
//     </header>
//   );
// }

"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LogOut, LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase/firebase";
import { useAuth } from "@/firebase/AuthProvider";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { logout } from "@/firebase/auth";

interface NavItem {
  name: string;
  path: string;
  icon: LucideIcon;
}

export default function DashboardHeader({
  className,
  navItems,
}: {
  className?: string;
  navItems: NavItem[];
}) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [userName, setUserName] = useState("Guest");
  const [userInitials, setUserInitials] = useState("G");

  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;

  const isAuthenticated = !!user;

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
        const docRef = doc(db, "Users", user.uid);
        const docSnap = await getDoc(docRef);

        let name: string;

        if (docSnap.exists() && docSnap.data()?.name) {
          name = docSnap.data()?.name as string;
        } else {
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
    <header className={`sticky top-0 z-50 bg-white shadow-sm ${className}`}>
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
            <p className="font-semibold text-black">{userName}</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.name} href={item.path} passHref>
                <Button
                  variant="ghost"
                  size="lg"
                  // MODIFIED: Added gradient for active and shadow for hover
                  className={`flex items-center gap-2 transition-all duration-200 ${
                    isActive(item.path)
                      ? "bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent font-bold"
                      : "text-muted-foreground hover:shadow-md hover:bg-gray-100"
                  }`}
                >
                  <span>{item.name}</span>
                </Button>
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        {isAuthenticated && (
          <Button
            onClick={handleLogout}
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
            disabled={loading}
          >
            <LogOut className="h-5 w-5" />
          </Button>
        )}
      </div>
    </header>
  );
}