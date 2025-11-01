"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Onboarding() {
  const router = useRouter();

  return (
    <div className="from-background via-background to-secondary/20 relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br p-6">
      {/* Animated gradient blobs - Removed static background classes and use CSS utilities */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Note: Ensure these gradient- and animate- classes are defined in your globals.css/tailwind.config */}
        <div className="gradient-purple-pink animate-float absolute top-0 left-0 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl" />
        <div
          className="gradient-yellow-orange animate-float absolute right-0 bottom-0 h-[600px] w-[600px] rounded-full opacity-30 blur-3xl"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="gradient-blue-cyan animate-float absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-lg space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-5xl leading-tight font-bold md:text-6xl">
            Turn your meeting notes &<br />
            improve{" "}
            <span className="from-primary via-accent to-primary bg-gradient-to-r bg-clip-text text-transparent">
              your
            </span>
            <br />
            <span className="from-primary via-accent to-primary bg-gradient-to-r bg-clip-text text-transparent">
              momentum.
            </span>
          </h1>
        </div>

        <p className="text-muted-foreground mx-auto max-w-md text-xl">
          Transform your meeting notes into actionable tasks with AI-powered intelligence.
        </p>

        <div className="pt-8">
          <Button
            size="lg"
            onClick={() => router.push("/login")} // Changed navigate to router.push
            className="shadow-glow-purple bg-primary hover:bg-accent h-16 w-16 rounded-full p-0 transition-all duration-300 hover:scale-110"
          >
            <ArrowRight className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}
