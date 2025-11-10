import { useTheme } from '../context/ThemeContext'

interface SidebarProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

const Sidebar = ({ activeSection, setActiveSection }: SidebarProps) => {
  const { isDark } = useTheme()
  
  const menuItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'about', label: 'About', icon: '👤' },
    { id: 'services', label: 'Services', icon: '⚙️' },
    { id: 'portfolio', label: 'Portfolio', icon: '💼' },
    { id: 'contact', label: 'Contact', icon: '💬' }
  ]

  return (
    <div className={`w-64 h-screen ${isDark ? 'bg-gray-800' : 'bg-gray-200'} p-6 flex flex-col transition-colors duration-300`}>
      {/* Logo Section */}
      <div className="mb-12">
        <div className="flex items-center cursor-pointer" onClick={() => setActiveSection('home')}>
          <div className="relative">
            <div className="w-8 h-8 bg-primary rounded-sm"></div>
            <div className="absolute -top-1 -left-1 w-4 h-4 border-l-2 border-t-2 border-primary"></div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-r-2 border-b-2 border-primary"></div>
          </div>
          <span className="ml-5 text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}">
            <span className='my-own text-4xl'>A</span>
            tomic
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 mb-2 ${
              activeSection === item.id
                ? isDark 
                  ? 'bg-gray-700 text-white' 
                  : 'bg-gray-300 text-gray-900'
                : isDark
                  ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-300'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar