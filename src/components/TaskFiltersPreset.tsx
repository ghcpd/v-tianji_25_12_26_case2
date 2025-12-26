import { useState } from 'react'
import './TaskFiltersPreset.css'

interface FilterPreset {
  id: string
  name: string
  filter: {
    status?: 'pending' | 'in-progress' | 'completed'
    priority?: 'low' | 'medium' | 'high'
    searchQuery?: string
  }
}

interface TaskFiltersPresetProps {
  onApplyPreset: (preset: FilterPreset['filter']) => void
}

const defaultPresets: FilterPreset[] = [
  {
    id: '1',
    name: 'My Tasks',
    filter: { status: 'pending' },
  },
  {
    id: '2',
    name: 'High Priority',
    filter: { priority: 'high' },
  },
  {
    id: '3',
    name: 'Completed',
    filter: { status: 'completed' },
  },
]

function TaskFiltersPreset({ onApplyPreset }: TaskFiltersPresetProps) {
  const [presets, setPresets] = useState<FilterPreset[]>(defaultPresets)
  const [isCreating, setIsCreating] = useState(false)
  const [newPresetName, setNewPresetName] = useState('')
  const [newPresetFilter, setNewPresetFilter] = useState<FilterPreset['filter']>({})

  const handleCreatePreset = () => {
    if (newPresetName.trim()) {
      const preset: FilterPreset = {
        id: Date.now().toString(),
        name: newPresetName.trim(),
        filter: newPresetFilter,
      }
      setPresets([...presets, preset])
      setNewPresetName('')
      setNewPresetFilter({})
      setIsCreating(false)
    }
  }

  return (
    <div className="task-filters-preset">
      <div className="presets-list">
        {presets.map(preset => (
          <button
            key={preset.id}
            onClick={() => onApplyPreset(preset.filter)}
            className="preset-button"
          >
            {preset.name}
          </button>
        ))}
      </div>
      {isCreating ? (
        <div className="preset-creator">
          <input
            type="text"
            placeholder="Preset name"
            value={newPresetName}
            onChange={(e) => setNewPresetName(e.target.value)}
          />
          <div className="preset-filters">
            <select
              value={newPresetFilter.status || ''}
              onChange={(e) => setNewPresetFilter({ ...newPresetFilter, status: e.target.value as any || undefined })}
            >
              <option value="">Any Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <select
              value={newPresetFilter.priority || ''}
              onChange={(e) => setNewPresetFilter({ ...newPresetFilter, priority: e.target.value as any || undefined })}
            >
              <option value="">Any Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div className="preset-actions">
            <button onClick={handleCreatePreset}>Save</button>
            <button onClick={() => {
              setIsCreating(false)
              setNewPresetName('')
              setNewPresetFilter({})
            }}>Cancel</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsCreating(true)} className="create-preset-button">
          + Create Preset
        </button>
      )}
    </div>
  )
}

export default TaskFiltersPreset

