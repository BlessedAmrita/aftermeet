"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      // Subtract navbar height if needed (because it's fixed)
      const yOffset = -80;
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-xl font-bold text-transparent">
            aftermeet
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden items-center space-x-12 px-12 font-medium text-gray-700 md:flex">
          <button onClick={() => scrollToSection("home1")} className="hover:text-purple-600">
            Home
          </button>
          <button onClick={() => scrollToSection("how-it-works")} className="hover:text-purple-600">
            How it works
          </button>
          <button onClick={() => scrollToSection("why-choose")} className="hover:text-purple-600">
            Use cases
          </button>
        </div>

        {/* Buttons */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" className="text-purple-600 hover:text-purple-700" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button className="rounded-full bg-purple-600 px-5 text-white hover:bg-purple-700">
            <Link href="/signup">Get aftermeet +</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
