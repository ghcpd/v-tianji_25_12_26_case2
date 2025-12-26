import { Task } from '../App'

function parseCSVLine(line: string): string[] {
  const values: string[] = []
  let current = ''
  let inQuotes = false
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (char === ',' && !inQuotes) {
      values.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }
  values.push(current.trim())
  return values
}

export function importTasksFromJSON(file: File): Promise<Task[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        const tasks = JSON.parse(content) as Task[]
        const validatedTasks = tasks.map(task => ({
          ...task,
          createdAt: new Date(task.createdAt),
          dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
        }))
        resolve(validatedTasks)
      } catch (error) {
        reject(new Error('Invalid JSON file'))
      }
    }
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsText(file)
  })
}

export function importTasksFromCSV(file: File): Promise<Task[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        const lines = content.split('\n')
        if (lines.length < 2) {
          reject(new Error('CSV file is empty or invalid'))
          return
        }
        
        const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''))
        const tasks: Task[] = []
        
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim()
          if (!line) continue
          
          const values = parseCSVLine(line)
          if (values.length !== headers.length) continue
          
          const task: Task = {
            id: values[0] || Date.now().toString() + i,
            title: values[1] || 'Untitled',
            description: values[2] || '',
            status: (values[3] as Task['status']) || 'pending',
            priority: (values[4] as Task['priority']) || 'medium',
            createdAt: new Date(values[5] || new Date()),
            dueDate: values[6] ? new Date(values[6]) : undefined,
          }
          tasks.push(task)
        }
        
        resolve(tasks)
      } catch (error) {
        reject(new Error('Failed to parse CSV file'))
      }
    }
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsText(file)
  })
}

