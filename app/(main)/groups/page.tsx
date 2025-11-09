"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Users } from "lucide-react";
import { toast } from "sonner";
import {
  fetchUserGroups,
  createNewGroup,
  joinGroupByCode,
} from "@/services/GroupService";
import GroupCard from "@/components/groups/GroupCard";
import { Group } from "@/lib/types";

export default function GroupsPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const fetchedGroups = await fetchUserGroups();
      setGroups(fetchedGroups);
      setLoading(false);
    };
    load();
  }, []);

  const handleCreateGroup = async () => {
    if (!newGroupName.trim()) {
      toast.error("Please enter a group name");
      return;
    }

    const newGroup = await createNewGroup(newGroupName);
    if (newGroup) {
      setShowCreateModal(false);
      setNewGroupName("");
      setGroups((prev) => [...prev, newGroup]);
    }
  };

  const handleJoinGroup = async () => {
    if (!joinCode.trim()) {
      toast.error("Please enter an invite code");
      return;
    }

    try {
      const joinedGroup = await joinGroupByCode(joinCode);
      if (joinedGroup) {
        setShowJoinModal(false);
        setJoinCode("");
        // Refresh the groups list to ensure it's up to date
        const fetchedGroups = await fetchUserGroups();
        setGroups(fetchedGroups);
      }
    } catch (error) {
      console.error("Error joining group:", error);
      // Error is already handled in joinGroupByCode with toast
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="text-muted-foreground animate-pulse">Loading groups...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold">
          <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
            Groups
          </span>
        </h1>
        <div className="hidden gap-2 md:flex">
          <Dialog open={showJoinModal} onOpenChange={setShowJoinModal}>
            <DialogTrigger asChild>
              <Button variant="outline">Join Group</Button>
            </DialogTrigger>
            <DialogContent className="max-w-l max-h-[80vh] overflow-y-auto bg-white text-black">
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  <span className="bg-gradient-to-r font-bold from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                    Join a Group
                  </span>
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label htmlFor="invite-code">Invite Code</Label>
                  <Input
                    id="invite-code"
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value)}
                    placeholder="Enter invite code"
                    className="mt-1"
                  />
                </div>
                <Button
                  onClick={handleJoinGroup}
                  className="w-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90"
                >
                  Join Group
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
            <DialogTrigger asChild>
              <Button className="rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90">
                <Plus className="mr-2 h-4 w-4" />
                Create Group
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-l max-h-[80vh] overflow-y-auto bg-white text-black">
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  <span className="bg-gradient-to-r font-bold from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                    Create New Group
                  </span>
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label htmlFor="group-name">Group Name</Label>
                  <Input
                    id="group-name"
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                    placeholder="e.g., Project Alpha Team"
                    className="mt-1"
                  />
                </div>

                <Button
                  onClick={handleCreateGroup}
                  className="w-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90"
                >
                  Create Group
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* group list rendering */}
      {groups.length === 0 ? (

        <Card className="bg-white/60 backdrop-blur-md shadow-lg border-0">

          <CardContent className="bg-transparent py-16 text-center">
            <Users className="text-muted-foreground mx-auto mb-4 h-16 w-16 opacity-50" />
            <h3 className="mb-2 text-xl font-bold">No groups yet</h3>
            <p className="text-muted-foreground mb-6">
              Create a group or join one with an invite code
            </p>
            <div className="flex justify-center gap-3">
              <Button onClick={() => setShowJoinModal(true)} variant="outline">
                Join Group
              </Button>

              <Button
                onClick={() => setShowCreateModal(true)}
                className="rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90"
              >
                Create Group
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <GroupCard
              key={group.id}
              group={group}
              copiedId={copiedId}
              setCopiedId={setCopiedId}
            />
          ))}
        </div>
      )}
    </div>
  );
}