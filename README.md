# TaskFlow 🚀
### A Modern Full-Stack Kanban Workspace

TaskFlow is a high-performance, responsive Trello-style Kanban board application. It allows individuals and engineering teams to establish custom workspace boards and seamlessly manage task lifecycles across dynamic, state-controlled columns (**To Do**, **In Progress**, and **Done**).

---

## 🔗 Live Deployments

* **Frontend Application:** [https://taskflow-client.vercel.app](https://taskflow-client.vercel.app)
* **Backend REST API:** [https://taskflow-backend-api.vercel.app](https://taskflow-backend-api.vercel.app)

---

## 🛠️ Architecture & Tech Stack

TaskFlow is built using a decoupled client-server architecture (Monorepo), leveraging the **MERN** stack and optimized for cloud scalability.

### Frontend (`/client`)
* **React 18 & Vite:** Fast, modern compilation with optimized production bundle sizes.
* **Tailwind CSS v4:** Built utilizing a modern, CSS-first configuration engine for advanced layouts, spacing, and transition speeds without the bloat of configuration files.
* **React Router Dom:** SPA routing with clientside view constraints and strict token verification.
* **Axios Interceptors:** Streamlined client-side HTTP lifecycle management that automatically attaches authorization payloads.

### Backend (`/server`)
* **Node.js & Express.js:** Fast, unopinionated backend framework handling clean API routing.
* **MongoDB Atlas & Mongoose:** Fully managed, document-based cloud database using object data modeling (ODM) for robust schemas.
* **JSON Web Tokens (JWT):** Stateless secure cross-origin session authentication.
* **BcryptJS:** Industry-standard secure password hashing algorithm using automated salt-generation factors.

---

## 🔑 Core Features

1.  **Secure Identity Management:** Strict signup and authentication flows using irreversible salted password hashing.
2.  **Protected REST Endpoints:** Custom server-side authentication middleware guards all project-sensitive paths.
3.  **Workspace Board Control:** Create, read, and remove isolated boards tailored to discrete product scopes.
4.  **Dynamic Kanban Board Engine:** Perform operational status changes on active task items, shifting them smoothly through logical project gates (`To Do` ➔ `In Progress` ➔ `Done`).
5.  **State-Driven UX Polish:** Built-in network loading state indicators, beautiful empty-state layouts, and responsive components designed for mobile, tablet, and desktop viewports.

---

## 📂 Project Structure

```text
taskflow/
├── client/                 # Frontend React Application (Vite + Tailwind v4)
│   ├── src/
│   │   ├── components/     # UI Component Architecture
│   │   ├── pages/          # Login, Signup, Dashboard Views
│   │   ├── App.jsx         # App Entry & Client Routes
│   │   ├── api.js          # Axios Engine & Header Interceptors
│   │   └── index.css       # Tailwind Directives
│   └── vite.config.js      # Vite Configuration
│
├── server/                 # Backend REST Engine (Node + Express)
│   ├── middleware/         # Security & JWT Request Guard Interceptors
│   ├── models/             # User, Board, and Task Mongoose Schemas
│   ├── routes/             # Authentication & Data API Sub-Routers
│   ├── index.js            # Main Express Server Entry
│   └── vercel.json         # Serverless Cloud Function Mapping
│
└── README.md               # Architecture Documentation