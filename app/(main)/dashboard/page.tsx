"use client";

import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { fetchUserGroups } from "@/services/GroupService";
import { Group } from "@/lib/types";
import NewMeetingModal from "@/components/meetings/NewMeetingModal";

export default function DashboardPage() {
  const router = useRouter();
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [groups, setGroups] = useState<Group[]>([]);
  const [loadingGroups, setLoadingGroups] = useState(true);

  useEffect(() => {
    const loadGroups = async () => {
      const fetchedGroups = await fetchUserGroups();
      setGroups(fetchedGroups);
      setLoadingGroups(false);
    };
    loadGroups();
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold font-inter">
        <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
          Dashboard Overview
        </span>
      </h1>


      <Card className="p-6 shadow-lg bg-white/60 backdrop-blur-md border-0">
        <CardContent className="bg-transparent flex flex-col items-center justify-between p-0 md:flex-row">
          <div className="mb-4 text-center md:mb-0 md:text-left">
            <h2 className="text-2xl font-bold">Ready for Momentum?</h2>
            <p className="text-muted-foreground">
              Process your latest meeting notes instantly.
            </p>
          </div>

          <Button
            onClick={() => setShowMeetingModal(true)}
            className="rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Process New Notes
          </Button>
        </CardContent>
      </Card>

      {/* Meeting Modal */}
      <NewMeetingModal
        isOpen={showMeetingModal}
        onClose={() => setShowMeetingModal(false)}
        groups={groups}
      />

      <div className="space-y-6">
        <Card className="p-4 bg-white/60 backdrop-blur-md shadow-lg border-0">
          <CardHeader className="p-0 mb-2 bg-transparent">
            <div className="flex justify-between items-center">
              <CardTitle className="text-2xl font-bold">
                High Priority Tasks
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/tasks")}
              >
                View All
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0 bg-transparent">
            <p className="text-muted-foreground text-sm">
              List top 3 tasks from all groups here.
            </p>
          </CardContent>
        </Card>

        <Card className="p-4 bg-white/60 backdrop-blur-md shadow-lg border-0">
          <CardHeader className="p-0 mb-2 bg-transparent">
            <div className="flex justify-between items-center">
              <CardTitle className="text-2xl font-bold">
                Recent Meetings
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/tasks")}
              >
                View All
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0 bg-transparent">
            <p className="text-muted-foreground text-sm">
              Carousel of last 3 processed meetings.
            </p>
          </CardContent>
        </Card>

        <Card className="p-4 bg-white/60 backdrop-blur-md shadow-lg border-0">
          <CardHeader className="p-0 mb-2 bg-transparent">
            <div className="flex justify-between items-center">
              <CardTitle className="text-2xl font-bold">
                My Role Snapshot
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/tasks")}
              >
                View All
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0 bg-transparent">
            <p className="text-muted-foreground text-sm">
              Tasks assigned to me this week.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}