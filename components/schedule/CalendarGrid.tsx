"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  parseISO,
  addMonths,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Re-using the simplified Task interface
interface ScheduleTask {
  id: string;
  originalTask: string;
  priority: string;
  createdAt: string;
}

interface CalendarGridProps {
  currentDate: Date;
  setCurrentDate: React.Dispatch<React.SetStateAction<Date>>;
  tasks: ScheduleTask[];
}

export default function CalendarGrid({ currentDate, setCurrentDate, tasks }: CalendarGridProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  // Create an array of all days in the current month's view
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const previousMonth = () => {
    setCurrentDate(addMonths(currentDate, -1));
  };

  const nextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const getTasksForDay = (day: Date) => {
    return tasks.filter((task) =>
      // Note: We use parseISO to convert the Firestore timestamp string back to a Date object
      isSameDay(parseISO(task.createdAt), day)
    );
  };

  return (
    <Card className="glass-card">
      <CardContent className="p-6">
        {/* Calendar Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">{format(currentDate, "MMMM yyyy")}</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={previousMonth} className="h-8 w-8">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={nextMonth} className="h-8 w-8">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="mb-2 grid grid-cols-7 gap-2">
          {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => (
            <div key={day} className="text-muted-foreground py-2 text-center text-xs font-semibold">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {/* Empty cells for days before month starts */}
          {Array.from({ length: monthStart.getDay() }).map((_, idx) => (
            <div key={`empty-${idx}`} className="aspect-square" />
          ))}

          {/* Days of the month */}
          {daysInMonth.map((day) => {
            const dayTasks = getTasksForDay(day);
            const hasTasks = dayTasks.length > 0;
            const isToday = isSameDay(day, new Date());

            return (
              <div
                key={day.toString()}
                // Added padding-2 for touch targets
                className={`aspect-square rounded-lg border p-2 transition-all ${isToday ? "border-primary bg-primary/5" : "border-border"} ${hasTasks ? "hover:border-primary/50 cursor-pointer" : ""} `}
              >
                <div className="flex h-full flex-col">
                  <span
                    className={`text-sm font-medium ${
                      isToday ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {format(day, "d")}
                  </span>
                  {hasTasks && (
                    <div className="flex flex-1 items-center justify-center">
                      {/* Task indicator dot */}
                      <div className="gradient-purple-pink h-2 w-2 rounded-full" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
