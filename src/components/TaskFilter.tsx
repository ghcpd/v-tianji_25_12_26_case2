import './TaskFilter.css'

interface TaskFilterProps {
  currentFilter: 'all' | 'pending' | 'in-progress' | 'completed'
  onFilterChange: (filter: 'all' | 'pending' | 'in-progress' | 'completed') => void
}

function TaskFilter({ currentFilter, onFilterChange }: TaskFilterProps) {
  return (
    <div className="task-filter">
      <button
        className={currentFilter === 'all' ? 'active' : ''}
        onClick={() => onFilterChange('all')}
      >
        All
      </button>
      <button
        className={currentFilter === 'pending' ? 'active' : ''}
        onClick={() => onFilterChange('pending')}
      >
        Pending
      </button>
      <button
        className={currentFilter === 'in-progress' ? 'active' : ''}
        onClick={() => onFilterChange('in-progress')}
      >
        In Progress
      </button>
      <button
        className={currentFilter === 'completed' ? 'active' : ''}
        onClick={() => onFilterChange('completed')}
      >
        Completed
      </button>
    </div>
  )
}

export default TaskFilter

