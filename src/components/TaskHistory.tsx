import { Task } from '../App'
import './TaskHistory.css'

interface TaskHistoryEntry {
  id: string
  taskId: string
  action: 'created' | 'updated' | 'deleted' | 'status-changed' | 'priority-changed'
  timestamp: Date
  oldValue?: string
  newValue?: string
}

interface TaskHistoryProps {
  task: Task
  history: TaskHistoryEntry[]
}

function TaskHistory({ task, history }: TaskHistoryProps) {
  const taskHistory = history.filter(h => h.taskId === task.id)

  if (taskHistory.length === 0) {
    return null
  }

  return (
    <div className="task-history">
      <h4>History</h4>
      <ul className="task-history-list">
        {taskHistory.map(entry => (
          <li key={entry.id} className="task-history-item">
            <span className="task-history-action">{entry.action}</span>
            <span className="task-history-time">
              {entry.timestamp.toLocaleString()}
            </span>
            {entry.oldValue && entry.newValue && (
              <span className="task-history-change">
                {entry.oldValue} → {entry.newValue}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TaskHistory

