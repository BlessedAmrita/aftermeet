"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Sparkles, Eye } from "lucide-react";
import { Task } from "@/lib/types";
import { updateTaskStatus, getPriorityColor } from "@/services/TaskService";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/firebase/firebase";
import { getAuth } from "firebase/auth";
import { toast } from "sonner";

interface TaskDetailModalProps {
  selectedTask: Task | null;
  setSelectedTask: (task: Task | null) => void;
  onUpdate: () => void;
}

export default function TaskDetailModal({
  selectedTask,
  setSelectedTask,
  onUpdate,
}: TaskDetailModalProps) {
  const router = useRouter();
  const [userRole, setUserRole] = useState<string>("developer");
  const [updatingSubtask, setUpdatingSubtask] = useState(false);
  const [loadingIdx, setLoadingIdx] = useState<number | null>(null);

  // ✅ Fetch user role
  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        const auth = getAuth();
        const user = auth.currentUser;
        if (!user) return;

        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          if (data.role) setUserRole(data.role);
        }
      } catch (err) {
        console.error("Error fetching user role:", err);
      }
    };
    fetchUserRole();
  }, []);

  // ✅ Handle status change
  const handleStatusChange = async (newStatus: string) => {
    if (!selectedTask) return;
    const success = await updateTaskStatus(selectedTask.id, newStatus);
    if (success) {
      setSelectedTask({ ...selectedTask, status: newStatus as Task["status"] });
      onUpdate();
    }
  };

  // ✅ Toggle subtask completion
  const toggleSubtask = async (index: number) => {
    if (!selectedTask || updatingSubtask) return;
    setUpdatingSubtask(true);
    try {
      const updatedSubtasks = [...(selectedTask.subtasks || [])];
      updatedSubtasks[index].completed = !updatedSubtasks[index].completed;
      const taskRef = doc(db, "tasks", selectedTask.id);
      await updateDoc(taskRef, { subtasks: updatedSubtasks });
      setSelectedTask({ ...selectedTask, subtasks: updatedSubtasks });
      toast.success(
        updatedSubtasks[index].completed ? "Subtask marked complete!" : "Subtask marked incomplete!"
      );
      onUpdate();
    } catch (error) {
      console.error("Error updating subtask:", error);
      toast.error("Failed to update subtask.");
    } finally {
      setUpdatingSubtask(false);
    }
  };

  // ✅ Generate or retrieve AI Plan
  const handleGeneratePlan = async (subtaskText: string, idx: number) => {
    if (!selectedTask) return;

    try {
      setLoadingIdx(idx);
      const taskRef = doc(db, "tasks", selectedTask.id);
      const taskSnap = await getDoc(taskRef);

      // Check if plan already exists
      const existingSubtasks = taskSnap.exists() ? taskSnap.data().subtasks || [] : [];
      if (existingSubtasks[idx]?.aiPlan) {
        toast.info("Plan already exists — opening it!");
        handleViewPlan(subtaskText, existingSubtasks[idx].aiPlan);
        return;
      }

      // Generate plan if not found
      const response = await fetch("/api/draft-generation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskDescription: subtaskText,
          role: userRole,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to generate draft");

      // 🔥 Save to Firestore
      const updatedSubtasks = [...existingSubtasks];
      updatedSubtasks[idx].aiPlan = data.draft;
      await updateDoc(taskRef, { subtasks: updatedSubtasks });

      setSelectedTask({ ...selectedTask, subtasks: updatedSubtasks });
      toast.success("AI plan generated and saved!");
      handleViewPlan(subtaskText, data.draft);
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate AI plan.");
    } finally {
      setLoadingIdx(null);
    }
  };

  // ✅ View plan
  const handleViewPlan = (subtaskText: string, aiPlan: string) => {
    localStorage.setItem(
      "ai_plan",
      JSON.stringify({
        title: subtaskText,
        role: userRole,
        content: aiPlan,
      })
    );
    router.push("/plan");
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
          {/* --- Status Selector --- */}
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
              <SelectContent className="bg-white">
                {["To Do", "Drafting", "In Progress", "Complete"].map((s) => (
                  <SelectItem key={s} value={s} className="text-black">
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* --- Metadata --- */}
          <div className="flex flex-wrap gap-4 text-sm">
            <Badge className={`${priorityColor} border-0 text-white`}>
              {selectedTask.priority}
            </Badge>
            {selectedTask.groups && (
              <span className="text-muted-foreground">Group: {selectedTask.groups.name}</span>
            )}
            <span className="font-medium text-purple-600">Role: {userRole}</span>
          </div>

          {/* --- ✅ AI Subtasks --- */}
          {selectedTask.subtasks?.length > 0 && (
            <div className="space-y-3">
              <Label className="text-base font-semibold text-black">AI-Generated Subtasks</Label>
              <div className="space-y-3">
                {selectedTask.subtasks.map((subtask: any, idx: number) => (
                  <div
                    key={idx}
                    className={`flex flex-col gap-2 rounded-lg border border-gray-200 p-3 ${
                      subtask.completed ? "bg-green-50" : "bg-gray-100"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={subtask.completed}
                        onCheckedChange={() => toggleSubtask(idx)}
                      />
                      <span
                        className={`text-sm ${
                          subtask.completed ? "text-gray-500 line-through" : "text-black"
                        }`}
                      >
                        {subtask.step || subtask}
                      </span>
                    </div>

                    {subtask.aiPlan ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewPlan(subtask.step || subtask, subtask.aiPlan)}
                        className="self-end border border-green-300 text-green-700 hover:bg-green-50"
                      >
                        <Eye className="mr-2 h-4 w-4 text-green-500" />
                        View Plan
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={loadingIdx === idx}
                        onClick={() => handleGeneratePlan(subtask.step || subtask, idx)}
                        className="self-end border border-purple-300 text-purple-700 hover:bg-purple-50"
                      >
                        <Sparkles className="mr-2 h-4 w-4 text-purple-500" />
                        {loadingIdx === idx ? "Generating..." : "AI"}
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
