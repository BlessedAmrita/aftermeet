
"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold">
        <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
          Dashboard Overview
        </span>
      </h1>

      {/* MODIFIED: Added glassmorphism classes */}
      <Card className="p-6 shadow-lg bg-white/60 backdrop-blur-md border-0">
        <CardContent className="flex flex-col items-center justify-between p-0 md:flex-row">
          <div className="mb-4 text-center md:mb-0 md:text-left">
            <h2 className="text-2xl font-bold">
              Ready for Momentum?
            </h2>
            <p className="text-muted-foreground">
              Process your latest meeting notes instantly.
            </p>
          </div>
         <Button
            className="rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90"
            onClick={() => {
              /* Open New Meeting Modal Here */
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Process New Notes
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* MODIFIED: Added glassmorphism classes */}
        <Card className="p-4 bg-white/60 backdrop-blur-md shadow-lg border-0">
          <h3 className="mb-2 text-xl font-bold">High Priority Tasks</h3>
          <p className="text-muted-foreground text-sm">
            List top 3 tasks from all groups here.
          </p>
        </Card>
        {/* MODIFIED: Added glassmorphism classes */}
        <Card className="p-4 bg-white/60 backdrop-blur-md shadow-lg border-0">
          <h3 className="mb-2 text-xl font-bold">Recent Meetings</h3>
          <p className="text-muted-foreground text-sm">
            Carousel of last 3 processed meetings.
          </p>
        </Card>
        {/* MODIFIED: Added glassmorphism classes */}
        <Card className="p-4 bg-white/60 backdrop-blur-md shadow-lg border-0">
          <h3 className="mb-2 text-xl font-bold">My Role Snapshot</h3>
          <p className="text-muted-foreground text-sm">
            Tasks assigned to me this week.
          </p>
        </Card>
      </div>
    </div>
  );
}