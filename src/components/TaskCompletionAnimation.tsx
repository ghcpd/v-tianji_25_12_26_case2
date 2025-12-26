import { useEffect, useState } from 'react'
import './TaskCompletionAnimation.css'

interface TaskCompletionAnimationProps {
  isCompleted: boolean
  children: React.ReactNode
}

function TaskCompletionAnimation({ isCompleted, children }: TaskCompletionAnimationProps) {
  const [showAnimation, setShowAnimation] = useState(false)

  useEffect(() => {
    if (isCompleted) {
      setShowAnimation(true)
      const timer = setTimeout(() => setShowAnimation(false), 1000)
      return () => clearTimeout(timer)
    }
  }, [isCompleted])

  return (
    <div className={`task-completion-wrapper ${showAnimation ? 'animate' : ''}`}>
      {children}
    </div>
  )
}

export default TaskCompletionAnimation

