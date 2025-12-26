import { useState } from 'react'
import './TaskTags.css'

interface TaskTagsProps {
  tags: string[]
  onTagsChange: (tags: string[]) => void
}

function TaskTags({ tags, onTagsChange }: TaskTagsProps) {
  const [newTag, setNewTag] = useState('')

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      onTagsChange([...tags, newTag.trim()])
      setNewTag('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    onTagsChange(tags.filter(tag => tag !== tagToRemove))
  }

  return (
    <div className="task-tags">
      <div className="task-tags-list">
        {tags.map(tag => (
          <span key={tag} className="task-tag">
            {tag}
            <button onClick={() => removeTag(tag)} className="task-tag-remove">×</button>
          </span>
        ))}
      </div>
      <div className="task-tags-input">
        <input
          type="text"
          value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTag()}
          placeholder="Add tag..."
        />
        <button onClick={addTag}>Add</button>
      </div>
    </div>
  )
}

export default TaskTags

