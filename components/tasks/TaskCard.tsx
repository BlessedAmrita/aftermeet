import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"; // 1. Import the Button
import { Task } from "@/lib/types";
import { getPriorityColor } from "@/services/TaskService";

interface TaskCardProps {
  task: Task;
  onSelect: (task: Task) => void;
}

export default function TaskCard({ task, onSelect }: TaskCardProps) {
  const priorityColor = getPriorityColor(task.priority);
  console.log(task);
  return (
    <Card key={task.id} className="border-0 bg-white/60 p-2 shadow-lg backdrop-blur-md">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="line-clamp-2 flex-1 text-lg">{task.originalTask}</CardTitle>
          <Badge className={`${priorityColor} border-0 text-white`}>{task.priority}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex justify-between">
        <div className="text-muted-foreground mb-4 flex items-center gap-4 text-sm">
          <span>{task.groups?.name || "Unknown Group"}</span>
          <span>•</span>
          <span>{task.status}</span>
          {/* {task.profiles && (
            <>
              <span>•</span>
              <span>Assigned: {task.profiles.name}</span>
            </>
          )} */}
        </div>

        <Button
          variant="outline"
          size="sm"
          className="max-w-1/2 rounded-full border-none bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90"
          onClick={() => onSelect(task)}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
