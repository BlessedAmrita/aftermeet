"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Users, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase/firebase";
import { useAuth } from "@/firebase/AuthProvider";
import { Group } from "@/lib/types";
import NewMeetingModal from "@/components/meetings/NewMeetingModal";

export default function GroupDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const groupId = params.id as string;
  
  const [group, setGroup] = useState<Group | null>(null);
  const [loading, setLoading] = useState(true);
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const loadGroup = async () => {
      if (!groupId) return;

      try {
        const groupDoc = await getDoc(doc(db, "groups", groupId));
        
        if (!groupDoc.exists()) {
          toast.error("Group not found");
          router.push("/groups");
          return;
        }

        const groupData = {
          id: groupDoc.id,
          ...groupDoc.data(),
        } as Group;

        setGroup(groupData);
      } catch (error) {
        console.error("Error loading group:", error);
        toast.error("Failed to load group");
        router.push("/groups");
      } finally {
        setLoading(false);
      }
    };

    loadGroup();
  }, [groupId, router]);

  const handleCopyInviteCode = () => {
    if (!group) return;
    
    navigator.clipboard.writeText(group.inviteCode);
    setCopiedCode(true);
    toast.success("Invite code copied!");
    setTimeout(() => setCopiedCode(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="text-muted-foreground animate-pulse">Loading group...</div>
      </div>
    );
  }

  if (!group) {
    return null;
  }

  const isMember = user && group.memberUids.includes(user.uid);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.push("/groups")}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-4xl font-bold">
          <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
            {group.name}
          </span>
        </h1>
      </div>

      {/* Group Info Card */}
      <Card className="bg-white/60 backdrop-blur-md shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Group Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Invite Code */}
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              Invite Code
            </label>
            <div className="flex items-center gap-2">
              <code className="bg-muted flex-1 rounded px-3 py-2 text-sm font-mono select-text">
                {group.inviteCode}
              </code>
              <Button
                size="icon"
                variant="outline"
                onClick={handleCopyInviteCode}
              >
                {copiedCode ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Members Count */}
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              Members
            </label>
            <p className="text-lg font-semibold">{group.memberUids.length} member(s)</p>
          </div>

          {/* Action Buttons */}
          {isMember && (
            <div className="pt-4 flex justify-center">
              <Button
                onClick={() => setShowMeetingModal(true)}
                className="max-w-1/2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90"
              >
                Process New Meeting Notes
              </Button>
            </div>
          )}

          {!isMember && (
            <div className="pt-4">
              <p className="text-muted-foreground text-sm mb-2">
                You need to join this group to process meetings
              </p>
              <Button
                variant="outline"
                onClick={() => router.push("/groups")}
              >
                Go to Groups
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Meeting Modal */}
      {isMember && (
        <NewMeetingModal
          isOpen={showMeetingModal}
          onClose={() => setShowMeetingModal(false)}
          groups={[group]}
        />
      )}
    </div>
  );
}

