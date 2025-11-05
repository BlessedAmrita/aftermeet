"use client";

import Navbar from "@/components/navbar";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Onboarding() {
  const router = useRouter();

  return (

    
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20 p-6 text-black">
      {/* navbar*/}
      <Navbar className="absolute top-0 left-0 w-full z-20 bg-transparent" />
      {/*checkered grid bg*/}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>
      {/*animated gradient blobs*/}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="gradient-blue-cyan animate-float absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mt-20 max-w-lg space-y-8 text-center">
        <div className="space-y-4">
  <h1 className="text-5xl leading-tight font-bold md:text-6xl text-center">
    Let's transform your{" "}
    <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
      meetings
    </span>{" "}
    and improve your{" "}
    <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
      momentum
    </span>
  </h1>
</div>


        <p className="text-muted-foreground mx-auto max-w-md text-xl">
          Transform your meeting notes into actionable tasks with AI-powered insights.
        </p>

        <p className="text-muted-foreground mx-auto max-w-md text-l">
          Join thousands of professionals who use AI voice transcription and note-taking to save time, impress colleagues and clients with organized notes while working smarter, not harder.

        </p>

        <div className="pt-8">
          <Button
            size="lg"
            onClick={() => router.push("/login")}
            className="shadow-glow-purple bg-primary hover:bg-accent h-16 w-16 rounded-full p-0 transition-all duration-300 hover:scale-110"
          >
            <ArrowRight className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}
