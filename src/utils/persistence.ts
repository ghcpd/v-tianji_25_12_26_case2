import { Task } from '../App'

const STORAGE_KEY = 'task-management-tasks'

export function saveTasksToStorage(tasks: Task[]): void {
  try {
    const serialized = JSON.stringify(tasks)
    localStorage.setItem(STORAGE_KEY, serialized)
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.error('Storage quota exceeded. Consider removing old tasks.')
    } else {
      console.error('Failed to save tasks to localStorage:', error)
    }
  }
}

export function loadTasksFromStorage(): Task[] {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY)
    if (serialized) {
      const tasks = JSON.parse(serialized)
      return tasks.map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt),
        dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
      }))
    }
  } catch (error) {
    console.error('Failed to load tasks from localStorage:', error)
  }
  return []
}

