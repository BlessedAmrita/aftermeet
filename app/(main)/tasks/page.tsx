"use client";

import { useEffect, useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fetchUserTasks } from "@/services/TaskService";
import TaskCard from "@/components/tasks/TaskCard";
import TaskDetailModal from "@/components/tasks/TaskDetailModal";
import { Task } from "@/lib/types";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { app } from "@/firebase/firebase";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  // ✅ Listen to auth state
  useEffect(() => {
    const auth = getAuth(app);
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUserId(user ? user.uid : null);
    });
    return () => unsubscribe();
  }, []);

  // ✅ Load only tasks belonging to the current user
  const loadTasks = useCallback(async () => {
    if (!currentUserId) return;
    setLoading(true);

    const fetchedTasks = await fetchUserTasks(currentUserId);

    // Sort by priority
    fetchedTasks.sort((a, b) => {
      const priorityOrder: { [key: string]: number } = {
        High: 3,
        Medium: 2,
        Low: 1,
      };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });

    setTasks(fetchedTasks);
    setLoading(false);
  }, [currentUserId]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // ✅ Filter by selected status/priority
  const filteredTasks = tasks.filter((task) => {
    if (filterStatus !== "all" && task.status !== filterStatus) return false;
    if (filterPriority !== "all" && task.priority !== filterPriority) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="text-muted-foreground animate-pulse">Loading tasks...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-4 text-4xl font-bold">
          <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
            Tasks
          </span>
        </h1>

        <div className="mb-6 flex gap-3">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[180px] border bg-white text-black">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent className="bg-white text-black">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="To Do">To Do</SelectItem>
              <SelectItem value="Drafting">Drafting</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Complete">Complete</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-[180px] border bg-white text-black">
              <SelectValue placeholder="Filter by priority" />
            </SelectTrigger>
            <SelectContent className="bg-white text-black">
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <Card className="border-0 bg-white/60 shadow-lg backdrop-blur-md">
          <CardContent className="text-muted-foreground bg-transparent py-16 text-center">
            No tasks found. Process some meeting notes to get started!
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} onSelect={setSelectedTask} />
          ))}
        </div>
      )}

      <TaskDetailModal
        selectedTask={selectedTask}
        setSelectedTask={setSelectedTask}
        onUpdate={loadTasks}
      />
    </div>
  );
}
