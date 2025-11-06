"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useAuth } from "@/firebase/AuthProvider";
import { Group } from "@/lib/types";

interface NewMeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  groups: Group[];
}

export default function NewMeetingModal({ isOpen, onClose, groups }: NewMeetingModalProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("");
  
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

    setLoading(true);
    try {
      // Get the selected group's members for participants
      const group = groups.find((g) => g.id === selectedGroupId);
      if (!group) throw new Error("Group not found");

      const response = await fetch("/api/process-meeting", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Authorization: `Bearer ${await user?.getIdToken()}`,
        },
        body: JSON.stringify({
          notes,
          groupId: selectedGroupId,
          participants: group.memberUids.map(uid => ({
            name: "Member", // TODO: Get actual member names from profiles
            role: "Member",
            uid
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to process meeting notes");
      }

      const tasks = await response.json();
      toast.success("Meeting notes processed successfully!");
      router.push("/tasks"); // Redirect to tasks page to see results
      onClose();
    } catch (error: any) {
      console.error("Error processing meeting:", error);
      toast.error(error.message || "Failed to process meeting notes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => !loading && onClose()}>
      <DialogContent className="max-h-[80vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Process Meeting Notes</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="group">Select Group</Label>
            <select
              id="group"
              value={selectedGroupId}
              onChange={(e) => setSelectedGroupId(e.target.value)}
              className="bg-background text-foreground w-full rounded-md border px-3 py-2"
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
            <Label htmlFor="notes">Meeting Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Paste your meeting notes here..."
              className="min-h-[200px]"
              required
            />
            <p className="text-muted-foreground text-sm">
              Paste your raw meeting notes. Our AI will extract tasks, assign owners, and generate
              initial drafts.
            </p>
          </div>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-accent hover:bg-accent/80"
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