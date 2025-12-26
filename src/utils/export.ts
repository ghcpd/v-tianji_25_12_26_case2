import { Task } from '../App'

export function exportTasksToJSON(tasks: Task[]): void {
  const dataStr = JSON.stringify(tasks, null, 2)
  const dataBlob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(dataBlob)
  const link = document.createElement('a')
  link.href = url
  link.download = `tasks-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function exportTasksToCSV(tasks: Task[]): void {
  const headers = ['ID', 'Title', 'Description', 'Status', 'Priority', 'Created At', 'Due Date']
  const rows = tasks.map(task => [
    task.id,
    task.title,
    task.description,
    task.status,
    task.priority,
    task.createdAt.toISOString(),
    task.dueDate ? task.dueDate.toISOString() : '',
  ])
  
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(','))
  ].join('\n')
  
  const dataBlob = new Blob([csvContent], { type: 'text/csv' })
  const url = URL.createObjectURL(dataBlob)
  const link = document.createElement('a')
  link.href = url
  link.download = `tasks-${new Date().toISOString().split('T')[0]}.csv`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

