import { useState } from 'react'
import { Task } from '../App'
import './TaskTemplates.css'

interface TaskTemplate {
  id: string
  name: string
  title: string
  description: string
  priority: Task['priority']
}

interface TaskTemplatesProps {
  onSelectTemplate: (template: Omit<Task, 'id' | 'createdAt'>) => void
}

const defaultTemplates: TaskTemplate[] = [
  {
    id: '1',
    name: 'Bug Report',
    title: 'Fix bug: ',
    description: 'Steps to reproduce:\n1. \n2. \n3. ',
    priority: 'high',
  },
  {
    id: '2',
    name: 'Feature Request',
    title: 'Feature: ',
    description: 'Description:\n\nAcceptance Criteria:\n- ',
    priority: 'medium',
  },
  {
    id: '3',
    name: 'Code Review',
    title: 'Review: ',
    description: 'Review the following changes:\n',
    priority: 'medium',
  },
]

function TaskTemplates({ onSelectTemplate }: TaskTemplatesProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleSelectTemplate = (template: TaskTemplate) => {
    onSelectTemplate({
      title: template.title,
      description: template.description,
      status: 'pending',
      priority: template.priority,
    })
    setIsOpen(false)
  }

  return (
    <div className="task-templates">
      <button onClick={() => setIsOpen(!isOpen)} className="task-templates-toggle">
        Use Template
      </button>
      {isOpen && (
        <div className="task-templates-list">
          {defaultTemplates.map(template => (
            <button
              key={template.id}
              onClick={() => handleSelectTemplate(template)}
              className="task-template-item"
            >
              <strong>{template.name}</strong>
              <span className="task-template-priority">{template.priority}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default TaskTemplates

