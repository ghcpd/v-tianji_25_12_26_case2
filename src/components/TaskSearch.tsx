import './TaskSearch.css'

interface TaskSearchProps {
  onSearch: (query: string) => void
}

function TaskSearch({ onSearch }: TaskSearchProps) {
  return (
    <div className="task-search">
      <input
        type="text"
        placeholder="Search tasks..."
        onChange={(e) => onSearch(e.target.value)}
        className="task-search-input"
      />
    </div>
  )
}

export default TaskSearch

