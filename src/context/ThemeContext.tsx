import React, { createContext, useContext, useState, ReactNode } from 'react'

export interface ThemeColors {
  primary: string
  primaryHover: string
  primaryLight: string
}

export interface ThemeContextType {
  currentTheme: ThemeColors
  setThemeColor: (color: string) => void
  isDark: boolean
  toggleDarkMode: () => void
  isSettingsOpen: boolean
  toggleSettings: () => void
}

const themePresets: Record<string, ThemeColors> = {
  red: {
    primary: 'rgb(239, 68, 68)', // red-500
    primaryHover: 'rgb(220, 38, 38)', // red-600
    primaryLight: 'rgb(254, 202, 202)' // red-200
  },
  orange: {
    primary: 'rgb(249, 115, 22)', // orange-500
    primaryHover: 'rgb(234, 88, 12)', // orange-600
    primaryLight: 'rgb(254, 215, 170)' // orange-200
  },
  green: {
    primary: 'rgb(34, 197, 94)', // green-500
    primaryHover: 'rgb(22, 163, 74)', // green-600
    primaryLight: 'rgb(187, 247, 208)' // green-200
  },
  blue: {
    primary: 'rgb(59, 130, 246)', // blue-500
    primaryHover: 'rgb(37, 99, 235)', // blue-600
    primaryLight: 'rgb(191, 219, 254)' // blue-200
  },
  pink: {
    primary: 'rgb(236, 72, 153)', // pink-500
    primaryHover: 'rgb(219, 39, 119)', // pink-600
    primaryLight: 'rgb(251, 207, 232)' // pink-200
  }
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeColors>(themePresets.red)
  const [isDark, setIsDark] = useState(true)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  const setThemeColor = (color: string) => {
    if (themePresets[color]) {
      setCurrentTheme(themePresets[color])
      
      // Update CSS custom properties
      const root = document.documentElement
      root.style.setProperty('--color-primary', themePresets[color].primary)
      root.style.setProperty('--color-primary-hover', themePresets[color].primaryHover)
      root.style.setProperty('--color-primary-light', themePresets[color].primaryLight)
    }
  }

  const toggleDarkMode = () => {
    setIsDark(!isDark)
  }

  const toggleSettings = () => {
    setIsSettingsOpen(!isSettingsOpen)
  }

  // Initialize CSS variables AND apply dark mode
  React.useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--color-primary', currentTheme.primary)
    root.style.setProperty('--color-primary-hover', currentTheme.primaryHover)
    root.style.setProperty('--color-primary-light', currentTheme.primaryLight)
    
    // Apply dark/light mode to body
    if (isDark) {
      document.body.classList.remove('bg-gray-200', 'text-gray-900')
      document.body.classList.add('bg-slate-950', 'text-white')
    } else {
      document.body.classList.remove('bg-slate-950', 'text-white')
      document.body.classList.add('bg-white', 'text-gray-900')
    }
  }, [currentTheme, isDark]) // ADD isDark to dependency array

  return (
    <ThemeContext.Provider value={{
      currentTheme,
      setThemeColor,
      isDark,
      toggleDarkMode,
      isSettingsOpen,
      toggleSettings
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}