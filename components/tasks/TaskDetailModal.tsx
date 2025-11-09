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
import { Label } from "@/components/ui/label";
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
      <DialogContent className="max-h-[80vh] max-w-3xl overflow-y-auto border-gray-200 bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-black">
            {selectedTask.originalTask}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="status" className="text-black">
              Status
            </Label>
            <Select value={selectedTask.status} onValueChange={handleStatusChange}>
              <SelectTrigger
                id="status"
                className="w-full border border-gray-300 bg-white text-black focus:ring-2 focus:ring-purple-500"
              >
                <SelectValue />
              </SelectTrigger>
              {/* HERE IS THE FIX: Added 'bg-white' to the SelectContent
               */}
              <SelectContent className="bg-white">
                <SelectItem className="text-black" value="To Do">
                  To Do
                </SelectItem>
                <SelectItem className="text-black" value="Drafting">
                  Drafting
                </SelectItem>
                <SelectItem className="text-black" value="In Progress">
                  In Progress
                </SelectItem>
                <SelectItem className="text-black" value="Complete">
                  Complete
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Metadata */}
          <div className="flex flex-wrap gap-4 text-sm">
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

          {/* AI-Generated Subtasks */}
          {selectedTask.subtasks && selectedTask.subtasks.length > 0 && (
            <div className="space-y-2">
              <Label className="text-base font-semibold text-black">AI-Generated Subtasks</Label>
              <div className="space-y-2">
                {selectedTask.subtasks.map((subtask: any, idx: number) => (
                  <div key={idx} className="flex items-start gap-2 rounded-lg bg-gray-100 p-3">
                    <Circle className="mt-0.5 h-4 w-4 flex-shrink-0 text-gray-500" />
                    <span className="text-sm text-black">{subtask.step || subtask}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI-Generated Starter Draft */}
          {selectedTask.starterDraft && (
            <div className="space-y-2">
              <Label className="text-base font-semibold text-black">
                AI-Generated Starter Draft
              </Label>
              <div className="rounded-lg bg-gray-100 p-4">
                <pre className="font-mono text-sm whitespace-pre-wrap text-black">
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
