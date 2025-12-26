import { useState } from 'react'
import { Task } from '../App'
import './TaskCategories.css'

interface TaskCategoriesProps {
  tasks: Task[]
  onCategoryFilter: (category: string | null) => void
}

function TaskCategories({ tasks, onCategoryFilter }: TaskCategoriesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const categories = Array.from(new Set(tasks.map(t => (t as any).category).filter(Boolean)))

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category)
    onCategoryFilter(category)
  }

  return (
    <div className="task-categories">
      <h3>Categories</h3>
      <div className="task-categories-list">
        <button
          className={selectedCategory === null ? 'active' : ''}
          onClick={() => handleCategorySelect(null)}
        >
          All
        </button>
        {categories.map(category => (
          <button
            key={category}
            className={selectedCategory === category ? 'active' : ''}
            onClick={() => handleCategorySelect(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TaskCategories

