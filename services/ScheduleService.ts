import { db, auth } from "@/firebase/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { toast } from "sonner";
// import { Task } from '@/lib/types';

// Simplified Task interface for schedule view
interface ScheduleTask {
  id: string;
  originalTask: string;
  priority: string;
  createdAt: string;
}

// Fetches all active tasks belonging to groups the current user is a member of.

export async function fetchActiveTasks(): Promise<ScheduleTask[]> {
  const user = auth.currentUser;
  if (!user) return [];

  try {
    // 1. Get user's group IDs
    const groupQuery = query(
      collection(db, "groups"),
      where("memberUids", "array-contains", user.uid)
    );
    const groupSnapshot = await getDocs(groupQuery);
    const groupIds = groupSnapshot.docs.map((doc) => doc.id);

    if (groupIds.length === 0) return [];

    // 2. Load non-completed tasks for all found group IDs
    const tasksQuery = query(
      collection(db, "tasks"),
      where("groupId", "in", groupIds),
      where("status", "!=", "Complete")
    );

    const tasksSnapshot = await getDocs(tasksQuery);

    // 3. Map to the simplified ScheduleTask format
    return tasksSnapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        originalTask: data.originalTask,
        priority: data.priority,
        createdAt: data.createdAt,
      } as ScheduleTask;
    });
  } catch (error) {
    console.error("Error fetching schedule tasks:", error);
    toast.error("Failed to load schedule tasks. Check console.");
    return [];
  }
}
