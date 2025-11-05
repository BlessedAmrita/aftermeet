"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            afterpill
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center px-12 space-x-12 text-gray-700 font-medium">
          <Link href="#try" className="hover:text-purple-600">Try it</Link>
          <Link href="#how" className="hover:text-purple-600">How it works</Link>
          <Link href="#usecases" className="hover:text-purple-600">Use cases</Link>
          <Link href="#pricing" className="hover:text-purple-600">Feedbacks</Link>
          <Link href="#faq" className="hover:text-purple-600">FAQ</Link>
        </div>

        {/* Buttons */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" className="text-purple-600 hover:text-purple-700" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-5">
            <Link href="/signup">Get afterpill +</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
