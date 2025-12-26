import './TaskSort.css'

type SortOption = 'date' | 'priority' | 'title' | 'status'

interface TaskSortProps {
  onSort: (option: SortOption) => void
}

function TaskSort({ onSort }: TaskSortProps) {
  return (
    <div className="task-sort">
      <label htmlFor="sort-select">Sort by:</label>
      <select
        id="sort-select"
        onChange={(e) => onSort(e.target.value as SortOption)}
        className="task-sort-select"
      >
        <option value="date">Date Created</option>
        <option value="priority">Priority</option>
        <option value="title">Title</option>
        <option value="status">Status</option>
      </select>
    </div>
  )
}

export default TaskSort

