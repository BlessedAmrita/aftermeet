// --- USER & AUTH ---
export interface User {
  uid: string;
  email: string;
  name: string;
  role: "Developer" | "Designer" | "Product Manager" | "Other";
  // Stores context for the AI assignment logic
  pastTasks: { taskId: string; role: string; completed: boolean }[];
}

// --- COLLABORATION ---
export interface Group {
  id: string; // Firestore Document ID
  name: string;
  memberUids: string[]; // Array of User.uid
  adminUid: string;
  inviteCode: string;
}

// --- MEETING INPUT ---
export interface Meeting {
  id: string; // Firestore Document ID
  userId: string; // User who uploaded/created the meeting
  groupId: string; // Linked Group/Room
  title: string;
  date: Date; // Timestamp
  rawNotes: string; // User-input or integrated source text
  source: "Manual Input" | "Slack" | "Zoom" | "Google Meet";
}

// --- CORE ACTION ITEM ---
export interface Task {
  id: string; // Firestore Document ID
  meetingId: string; // Link back to the source meeting
  groupId: string;
  originalTask: string;
  ownerId: string; // AI-assigned User.uid
  groups?: {
    name?: string;
  };
  profiles?: {
    name?: string;
    uid?: string;
    role?: string;
  } | null;

  // AI-Generated Outputs
  priority: "High" | "Medium" | "Low";
  status: "To Do" | "Drafting" | "In Progress" | "Complete";

  // Auto-Subtask Generation
  subtasks: {
    step: string;
    completed: boolean;
  }[];

  // First Draft Generation
  starterDraft: string; // Contains starter code, template text, or outlines
}
