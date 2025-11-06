"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function DashboardPage() {
  const router = useRouter();

  const [showMeetingModal, setShowMeetingModal] = useState(false);

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold">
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

          <Dialog open={showMeetingModal} onOpenChange={setShowMeetingModal}>
            <DialogTrigger asChild>
              <Button
                className="rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90"
              >
                <Plus className="mr-2 h-4 w-4" />
                Process New Notes
              </Button>
            </DialogTrigger>

           
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-white text-black">
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  <span className="bg-gradient-to-r font-bold from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                    New Meeting Notes
                  </span>
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label htmlFor="title">Meeting Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Q1 Planning Session"
                    className="mt-1 bg-white text-black border"
                  />
                </div>
                <div>
                  <Label htmlFor="group">Select Group</Label>
                  <Select>
                    <SelectTrigger className="mt-1 bg-white text-black border">
                      <SelectValue placeholder="Choose a group" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-black">
                     {/* placeholders as of now */}
                      <SelectItem value="group1">Group 1</SelectItem>
                      <SelectItem value="group2">Group 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="notes">Meeting Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Paste your meeting notes here... The AI will extract tasks, assign owners, and create drafts."
                    className="mt-1 min-h-[200px] bg-white text-black border"
                  />
                </div>
                <Button
                  onClick={() => setShowMeetingModal(false)} 
                  className="w-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90"
                >
                  Process Meeting
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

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