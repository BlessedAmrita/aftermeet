import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Task } from "@/lib/types";
import { getPriorityColor } from "@/services/TaskService";

interface TaskCardProps {
  task: Task;
  onSelect: (task: Task) => void;
}

export default function TaskCard({ task, onSelect }: TaskCardProps) {
  const priorityColor = getPriorityColor(task.priority);

  return (
    <Card
      key={task.id}
      className="glass-card hover:border-primary/50 cursor-pointer transition-all"
      onClick={() => onSelect(task)}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="line-clamp-2 flex-1 text-lg">{task.originalTask}</CardTitle>
          <Badge className={`${priorityColor} border-0 text-white`}>{task.priority}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-muted-foreground flex items-center gap-4 text-sm">
          <span>{task.groups?.name || "Unknown Group"}</span>
          <span>•</span>
          <span>{task.status}</span>
          {task.profiles && (
            <>
              <span>•</span>
              <span>Assigned: {task.profiles.name}</span>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
