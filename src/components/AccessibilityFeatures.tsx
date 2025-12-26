import './AccessibilityFeatures.css'

interface AccessibilityFeaturesProps {
  children: React.ReactNode
  ariaLabel?: string
  role?: string
}

function AccessibilityFeatures({ children, ariaLabel, role }: AccessibilityFeaturesProps) {
  return (
    <div
      role={role}
      aria-label={ariaLabel}
      className="accessibility-wrapper"
    >
      {children}
    </div>
  )
}

export default AccessibilityFeatures

