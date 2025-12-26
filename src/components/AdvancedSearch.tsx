import { useState } from 'react'
import './AdvancedSearch.css'

interface AdvancedSearchProps {
  onSearch: (query: string, filters: SearchFilters) => void
}

interface SearchFilters {
  priority?: 'low' | 'medium' | 'high'
  status?: 'pending' | 'in-progress' | 'completed'
  hasDueDate?: boolean
  overdueOnly?: boolean
}

function AdvancedSearch({ onSearch }: AdvancedSearchProps) {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState<SearchFilters>({})
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSearch = () => {
    onSearch(query, filters)
  }

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    const newFilters = { ...filters, [key]: value || undefined }
    setFilters(newFilters)
    onSearch(query, newFilters)
  }

  return (
    <div className="advanced-search">
      <div className="advanced-search-main">
        <input
          type="text"
          placeholder="Search tasks..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            onSearch(e.target.value, filters)
          }}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          className="advanced-search-input"
        />
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="advanced-search-toggle"
          aria-label="Toggle advanced filters"
        >
          {isExpanded ? '▼' : '▶'}
        </button>
      </div>
      {isExpanded && (
        <div className="advanced-search-filters">
          <div className="filter-group">
            <label>Priority:</label>
            <select
              value={filters.priority || ''}
              onChange={(e) => handleFilterChange('priority', e.target.value || null)}
            >
              <option value="">All</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Status:</label>
            <select
              value={filters.status || ''}
              onChange={(e) => handleFilterChange('status', e.target.value || null)}
            >
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div className="filter-group">
            <label>
              <input
                type="checkbox"
                checked={filters.hasDueDate || false}
                onChange={(e) => handleFilterChange('hasDueDate', e.target.checked || null)}
              />
              Has Due Date
            </label>
          </div>
          <div className="filter-group">
            <label>
              <input
                type="checkbox"
                checked={filters.overdueOnly || false}
                onChange={(e) => handleFilterChange('overdueOnly', e.target.checked || null)}
              />
              Overdue Only
            </label>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdvancedSearch

