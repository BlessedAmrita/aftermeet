"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Group } from "@/lib/types";

interface GroupCardProps {
  group: Group;
  copiedId: string | null;
  setCopiedId: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function GroupCard({ group, copiedId, setCopiedId }: GroupCardProps) {
  const router = useRouter();

  const handleCopyInviteCode = (code: string, groupId: string) => {
    // Use document.execCommand('copy') as a fallback if clipboard.writeText fails
    const textArea = document.createElement("textarea");
    textArea.value = code;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);

    setCopiedId(groupId);
    toast.success("Invite code copied!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <Card
      key={group.id}
      className="glass-card hover:border-primary/50 cursor-pointer transition-all"
      onClick={() => router.push(`/groups/${group.id}`)}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {/* Use color gradients for visual distinction */}
          <div className="gradient-blue-cyan h-3 w-3 rounded-full" />
          {group.name}
        </CardTitle>
        <CardDescription>Click to view details</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2">
          <code className="bg-muted flex-1 rounded px-2 py-1 text-xs select-text">
            {group.inviteCode}
          </code>
          <Button
            size="icon"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation(); // Prevent navigation when copying
              handleCopyInviteCode(group.inviteCode, group.id);
            }}
            className="h-8 w-8"
          >
            {copiedId === group.id ? (
              <Check className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
