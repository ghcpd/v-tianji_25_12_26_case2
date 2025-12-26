import { Task } from '../App'
import './Statistics.css'

interface StatisticsProps {
  tasks: Task[]
}

function Statistics({ tasks }: StatisticsProps) {
  const total = tasks.length
  const completed = tasks.filter(t => t.status === 'completed').length
  const pending = tasks.filter(t => t.status === 'pending').length
  const inProgress = tasks.filter(t => t.status === 'in-progress').length
  const highPriority = tasks.filter(t => t.priority === 'high').length
  const overdue = tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'completed').length

  return (
    <div className="statistics">
      <h2>Statistics</h2>
      <div className="statistics-grid">
        <div className="statistic-item">
          <div className="statistic-value">{total}</div>
          <div className="statistic-label">Total Tasks</div>
        </div>
        <div className="statistic-item">
          <div className="statistic-value">{completed}</div>
          <div className="statistic-label">Completed</div>
        </div>
        <div className="statistic-item">
          <div className="statistic-value">{pending}</div>
          <div className="statistic-label">Pending</div>
        </div>
        <div className="statistic-item">
          <div className="statistic-value">{inProgress}</div>
          <div className="statistic-label">In Progress</div>
        </div>
        <div className="statistic-item">
          <div className="statistic-value">{highPriority}</div>
          <div className="statistic-label">High Priority</div>
        </div>
        {overdue > 0 && (
          <div className="statistic-item statistic-item--warning">
            <div className="statistic-value">{overdue}</div>
            <div className="statistic-label">Overdue</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Statistics

