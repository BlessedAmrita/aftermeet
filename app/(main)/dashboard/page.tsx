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
      <h1 className="text-foreground text-3xl font-bold">Dashboard Overview</h1>

      {/* Quick Action Card (New Meeting/Notes Modal Trigger) */}
      <Card className="glass-card gradient-yellow-orange/20 border-accent/30 p-6 shadow-lg">
        <CardContent className="flex flex-col items-center justify-between p-0 md:flex-row">
          <div className="mb-4 text-center md:mb-0 md:text-left">
            <h2 className="text-foreground text-xl font-semibold">Ready for Momentum?</h2>
            <p className="text-muted-foreground">Process your latest meeting notes instantly.</p>
          </div>
          <Button
            className="bg-accent hover:bg-accent/80 text-foreground transition-all"
            onClick={() => {
              /* Open New Meeting Modal Here */
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Process New Notes
          </Button>
        </CardContent>
      </Card>

      {/* Placeholder Sections for future modules */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="glass-card p-4">
          <h3 className="mb-2 text-lg font-semibold">High Priority Tasks</h3>
          <p className="text-muted-foreground text-sm">List top 3 tasks from all groups here.</p>
        </Card>
        <Card className="glass-card p-4">
          <h3 className="mb-2 text-lg font-semibold">Recent Meetings</h3>
          <p className="text-muted-foreground text-sm">Carousel of last 3 processed meetings.</p>
        </Card>
        <Card className="glass-card p-4">
          <h3 className="mb-2 text-lg font-semibold">My Role Snapshot</h3>
          <p className="text-muted-foreground text-sm">Tasks assigned to me this week.</p>
        </Card>
      </div>

      {/* The rest of the dashboard content will go here */}
    </div>
  );
}
