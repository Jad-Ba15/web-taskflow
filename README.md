# ✦ Task Tracker

A clean, minimal task management app built with **React + TypeScript + Vite**.

## Features

- ✅ **Add** tasks with a simple input form
- ✏️ **Edit** tasks inline (double-click or click the edit icon)
- 🗑️ **Delete** individual tasks
- ☑️ **Mark tasks complete** with a checkbox
- 🔍 **Filter** tasks by All / Incomplete / Completed
- 📊 **Progress bar** showing overall completion
- 🧹 **Clear all completed** tasks in one click
- 💾 **localStorage persistence** — tasks survive page refreshes

## Tech Stack

| Tool | Version |
|------|---------|
| React | 18 |
| TypeScript | 5 |
| Vite | 4 |
| CSS | Plain (no framework) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or later
- npm (comes with Node.js)

### Installation & Run

```bash
# 1. Unzip and enter the project folder
cd task-tracker

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build    # outputs to /dist
npm run preview  # preview the production build locally
```

## Project Structure

```
task-tracker/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx              # Entry point
    ├── App.tsx               # Root component + state management
    ├── index.css             # Global styles
    ├── types.ts              # Shared TypeScript interfaces
    ├── hooks/
    │   └── useLocalStorage.ts  # Custom hook for localStorage sync
    └── components/
        ├── TaskInput.tsx     # Add-task form
        ├── TaskList.tsx      # Renders the list or empty state
        ├── TaskItem.tsx      # Individual task row with edit/delete
        └── FilterBar.tsx     # All / Incomplete / Completed tabs
```

## Usage Tips

- **Edit a task:** click the pencil icon, or double-click the task text
- **Save an edit:** press `Enter` or click away
- **Cancel an edit:** press `Escape`
- Tasks are auto-saved to your browser's localStorage instantly
