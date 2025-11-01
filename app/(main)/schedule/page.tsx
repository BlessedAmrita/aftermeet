"use client";

import { useEffect, useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format, parseISO } from "date-fns";
import { fetchActiveTasks } from "@/services/ScheduleService";
import CalendarGrid from "@/components/schedule/CalendarGrid";

// Re-using the simplified Task interface from the service
interface ScheduleTask {
  id: string;
  originalTask: string;
  priority: string;
  createdAt: string;
}

// Helper map to quickly identify priority colors (reused from TaskService logic)
const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case "High":
      return "gradient-purple-pink";
    case "Medium":
      return "gradient-yellow-orange";
    case "Low":
      return "gradient-blue-cyan";
    default:
      return "bg-muted";
  }
};

export default function SchedulePage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [tasks, setTasks] = useState<ScheduleTask[]>([]);
  const [loading, setLoading] = useState(true);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    const fetchedTasks = await fetchActiveTasks();
    setTasks(fetchedTasks);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="text-muted-foreground animate-pulse">Loading schedule...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2 text-3xl font-bold">Task Schedule</h1>
        <p className="text-muted-foreground">
          Viewing tasks for {format(currentDate, "MMMM yyyy")}
        </p>
      </div>

      {/* 1. Calendar Grid Component */}
      <CalendarGrid currentDate={currentDate} setCurrentDate={setCurrentDate} tasks={tasks} />

      {/* 2. Active Tasks Section */}
      <div>
        <h2 className="mb-4 text-xl font-semibold">Active Tasks</h2>
        {tasks.length === 0 ? (
          <Card className="glass-card">
            <CardContent className="text-muted-foreground py-12 text-center">
              No active tasks found in your groups.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3">
            {tasks.slice(0, 5).map((task) => (
              <Card key={task.id} className="glass-card">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-foreground line-clamp-2 flex-1">{task.originalTask}</p>
                    <Badge className={`${getPriorityColor(task.priority)} border-0 text-white`}>
                      {task.priority}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mt-2 text-xs">
                    Created: {format(parseISO(task.createdAt), "MMM d, yyyy")}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
