"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useAuth } from "@/firebase/AuthProvider";
import { Group } from "@/lib/types";
import { db } from "@/firebase/firebase";
import { collection, getDocs, query, where, addDoc, writeBatch, doc } from "firebase/firestore";

interface NewMeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  groups: Group[];
}

interface UserProfile {
  uid: string;
  name: string;
  role: string;
  email?: string;
}

export default function NewMeetingModal({ isOpen, onClose, groups }: NewMeetingModalProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState("");
  const [meetingTitle, setMeetingTitle] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [userProfiles, setUserProfiles] = useState<Record<string, UserProfile>>({});

  // Fetch user profiles when group is selected
  useEffect(() => {
    const fetchUserProfiles = async () => {
      if (!selectedGroupId) return;

      const group = groups.find((g) => g.id === selectedGroupId);
      if (!group || !group.memberUids.length) return;

      try {
        // Fetch user profiles for all group members
        const userQueries = group.memberUids.map((uid) =>
          getDocs(query(collection(db, "users"), where("uid", "==", uid)))
        );

        const userSnapshots = await Promise.all(userQueries);
        const profiles: Record<string, UserProfile> = {};

        userSnapshots.forEach((snapshot) => {
          snapshot.docs.forEach((doc) => {
            const data = doc.data();
            profiles[data.uid] = {
              uid: data.uid,
              name: data.name || "Unknown",
              role: data.role || "Member",
              email: data.email,
            };
          });
        });

        setUserProfiles(profiles);
      } catch (error) {
        console.error("Error fetching user profiles:", error);
        // Continue with empty profiles - will use fallbacks
      }
    };

    fetchUserProfiles();
  }, [selectedGroupId, groups]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes.trim()) {
      toast.error("Please enter meeting notes");
      return;
    }
    if (!selectedGroupId) {
      toast.error("Please select a group");
      return;
    }
    if (!user) {
      toast.error("You must be logged in to process meetings");
      return;
    }

    setLoading(true);
    try {
      // Get the selected group's members for participants
      const group = groups.find((g) => g.id === selectedGroupId);
      if (!group) throw new Error("Group not found");

      // Build participants array with real user data
      const participants = group.memberUids.map((uid) => {
        const profile = userProfiles[uid];
        return {
          name: profile?.name || "Unknown Member",
          role: profile?.role || "Member",
          uid: uid,
        };
      });

      const response = await fetch("/api/process-meeting", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          notes,
          groupId: selectedGroupId,
          meetingTitle: meetingTitle || undefined,
          participants,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to process meeting notes");
      }

      const result = await response.json();

      if (!result.success || !result.tasks) {
        throw new Error("Invalid response from server");
      }

      // Create meeting document first
      let meetingId = result.meetingId;
      if (!meetingId) {
        const meetingRef = await addDoc(collection(db, "meetings"), {
          userId: user.uid,
          groupId: selectedGroupId,
          title: result.meetingTitle || "Untitled Meeting",
          date: new Date(),
          rawNotes: result.rawNotes || notes,
          source: "Manual Input",
          createdAt: new Date().toISOString(),
        });
        meetingId = meetingRef.id;
      }

      // Save tasks to Firestore using batch write
      const batch = writeBatch(db);
      const taskRefs = [];

      for (const taskData of result.tasks) {
        const taskRef = doc(collection(db, "tasks"));
        taskRefs.push(taskRef);

        batch.set(taskRef, {
          ...taskData,
          meetingId: meetingId,
        });
      }

      await batch.commit();

      toast.success(`Successfully created ${result.tasks.length} task(s)!`);
      router.push("/tasks"); // Redirect to tasks page to see results
      onClose();
      // Reset form
      setNotes("");
      setMeetingTitle("");
      setSelectedGroupId("");
    } catch (error: any) {
      console.error("Error processing meeting:", error);
      toast.error(error.message || "Failed to process meeting notes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => !loading && onClose()}>
      <DialogContent className="max-h-[80vh] max-w-2xl overflow-y-auto border-gray-200 bg-white text-black">
        <DialogHeader>
          <DialogTitle className="bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-2xl font-bold text-transparent">
            Process Meeting Notes
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-black">
              Meeting Title (Optional)
            </Label>
            <Input
              id="title"
              value={meetingTitle}
              onChange={(e) => setMeetingTitle(e.target.value)}
              placeholder="e.g., Q1 Planning Session"
              className="border-gray-300 bg-white text-black"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="group" className="text-black">
              Select Group
            </Label>
            <select
              id="group"
              value={selectedGroupId}
              onChange={(e) => setSelectedGroupId(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-black focus:ring-2 focus:ring-purple-500 focus:outline-none"
              required
            >
              <option value="">Select a group...</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-black">
              Meeting Notes
            </Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Paste your meeting notes here..."
              className="min-h-[200px] border-gray-300 bg-white text-black"
              required
            />
            <p className="text-sm text-gray-600">
              Paste your raw meeting notes. Our AI will extract tasks, assign owners, and generate
              initial drafts.
            </p>
          </div>

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90"
              disabled={loading}
            >
              {loading ? "Processing..." : "Process Notes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
