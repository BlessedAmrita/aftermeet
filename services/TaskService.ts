import { db, auth } from "@/firebase/firebase";
import { collection, query, where, getDocs, getDoc, doc, updateDoc } from "firebase/firestore";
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

// Helper to get group names by ID
async function fetchGroupNames(groupIds: string[]) {
  const names: Record<string, string> = {};
  const promises = groupIds.map(async (id) => {
    const groupRef = doc(db, "groups", id);
    const snap = await getDoc(groupRef);
    if (snap.exists()) {
      names[id] = snap.data().name || `Group-${id.substring(0, 4)}`;
    } else {
      names[id] = `Group-${id.substring(0, 4)}`;
    }
  });
  await Promise.all(promises);
  return names;
}

// ✅ Fetch tasks assigned to the currently logged-in user
export async function fetchUserTasks(): Promise<Task[]> {
  const user = auth.currentUser;
  if (!user) return [];

  try {
    // ✅ Fetch only tasks owned by the current user
    const tasksQuery = query(collection(db, "tasks"), where("ownerId", "==", user.uid));
    const tasksSnapshot = await getDocs(tasksQuery);

    if (tasksSnapshot.empty) return [];

    // Extract unique groupIds from tasks
    const groupIds = Array.from(
      new Set(tasksSnapshot.docs.map((doc) => doc.data().groupId))
    ).filter(Boolean);

    // ✅ Fetch corresponding group names
    const groupNames = await fetchGroupNames(groupIds);

    // Map tasks and attach group names
    return tasksSnapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      const groupName = groupNames[data.groupId] || "Unknown Group";

      return {
        ...(data as Task),
        id: docSnap.id,
        groups: { name: groupName },
        profiles: { name: `User-${data.ownerId?.substring(0, 4)}` },
      } as Task;
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    toast.error("Failed to load tasks. Check console.");
    return [];
  }
}

// ✅ Update task status (unchanged)
export async function updateTaskStatus(taskId: string, newStatus: string): Promise<boolean> {
  try {
    const taskRef = doc(db, "tasks", taskId);
    await updateDoc(taskRef, { status: newStatus });
    toast.success("Task status updated!");
    return true;
  } catch (error) {
    console.error("Error updating task status:", error);
    toast.error("Failed to update task status.");
    return false;
  }
}
