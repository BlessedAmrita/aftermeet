# AfterMeet 🎯

<!-- ALL-CONTRIBUTORS-BADGE:START - Do not remove or modify this section -->

[![All Contributors](https://img.shields.io/badge/all_contributors-1-orange.svg?style=flat-square)](#contributors-)

<!-- ALL-CONTRIBUTORS-BADGE:END -->

[](https://opensource.org/licenses/MIT)
[](https://nextjs.org/)
[](https://firebase.google.com/)
[](https://tailwindcss.com/)

**Transforming Meetings into Momentum.**
<br>

AfterMeet is an AI-powered tool that solves post-meeting paralysis by instantly converting unstructured notes into structured, actionable tasks, complete with subtasks, ownership assignment, and initial drafts.

---

## 📋 Table of Contents

- [✨ Core Features](https://www.google.com/search?q=%23-core-features)
- [🔩 Tech Stack](https://www.google.com/search?q=%23-tech-stack)
- [🚀 Getting Started](https://www.google.com/search?q=%23-getting-started)
- [📁 Project Structure](https://www.google.com/search?q=%23-project-structure)
- [🤝 Contributing](https://www.google.com/search?q=%23-contributing)
- [📝 License](https://www.google.com/search?q=%23-license)

---

## ✨ Core Features

- 🤖 **AI Auto-Generation:** Creates subtasks, assigns owners, and generates starter drafts from raw meeting notes.
- 👥 **Groups & Rooms:** Collaborative spaces for team-based project organization.
- 🎨 **Sleek, Modern Design:** A "Dark Mode First" design using Tailwind CSS with vibrant gradients and a Soft UI aesthetic.
- 🛠️ **Full-Stack Application:** Built with Next.js (App Router) frontend and Firebase (Firestore, Auth) backend.

---

## 🔩 Tech Stack

- **Frontend:** [Next.js](https://nextjs.org/) (App Router), [React](https://reactjs.org/), [Tailwind CSS](https://tailwindcss.com/)
- **Backend:** [Firebase](https://firebase.google.com/) (Firestore, Authentication)
- **Language:** TypeScript

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing.

### Prerequisites

You will need the following software installed on your machine:

- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- A **Firebase Project** with **Firestore** and **Authentication** enabled.

### Setup

1.  **Clone the Repository**

    ```bash
    git clone https://github.com/BlessedAmrita/aftermeet.git
    cd aftermeet
    ```

2.  **Install Dependencies**

    ```bash
    npm install
    ```

3.  **Set Up Environment Variables**
    Create a file named `.env.local` in the root of the project and add your Firebase configuration details:

    ```env
    # .env.local
    NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_API_KEY"
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_SENDER_ID"
    NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_APP_ID"
    ```

4.  **Run the Development Server**

    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) with your browser to see the result.

---

## 📁 Project Structure

Here is an overview of the key folders in the project:

| Folder                | Description                                                          |
| :-------------------- | :------------------------------------------------------------------- |
| `app/`                | Next.js App Router for routing and page structure.                   |
| `components/`         | Reusable UI components (buttons, cards, navigation).                 |
| `lib/`                | Utility functions, Firebase configuration, and **TypeScript types**. |
| `firebase/functions/` | Code for Firebase Cloud Functions (where the AI logic resides).      |

---

## 🤝 Contributing

We welcome contributions\! Contributions are what make the open-source community such an amazing place to learn, inspire, and create.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

Please check the **Issues** tab or submit a Pull Request.

---

## 📝 License

Distributed under the MIT License. See `LICENSE.md` for more information.

## Contributors ✨

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/prajjwal-acharya"><img src="https://avatars.githubusercontent.com/u/161675415?v=4?s=100" width="100px;" alt="prajjwal-acharya"/><br /><sub><b>prajjwal-acharya</b></sub></a><br /><a href="https://github.com/BlessedAmrita/aftermeet/commits?author=prajjwal-acharya" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/onemore-adi"><img src="https://avatars.githubusercontent.com/u/169652701?v=4?s=100" width="100px;" alt="onemore-adi"/><br /><sub><b>onemore-adi</b></sub></a><br /><a href="#content-onemore-adi" title="Content">🖋</a></td>
       <td align="center" valign="top" width="14.28%"><a href="https://github.com/Rayuga221b"><img src="https://avatars.githubusercontent.com/u/144985206?v=4?s=100" width="100px;" alt="Rayuga221b"/><br /><sub><b>Rayuga221b</b></sub></a><br /><a href="https://github.com/BlessedAmrita/aftermeet/commits?author=Rayuga221b" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Tanya-Vardhan"><img src="https://avatars.githubusercontent.com/u/148012917?v=4?s=100" width="100px;" alt="Tanya"/><br /><sub><b>Tanya</b></sub></a><br /><a href="https://github.com/BlessedAmrita/aftermeet/commits?author=Tanya-Vardhan" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/siddhinarayan09"><img src="https://avatars.githubusercontent.com/u/157289600?v=4?s=100" width="100px;" alt="Siddhi Narayan"/><br /><sub><b>Siddhi Narayan</b></sub></a><br /><a href="https://github.com/BlessedAmrita/aftermeet/commits?author=siddhinarayan09" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/BlessedAmrita"><img src="https://avatars.githubusercontent.com/u/153388147?v=4?s=100" width="100px;" alt="BlessedAmrita"/><br /><sub><b>BlessedAmrita</b></sub></a><br /><a href="https://github.com/BlessedAmrita/aftermeet/commits?author=BlessedAmrita" title="Code">💻</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!
