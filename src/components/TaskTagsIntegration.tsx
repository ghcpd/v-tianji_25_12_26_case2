import { Task } from '../App'
import TaskTags from './TaskTags'

interface TaskTagsIntegrationProps {
  task: Task
  onUpdate: (id: string, updates: Partial<Task>) => void
}

function TaskTagsIntegration({ task, onUpdate }: TaskTagsIntegrationProps) {
  const tags: string[] = (task as any).tags || []

  const handleTagsChange = (newTags: string[]) => {
    onUpdate(task.id, { ...task, tags: newTags } as any)
  }

  return (
    <div>
      <TaskTags tags={tags} onTagsChange={handleTagsChange} />
    </div>
  )
}

export default TaskTagsIntegration

