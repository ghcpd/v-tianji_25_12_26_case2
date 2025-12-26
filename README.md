# Task Management Application

A modern task management application built with React, TypeScript, and Vite.

## Features

- Create, update, and delete tasks
- Filter tasks by status (All, Pending, In Progress, Completed)
- Set task priority (Low, Medium, High)
- View task statistics
- Search tasks
- Sort tasks by different criteria
- Export tasks to JSON or CSV
- Import tasks from JSON or CSV
- Keyboard shortcuts support
- Local storage persistence

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/       # React components
├── hooks/           # Custom React hooks
├── utils/           # Utility functions
├── App.tsx          # Main application component
├── main.tsx         # Application entry point
└── index.css        # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Keyboard Shortcuts

- `Ctrl/Cmd + N` - Focus on task creation form
- `Ctrl/Cmd + E` - Export tasks to JSON

## Technologies Used

- React 18
- TypeScript
- Vite
- CSS3

