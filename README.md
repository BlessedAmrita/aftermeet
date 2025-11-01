# AfterMeet 🎯

**Transforming Meetings into Momentum. Built with Next.js, Firebase, and Tailwind CSS.**

AfterMeet is an AI-powered tool that solves post-meeting paralysis by instantly converting unstructured notes into structured, actionable tasks, complete with subtasks, ownership assignment, and initial drafts.

## ✨ Core Features

- **AI Auto-Generation:** Creates subtasks, assigns owners, and generates starter drafts from raw meeting notes.
- **Groups & Rooms:** Collaborative spaces for team-based project organization.
- **Dark Mode First:** Sleek, modern design using Tailwind CSS with vibrant gradients and a Soft UI aesthetic.
- **Full-Stack:** Next.js (App Router) frontend with Firebase (Firestore, Auth) backend.

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v18+)
- npm
- A **Firebase Project** with Firestore and Authentication enabled.

### Setup

1.  **Clone & Install:**

    ```bash
    git clone [https://github.com/blessedamrita/aftermeet-app.git](https://github.com/blessedamrita/aftermeet-app.git)
    cd aftermeet-app
    npm install
    ```

2.  **Environment Variables:**
    Create a file named **`.env.local`** and add your Firebase configuration details:

    ```env
    # .env.local
    NEXT_PUBLIC_FIREBASE_API_KEY="..."
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="..."
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="..."
    # ... and any other required Firebase keys
    ```

3.  **Run Dev Server:**
    ```bash
    npm run dev
    ```

---

## 📁 Key Folders

| Folder                | Description                                                          |
| :-------------------- | :------------------------------------------------------------------- |
| `app/`                | Next.js App Router for routing and page structure.                   |
| `components/`         | Reusable UI components (buttons, cards, navigation).                 |
| `lib/`                | Utility functions, Firebase configuration, and **TypeScript types**. |
| `firebase/functions/` | Code for Firebase Cloud Functions (where the AI logic resides).      |

---

## 🤝 Contributing

We welcome contributions! Please check the issues tab or submit a Pull Request.
