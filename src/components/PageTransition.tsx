import React, { useEffect, useState } from 'react'

interface PageTransitionProps {
  children: React.ReactNode
  pageKey: string
  duration?: number
}

const PageTransition: React.FC<PageTransitionProps> = ({ 
  children, 
  pageKey,
  duration = 400 
}) => {
  const [displayKey, setDisplayKey] = useState(pageKey)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    if (pageKey !== displayKey) {
      setIsTransitioning(true)
      
      const timer = setTimeout(() => {
        setDisplayKey(pageKey)
        setIsTransitioning(false)
      }, duration)
      
      return () => clearTimeout(timer)
    }
  }, [pageKey, displayKey, duration])

  return (
    <div 
      className="flex-1 relative"
      style={{ 
        position: 'relative',
        flex: '1 1 0%',
        minHeight: 0,
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          transform: isTransitioning ? 'scale(0.95)' : 'scale(1)',
          opacity: isTransitioning ? 0 : 1,
          transition: `transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1), opacity ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
          pointerEvents: isTransitioning ? 'none' : 'auto',
          overflow: 'auto',
        }}
        aria-hidden={isTransitioning}
      >
        {children}
      </div>
    </div>
  )
}

export default PageTransition