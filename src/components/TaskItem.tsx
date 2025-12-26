import { useState } from 'react'
import { Task } from '../App'
import './TaskItem.css'

interface TaskItemProps {
  task: Task
  onUpdate: (id: string, updates: Partial<Task>) => void
  onDelete: (id: string) => void
}

function TaskItem({ task, onUpdate, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description)

  const handleSave = () => {
    onUpdate(task.id, {
      title: editTitle,
      description: editDescription,
    })
    setIsEditing(false)
  }

  const handleStatusChange = (newStatus: Task['status']) => {
    onUpdate(task.id, { status: newStatus })
  }

  const handlePriorityChange = (newPriority: Task['priority']) => {
    onUpdate(task.id, { priority: newPriority })
  }

  return (
    <div className={`task-item task-item--${task.priority}`}>
      {isEditing ? (
        <div className="task-item-edit">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="task-item-edit-title"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="task-item-edit-description"
          />
          <div className="task-item-edit-actions">
            <button onClick={handleSave}>Save</button>
            <button onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <div className="task-item-header">
            <h3 className="task-item-title">{task.title}</h3>
            <div className="task-item-actions">
              <button onClick={() => setIsEditing(true)}>Edit</button>
              <button onClick={() => onDelete(task.id)}>Delete</button>
            </div>
          </div>
          <p className="task-item-description">{task.description}</p>
          <div className="task-item-meta">
            <select
              value={task.status}
              onChange={(e) => handleStatusChange(e.target.value as Task['status'])}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <select
              value={task.priority}
              onChange={(e) => handlePriorityChange(e.target.value as Task['priority'])}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <span className="task-item-date">
              Created: {task.createdAt.toLocaleDateString()}
              {task.dueDate && (
                <span className={new Date(task.dueDate) < new Date() && task.status !== 'completed' ? 'task-item-due-overdue' : 'task-item-due'}>
                  {' | Due: ' + new Date(task.dueDate).toLocaleDateString()}
                </span>
              )}
            </span>
          </div>
        </>
      )}
    </div>
  )
}

export default TaskItem

