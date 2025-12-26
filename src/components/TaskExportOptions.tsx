import { Task } from '../App'
import { exportTasksToJSON, exportTasksToCSV } from '../utils/export'
import './TaskExportOptions.css'

interface TaskExportOptionsProps {
  tasks: Task[]
  selectedTasks?: Task[]
}

function TaskExportOptions({ tasks, selectedTasks }: TaskExportOptionsProps) {
  const tasksToExport = selectedTasks || tasks

  const handleExportJSON = () => {
    exportTasksToJSON(tasksToExport)
  }

  const handleExportCSV = () => {
    exportTasksToCSV(tasksToExport)
  }

  const handleExportMarkdown = () => {
    const markdown = tasksToExport.map(task => {
      const status = task.status === 'completed' ? '✅' : task.status === 'in-progress' ? '🔄' : '⏳'
      const priority = task.priority === 'high' ? '🔴' : task.priority === 'medium' ? '🟡' : '🟢'
      return `## ${status} ${priority} ${task.title}\n\n${task.description}\n\n**Status:** ${task.status} | **Priority:** ${task.priority} | **Created:** ${task.createdAt.toLocaleDateString()}${task.dueDate ? ` | **Due:** ${new Date(task.dueDate).toLocaleDateString()}` : ''}\n`
    }).join('\n---\n\n')

    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `tasks-${new Date().toISOString().split('T')[0]}.md`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="task-export-options">
      <h3>Export Options</h3>
      <div className="export-buttons">
        <button onClick={handleExportJSON}>Export as JSON</button>
        <button onClick={handleExportCSV}>Export as CSV</button>
        <button onClick={handleExportMarkdown}>Export as Markdown</button>
      </div>
      <p className="export-info">
        Exporting {tasksToExport.length} of {tasks.length} tasks
      </p>
    </div>
  )
}

export default TaskExportOptions

