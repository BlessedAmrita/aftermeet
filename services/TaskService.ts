import { db, auth } from "@/firebase/firebase";
import { collection, query, where, getDocs, doc, updateDoc } from "firebase/firestore";
import { toast } from "sonner";
import { Task } from "@/lib/types";

// Helper map to quickly identify priority colors (can be moved to utils)
export const getPriorityColor = (priority: string): string => {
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

// Firestore requires separate lookups for related data, unlike Supabase joins.
// For simplicity, we are fetching groups based on user membership and then querying tasks.

// Fetches all tasks belonging to groups the current user is a member of.
export async function fetchUserTasks(): Promise<Task[]> {
  const user = auth.currentUser;
  if (!user) return [];

  try {
    // 1. Get user's groups (by checking where memberUids contains the user's UID)
    const groupQuery = query(
      collection(db, "Groups"),
      where("memberUids", "array-contains", user.uid)
    );
    const groupSnapshot = await getDocs(groupQuery);
    const groupIds = groupSnapshot.docs.map((doc) => doc.id);

    if (groupIds.length === 0) return [];

    // 2. Load tasks for all found group IDs
    // FIXME: Firestore `where("groupId", "in", groupIds)` is limited to 10 group IDs.
    const tasksQuery = query(
      collection(db, "Tasks"),
      where("groupId", "in", groupIds)
      // without complex indexing. We will sort in the UI.
    );

    const tasksSnapshot = await getDocs(tasksQuery);

    return tasksSnapshot.docs.map((doc) => {
      // Get the core document data
      const data = doc.data();

      // FIXME: Use optional chaining and cast to unknown first to satisfy TypeScript.
      return {
        ...(data as Task),
        id: doc.id,
        groups: { name: `Group-${data.groupId?.substring(0, 4)}` },
        profiles: { name: `User-${data.ownerId?.substring(0, 4)}` },
      } as unknown as Task;
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    toast.error("Failed to load tasks. Check console.");
    return [];
  }
}

// Updates the status of a specific task.
export async function updateTaskStatus(taskId: string, newStatus: string): Promise<boolean> {
  try {
    const taskRef = doc(db, "Tasks", taskId);
    await updateDoc(taskRef, { status: newStatus });
    toast.success("Task status updated!");
    return true;
  } catch (error) {
    console.error("Error updating task status:", error);
    toast.error("Failed to update task status.");
    return false;
  }
}
