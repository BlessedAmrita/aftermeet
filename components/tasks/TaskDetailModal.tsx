import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Circle } from "lucide-react";
import { Task } from "@/lib/types";
import { updateTaskStatus, getPriorityColor } from "@/services/TaskService";

interface TaskDetailModalProps {
  selectedTask: Task | null;
  setSelectedTask: (task: Task | null) => void;
  onUpdate: () => void; // Function to re-fetch tasks after update
}

export default function TaskDetailModal({
  selectedTask,
  setSelectedTask,
  onUpdate,
}: TaskDetailModalProps) {
  const handleStatusChange = async (newStatus: string) => {
    if (!selectedTask) return;

    const success = await updateTaskStatus(selectedTask.id, newStatus);

    if (success) {
      // Update local state optimistically
      setSelectedTask({
        ...selectedTask,
        status: newStatus as "To Do" | "Drafting" | "In Progress" | "Complete",
      });

      onUpdate(); // Trigger a full list reload
    }
  };

  if (!selectedTask) return null;

  const priorityColor = getPriorityColor(selectedTask.priority);

  return (
    <Dialog open={!!selectedTask} onOpenChange={(open) => !open && setSelectedTask(null)}>
      <DialogContent className="max-h-[80vh] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="pr-8 text-xl">{selectedTask.originalTask}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Status Update */}
          <div>
            <label className="mb-2 block text-sm font-medium">Status</label>
            <Select value={selectedTask.status} onValueChange={handleStatusChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="To Do">To Do</SelectItem>
                <SelectItem value="Drafting">Drafting</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Complete">Complete</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Metadata */}
          <div className="flex gap-4 text-sm">
            <Badge className={`${priorityColor} border-0 text-white`}>
              {selectedTask.priority}
            </Badge>
            <span className="text-muted-foreground">
              {selectedTask.groups?.name || "Unknown Group"}
            </span>
            {selectedTask.profiles && (
              <span className="text-muted-foreground">Assigned: {selectedTask.profiles.name}</span>
            )}
          </div>

          {/* Subtasks */}
          {selectedTask.subtasks && selectedTask.subtasks.length > 0 && (
            <div>
              <h3 className="mb-3 font-semibold">AI-Generated Subtasks</h3>
              <div className="space-y-2">
                {/* NOTE: The original subtasks list was just strings. If they were objects, we'd use the boolean property for CheckCircle2. */}
                {selectedTask.subtasks.map((subtask: any, idx: number) => (
                  <div key={idx} className="bg-muted/50 flex items-start gap-2 rounded-lg p-2">
                    {/* Assuming subtask is an object { step: string, completed: boolean } */}
                    <Circle className="text-muted-foreground mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">{subtask.step || subtask}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Starter Draft */}
          {selectedTask.starterDraft && (
            <div>
              <h3 className="mb-3 font-semibold">AI-Generated Starter Draft</h3>
              <div className="bg-muted/50 rounded-lg p-4">
                <pre className="font-mono text-sm whitespace-pre-wrap">
                  {selectedTask.starterDraft}
                </pre>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
