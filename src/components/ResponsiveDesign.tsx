import './ResponsiveDesign.css'

interface ResponsiveDesignProps {
  children: React.ReactNode
}

function ResponsiveDesign({ children }: ResponsiveDesignProps) {
  return (
    <div className="responsive-container">
      {children}
    </div>
  )
}

export default ResponsiveDesign

