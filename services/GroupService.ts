import { db, auth } from "@/firebase/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  arrayUnion,
} from "firebase/firestore";
import { toast } from "sonner";
import { Group } from "@/lib/types";

// Function to generate a simple unique ID for invitations
const generateInviteCode = () => Math.random().toString(36).substring(2, 8).toUpperCase();

// Fetches all groups the current user is a member of.
// In Firestore, group membership is stored *on the Group document* itself.

export async function fetchUserGroups(): Promise<Group[]> {
  const user = auth.currentUser;
  if (!user) {
    toast.error("Authentication required to load groups.");
    return [];
  }

  try {
    // Query groups where the user's UID is in the memberUids array
    const groupsQuery = query(
      collection(db, "groups"),
      where("memberUids", "array-contains", user.uid)
    );

    const snapshot = await getDocs(groupsQuery);

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Group[];
  } catch (error) {
    console.error("Error fetching groups:", error);
    toast.error("Failed to load groups. Check console.");
    return [];
  }
}

// Creates a new group and adds the creator as the first member and admin.

export async function createNewGroup(name: string): Promise<Group | null> {
  const user = auth.currentUser;
  if (!user) {
    toast.error("Authentication required to create a group.");
    return null;
  }

  try {
    const newGroupData: Omit<Group, "id"> = {
      name: name,
      adminUid: user.uid,
      inviteCode: generateInviteCode(),
      memberUids: [user.uid],
    };

    // 1. Create the Group document in Firestore (auto-generates the ID)
    const groupRef = await addDoc(collection(db, "groups"), newGroupData);

    toast.success(`Group "${name}" created successfully!`);

    return {
      id: groupRef.id,
      ...newGroupData,
    } as Group;
  } catch (error) {
    console.error("Error creating group:", error);
    toast.error("Failed to create group. Check console.");
    return null;
  }
}

// Joins an existing group using the invite code.

export async function joinGroupByCode(code: string): Promise<Group | null> {
  const user = auth.currentUser;
  if (!user) {
    toast.error("Authentication required to join a group.");
    return null;
  }

  try {
    // 1. Find the Group document by inviteCode
    const groupQuery = query(collection(db, "groups"), where("inviteCode", "==", code.trim()));

    const snapshot = await getDocs(groupQuery);

    if (snapshot.empty) {
      toast.error("Invalid invite code or group not found.");
      return null;
    }

    const groupDoc = snapshot.docs[0];
    const group = { id: groupDoc.id, ...groupDoc.data() } as Group;

    // 2. Check if user is already a member
    if (group.memberUids.includes(user.uid)) {
      toast.error("You're already a member of this group.");
      return group;
    }

    // 3. Add user to the group's memberUids array
    await updateDoc(groupDoc.ref, {
      memberUids: arrayUnion(user.uid),
    });

    toast.success(`Joined group "${group.name}" successfully!`);
    return group;
  } catch (error: any) {
    console.error("Error joining group:", error);
    // Log more details about the error
    if (error.code) {
      console.error("Firestore error code:", error.code);
      console.error("Firestore error message:", error.message);
    }
    // Provide more specific error messages
    if (error.code === "permission-denied") {
      toast.error("Permission denied. Check Firestore rules.");
    } else if (error.code === "not-found") {
      toast.error("Group not found.");
    } else {
      toast.error(`Failed to join group: ${error.message || "Unknown error"}`);
    }
    return null;
  }
}
