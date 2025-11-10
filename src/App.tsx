import { useState } from 'react'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import About from './components/About'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import SettingsPanel from './components/SettingsPanel'
import PageTransition from './components/PageTransition'

const AppContent = () => {
  const [activeSection, setActiveSection] = useState('home')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { toggleSettings, toggleDarkMode, isSettingsOpen, isDark } = useTheme()

const renderMainContent = () => {
    switch (activeSection) {
      case 'home':
        return <MainContent />
      case 'about':
        return <About />
      case 'services':
        return <Services />
      case 'portfolio':
        return <Portfolio />
      case 'contact':
        return <Contact />
      default:
        return <MainContent />
    }
  }

  const handleSectionChange = (section: string) => {
    setActiveSection(section)
    setIsMobileMenuOpen(false)
  }

  return (
    <div className={`min-h-screen flex transition-colors duration-300 ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-gray-900'}`}>
      <Sidebar activeSection={activeSection} setActiveSection={handleSectionChange} />

      {/* FIXED: Removed relative, kept flex-1 and overflow-hidden */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Persistent Settings and Theme Icons - slides with panel */}
        <div 
          className={`absolute top-6 right-6 z-50 flex flex-col gap-3 transition-transform duration-300 ease-in-out ${
            isSettingsOpen ? 'translate-x-[-240px]' : 'translate-x-0'
          }`}
        >
          <button
            onClick={toggleSettings}
            className="settings-toggle-button w-10 h-10 bg-gray-800/50 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-700/50 transition-all duration-200 group"
          >
            <svg className="w-5 h-5 text-gray-300 spin-slow group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        
          <button
            onClick={toggleDarkMode}
            className="theme-toggle-button w-10 h-10 bg-gray-800/50 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-700/50 transition-all duration-200 group"
          >
            <svg className="w-5 h-5 text-gray-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>
        </div>

        {/* Settings Panel */}
        <SettingsPanel />
        
        {/* Page Content with Transitions - now properly contained */}
        <PageTransition pageKey={activeSection}>
          {renderMainContent()}
        </PageTransition>
      </div>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App