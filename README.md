# Task Management Board

A responsive task management application built with React, Tailwind CSS, and drag-and-drop functionality. Organize your tasks across three stages — To Do, In Progress, and Done — with an intuitive, beginner-friendly interface.

## Features

- **Add Tasks** — Create new tasks with a title and priority level (Low, Medium, High)
- **Drag and Drop** — Move tasks between columns by dragging, or use the dropdown selector on each card
- **Edit Tasks** — Update task text inline without losing your place
- **Delete Tasks** — Remove tasks with a confirmation prompt to prevent accidental deletion
- **Search** — Instantly filter tasks by keyword
- **Live Statistics** — Dashboard cards show total tasks and counts per column, updating in real time
- **Persistent Storage** — All tasks are saved to the browser's localStorage, so your data remains after a page refresh
- **Responsive Design** — Works smoothly across desktop, tablet, and mobile screen sizes

## Tech Stack

- **React** — Component-based UI library
- **Vite** — Fast build tool and development server
- **Tailwind CSS (v4)** — Utility-first styling
- **@dnd-kit** — Drag-and-drop functionality (core, sortable, utilities)

## Project Structure

```
src/
├── components/
│   ├── AddTask.jsx      # Form for creating new tasks
│   ├── Board.jsx         # Drag-and-drop board logic
│   ├── Column.jsx        # Individual column (To Do / In Progress / Done)
│   ├── Header.jsx        # Top navigation/header bar
│   ├── SearchBar.jsx     # Task search input
│   └── TaskCard.jsx      # Individual task card with edit/delete/move actions
├── App.jsx                # Main application component
├── index.css              # Global styles and Tailwind theme configuration
└── main.jsx                # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   cd your-repo-name
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the local URL shown in the terminal (typically `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

The optimized production build will be generated in the `dist/` folder.

## How It Works

- Tasks are stored as objects containing an `id`, `text`, `priority`, `status`, and `createdAt` timestamp.
- The board renders three columns based on task `status` (`todo`, `inprogress`, `done`).
- Dragging a task card triggers a status update, moving it to the corresponding column.
- All task data is synced to `localStorage` on every change, ensuring persistence across sessions.
