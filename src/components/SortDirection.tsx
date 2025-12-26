import './SortDirection.css'

interface SortDirectionProps {
  direction: 'asc' | 'desc'
  onDirectionChange: (direction: 'asc' | 'desc') => void
}

function SortDirection({ direction, onDirectionChange }: SortDirectionProps) {
  return (
    <div className="sort-direction">
      <button
        onClick={() => onDirectionChange(direction === 'asc' ? 'desc' : 'asc')}
        className="sort-direction-button"
        aria-label={`Sort ${direction === 'asc' ? 'ascending' : 'descending'}`}
        title={`Sort ${direction === 'asc' ? 'ascending' : 'descending'}`}
      >
        {direction === 'asc' ? '↑' : '↓'}
      </button>
    </div>
  )
}

export default SortDirection

