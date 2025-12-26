import { useState } from 'react'
import { Task } from '../App'
import './TaskBulkActions.css'

interface TaskBulkActionsProps {
  tasks: Task[]
  onBulkUpdate: (ids: string[], updates: Partial<Task>) => void
  onBulkDelete: (ids: string[]) => void
}

function TaskBulkActions({ tasks, onBulkUpdate, onBulkDelete }: TaskBulkActionsProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [isSelectMode, setIsSelectMode] = useState(false)

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedIds(newSelected)
  }

  const selectAll = () => {
    if (selectedIds.size === tasks.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(tasks.map(t => t.id)))
    }
  }

  const handleBulkStatusChange = (status: Task['status']) => {
    onBulkUpdate(Array.from(selectedIds), { status })
    setSelectedIds(new Set())
    setIsSelectMode(false)
  }

  const handleBulkDelete = () => {
    onBulkDelete(Array.from(selectedIds))
    setSelectedIds(new Set())
    setIsSelectMode(false)
  }

  if (!isSelectMode && selectedIds.size === 0) {
    return (
      <button onClick={() => setIsSelectMode(true)} className="bulk-actions-toggle">
        Select Tasks
      </button>
    )
  }

  return (
    <div className="bulk-actions">
      <div className="bulk-actions-header">
        <span>{selectedIds.size} selected</span>
        <button onClick={() => {
          setIsSelectMode(false)
          setSelectedIds(new Set())
        }}>Cancel</button>
      </div>
      <div className="bulk-actions-controls">
        <button onClick={selectAll}>
          {selectedIds.size === tasks.length ? 'Deselect All' : 'Select All'}
        </button>
        <select onChange={(e) => {
          if (e.target.value) {
            handleBulkStatusChange(e.target.value as Task['status'])
            e.target.value = ''
          }
        }}>
          <option value="">Change Status...</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button onClick={handleBulkDelete} className="bulk-actions-delete">
          Delete Selected
        </button>
      </div>
      <div className="bulk-actions-selection-map">
        {tasks.map(task => (
          <label key={task.id} className="bulk-actions-item">
            <input
              type="checkbox"
              checked={selectedIds.has(task.id)}
              onChange={() => toggleSelect(task.id)}
            />
            <span>{task.title}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

export default TaskBulkActions

