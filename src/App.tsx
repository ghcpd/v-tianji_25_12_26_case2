import { useState, useEffect } from 'react'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import TaskFilter from './components/TaskFilter'
import Statistics from './components/Statistics'
import TaskSearch from './components/TaskSearch'
import TaskSort from './components/TaskSort'
import { loadTasksFromStorage, saveTasksToStorage } from './utils/persistence'
import { exportTasksToJSON, exportTasksToCSV } from './utils/export'
import { importTasksFromJSON, importTasksFromCSV } from './utils/import'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import './App.css'

export interface Task {
  id: string
  title: string
  description: string
  status: 'pending' | 'in-progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
  dueDate?: Date
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<'all' | 'pending' | 'in-progress' | 'completed'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOption, setSortOption] = useState<'date' | 'priority' | 'title' | 'status'>('date')

  useEffect(() => {
    const loadedTasks = loadTasksFromStorage()
    if (loadedTasks.length > 0) {
      setTasks(loadedTasks)
    }
  }, [])

  useEffect(() => {
    saveTasksToStorage(tasks)
  }, [tasks])

  useKeyboardShortcuts({
    'ctrl+n': () => {
      const form = document.querySelector('.task-form')
      if (form) {
        const input = form.querySelector('input[type="text"]') as HTMLInputElement
        input?.focus()
      }
    },
    'ctrl+e': () => {
      exportTasksToJSON(tasks)
    },
  })

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    setTasks([...tasks, newTask])
  }

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, ...updates } : task))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleSort = (option: 'date' | 'priority' | 'title' | 'status') => {
    setSortOption(option)
  }

  const handleExportJSON = () => {
    exportTasksToJSON(tasks)
  }

  const handleExportCSV = () => {
    exportTasksToCSV(tasks)
  }

  const handleImportJSON = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      try {
        const importedTasks = await importTasksFromJSON(file)
        const existingIds = new Set(tasks.map(t => t.id))
        const newTasks = importedTasks.map(task => {
          if (existingIds.has(task.id)) {
            return { ...task, id: Date.now().toString() + Math.random() }
          }
          return task
        })
        setTasks([...tasks, ...newTasks])
      } catch (error) {
        console.error('Failed to import tasks:', error)
      }
    }
    event.target.value = ''
  }

  const handleImportCSV = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      try {
        const importedTasks = await importTasksFromCSV(file)
        const existingIds = new Set(tasks.map(t => t.id))
        const newTasks = importedTasks.map(task => {
          if (existingIds.has(task.id)) {
            return { ...task, id: Date.now().toString() + Math.random() }
          }
          return task
        })
        setTasks([...tasks, ...newTasks])
      } catch (error) {
        console.error('Failed to import tasks:', error)
      }
    }
    event.target.value = ''
  }

  let filteredTasks = filter === 'all' 
    ? tasks 
    : tasks.filter(task => task.status === filter)

  if (searchQuery) {
    filteredTasks = filteredTasks.filter(task =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortOption) {
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      case 'title':
        return a.title.localeCompare(b.title)
      case 'status':
        return a.status.localeCompare(b.status)
      case 'date':
      default:
        return b.createdAt.getTime() - a.createdAt.getTime()
    }
  })

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Management</h1>
        <div className="app-actions">
          <button onClick={handleExportJSON}>Export JSON</button>
          <button onClick={handleExportCSV}>Export CSV</button>
          <label className="import-button">
            Import JSON
            <input type="file" accept=".json" onChange={handleImportJSON} style={{ display: 'none' }} />
          </label>
          <label className="import-button">
            Import CSV
            <input type="file" accept=".csv" onChange={handleImportCSV} style={{ display: 'none' }} />
          </label>
        </div>
      </header>
      <main className="app-main">
        <div className="app-sidebar">
          <TaskForm onAddTask={addTask} />
          <Statistics tasks={tasks} />
        </div>
        <div className="app-content">
          <div className="app-toolbar">
            <TaskSearch onSearch={handleSearch} />
            <TaskSort onSort={handleSort} />
          </div>
          <TaskFilter currentFilter={filter} onFilterChange={setFilter} />
          <TaskList 
            tasks={sortedTasks} 
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
          />
        </div>
      </main>
    </div>
  )
}

export default App

