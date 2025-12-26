import { useState } from 'react'
import './KeyboardShortcutsHelp.css'

interface Shortcut {
  key: string
  description: string
  category: string
}

const shortcuts: Shortcut[] = [
  { key: 'Ctrl/Cmd + N', description: 'Focus task creation form', category: 'Navigation' },
  { key: 'Ctrl/Cmd + E', description: 'Export tasks to JSON', category: 'Actions' },
  { key: 'Ctrl/Cmd + F', description: 'Focus search input', category: 'Navigation' },
  { key: 'Esc', description: 'Cancel editing or close dialogs', category: 'Navigation' },
]

function KeyboardShortcutsHelp() {
  const [isOpen, setIsOpen] = useState(false)

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="shortcuts-help-button"
        aria-label="Show keyboard shortcuts"
        title="Keyboard shortcuts"
      >
        ⌨️
      </button>
    )
  }

  return (
    <div className="shortcuts-help-overlay" onClick={() => setIsOpen(false)}>
      <div className="shortcuts-help-modal" onClick={(e) => e.stopPropagation()}>
        <div className="shortcuts-help-header">
          <h2>Keyboard Shortcuts</h2>
          <button onClick={() => setIsOpen(false)} className="shortcuts-help-close">×</button>
        </div>
        <div className="shortcuts-help-content">
          {['Navigation', 'Actions'].map(category => (
            <div key={category} className="shortcuts-category">
              <h3>{category}</h3>
              <ul>
                {shortcuts
                  .filter(s => s.category === category)
                  .map(shortcut => (
                    <li key={shortcut.key}>
                      <kbd>{shortcut.key}</kbd>
                      <span>{shortcut.description}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default KeyboardShortcutsHelp

