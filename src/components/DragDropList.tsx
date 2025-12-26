import { useState } from 'react'
import './DragDropList.css'

interface DragDropListProps {
  items: any[]
  onReorder: (reorderedItems: any[]) => void
  renderItem: (item: any, index: number) => React.ReactNode
}

function DragDropList({ items, onReorder, renderItem }: DragDropListProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  const handleDragStart = (index: number) => {
    setDraggedIndex(index)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    setDragOverIndex(index)
  }

  const handleDragEnd = () => {
    if (draggedIndex !== null && dragOverIndex !== null && draggedIndex !== dragOverIndex) {
      const newItems = [...items]
      const [removed] = newItems.splice(draggedIndex, 1)
      newItems.splice(dragOverIndex, 0, removed)
      onReorder(newItems)
    }
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  return (
    <div className="drag-drop-list">
      {items.map((item, index) => (
        <div
          key={index}
          draggable
          onDragStart={() => handleDragStart(index)}
          onDragOver={(e) => handleDragOver(e, index)}
          onDragEnd={handleDragEnd}
          className={`drag-drop-item ${draggedIndex === index ? 'dragging' : ''} ${dragOverIndex === index ? 'drag-over' : ''}`}
        >
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  )
}

export default DragDropList

