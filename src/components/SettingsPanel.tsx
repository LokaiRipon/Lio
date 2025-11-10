import React, { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

const SettingsPanel = () => {
  const { isSettingsOpen, setThemeColor, toggleSettings } = useTheme()
  const panelRef = useRef<HTMLDivElement>(null)

  // Close panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isSettingsOpen &&
        panelRef.current &&
        !panelRef.current.contains(event.target as Node) &&
        !(event.target as Element).closest('.settings-toggle-button') &&
        !(event.target as Element).closest('.theme-toggle-button') // ADD THIS LINE
      ) {
        toggleSettings()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isSettingsOpen, toggleSettings])

  const colorOptions = [
    { name: 'red', color: 'rgb(239, 68, 68)', label: 'Red' },
    { name: 'orange', color: 'rgb(249, 115, 22)', label: 'Orange' },
    { name: 'green', color: 'rgb(34, 197, 94)', label: 'Green' },
    { name: 'blue', color: 'rgb(59, 130, 246)', label: 'Blue' },
    { name: 'pink', color: 'rgb(236, 72, 153)', label: 'Pink' }
  ]

  return (
    <div 
      ref={panelRef}
      className={`fixed top-4 right-4 lg:top-6 lg:right-6 z-50 transform transition-all duration-300 ease-in-out ${
        isSettingsOpen 
          ? 'translate-x-0 opacity-100 scale-100' 
          : 'translate-x-full opacity-0 scale-95 pointer-events-none'
      }`}
    >
      <div className="bg-gray-800/95 backdrop-blur-lg border border-gray-700/50 rounded-xl p-4 shadow-2xl min-w-[220px]">
        {/* Theme Colors Section */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-3">Theme Colors</h3>
          <div className="flex gap-2">
            {colorOptions.map((option) => (
              <button
                key={option.name}
                onClick={() => setThemeColor(option.name)}
                className="w-8 h-8 rounded-full border-2 border-gray-600 hover:border-white transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
                style={{ backgroundColor: option.color }}
                title={option.label}
              />
            ))}
          </div>
        </div>

        {/* Settings Info */}
        <div className="border-t border-gray-700/50 pt-3 mt-3">
          <p className="text-gray-400 text-xs">
            Choose your color theme
          </p>
        </div>
      </div>
    </div>
  )
}

export default SettingsPanel