import { useState, useEffect } from 'react'
import { Home, Code, Briefcase, FolderOpen, GraduationCap, Mail, ChevronLeft, ChevronRight, Moon, Sun } from 'lucide-react'

const Header = ({ darkMode, toggleDarkMode, onCollapseChange }) => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

         const sections = ['home', 'experience', 'projects', 'skills', 'education', 'contact']
      const currentSection = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (currentSection) {
        setActiveSection(currentSection)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

         const navItems = [
           { name: 'Home', href: '#home', icon: Home },
           { name: 'Experience', href: '#experience', icon: Briefcase },
           { name: 'Projects', href: '#projects', icon: FolderOpen },
           { name: 'Skills', href: '#skills', icon: Code },
           { name: 'Education', href: '#education', icon: GraduationCap },
           { name: 'Contact', href: '#contact', icon: Mail }
         ]

  const handleNavClick = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const toggleCollapse = () => {
    const newCollapsedState = !isCollapsed
    setIsCollapsed(newCollapsedState)
    // Notify parent component of collapse state change
    if (onCollapseChange) {
      onCollapseChange(newCollapsedState)
    }
  }

  return (
    <>
      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full bg-white dark:bg-gray-900 shadow-2xl transition-all duration-300 ease-in-out z-40 border-r border-gray-200 dark:border-gray-700 ${isCollapsed ? 'w-20' : 'w-72'}`}>
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 relative">
          <div className="flex items-center justify-between">
            {!isCollapsed && (
              <div>
                <h3 className="text-base font-bold text-gray-800 dark:text-white">Uday Singh</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Software Engineer @ <span className="font-semibold">FirstHive</span></p>
                <p className="text-xs text-gray-500 dark:text-gray-400">B.Tech CSE @ <span className="font-semibold">IIT Guwahati</span></p>
              </div>
            )}
            {isCollapsed && (
              <div className="mx-auto">
                <div className="w-10 h-10 bg-gradient-to-tl from-blue-700 to-blue-900 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  US
                </div>
              </div>
            )}
          </div>

          {/* Collapse Toggle Icon - positioned in the middle of the header */}
          <button
            onClick={toggleCollapse}
            className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-gray-900 rounded-full border-2 border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-110"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <ChevronRight className="w-3 h-3 text-white" />
            ) : (
              <ChevronLeft className="w-3 h-3 text-white" />
            )}
          </button>
        </div>

        {/* Navigation Items */}
        <div className="p-3 flex-1 overflow-y-auto">
          <nav className="space-y-1">
            {navItems.map(item => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all duration-200 group relative ${activeSection === item.href.substring(1)
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 shadow'
                    : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                title={isCollapsed ? item.name : ''}
              >
                <div className={`p-1 rounded-lg transition-all duration-200 ${activeSection === item.href.substring(1)
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                  }`}>
                  <item.icon className="w-4 h-4" />
                </div>
                {!isCollapsed && <span className="text-sm">{item.name}</span>}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Top Header Bar */}
      <header className={`fixed top-0 right-0 z-30 transition-all duration-300 ${isCollapsed ? 'left-20' : 'left-72'
        } ${scrolled ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-200/20 dark:border-gray-700/20' : 'bg-transparent'}`}>
        <div className="px-6">
          <div className="flex items-center justify-between h-14">
            <h1 className="text-base font-semibold text-gray-800 dark:text-white capitalize">
              {activeSection === 'home' ? 'Portfolio' : activeSection}
            </h1>
            <div className="flex items-center gap-4">
              {/* Theme Toggle Button */}
              <button
                onClick={toggleDarkMode}
                className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-yellow-500" />
                ) : (
                  <Moon className="w-4 h-4 text-gray-600" />
                )}
              </button>
            </div>
          </div>

        </div>

      </header>

      {/* Content Wrapper */}
      <div className={`transition-all duration-300 ${isCollapsed ? 'ml-20' : 'ml-72'}`}>
        {/* This space offsets the content */}
      </div>
    </>
  )
}

export default Header

