import { Task } from '../App'
import './TaskDependencies.css'

interface TaskDependenciesProps {
  task: Task
  allTasks: Task[]
  onDependencyAdd: (taskId: string, dependencyId: string) => void
  onDependencyRemove: (taskId: string, dependencyId: string) => void
}

function TaskDependencies({
  task,
  allTasks,
  onDependencyAdd,
  onDependencyRemove,
}: TaskDependenciesProps) {
  const dependencies: string[] = (task as any).dependencies || []
  const availableTasks = allTasks.filter(t => t.id !== task.id && !dependencies.includes(t.id))

  const handleAddDependency = (dependencyId: string) => {
    onDependencyAdd(task.id, dependencyId)
  }

  const handleRemoveDependency = (dependencyId: string) => {
    onDependencyRemove(task.id, dependencyId)
  }

  return (
    <div className="task-dependencies">
      <h4>Dependencies</h4>
      {dependencies.length > 0 && (
        <div className="task-dependencies-list">
          {dependencies.map(depId => {
            const depTask = allTasks.find(t => t.id === depId)
            return depTask ? (
              <div key={depId} className="task-dependency-item">
                <span>{depTask.title}</span>
                <button onClick={() => handleRemoveDependency(depId)}>Remove</button>
              </div>
            ) : null
          })}
        </div>
      )}
      {availableTasks.length > 0 && (
        <select
          onChange={(e) => {
            if (e.target.value) {
              handleAddDependency(e.target.value)
              e.target.value = ''
            }
          }}
          className="task-dependencies-add"
        >
          <option value="">Add dependency...</option>
          {availableTasks.map(t => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
      )}
    </div>
  )
}

export default TaskDependencies

