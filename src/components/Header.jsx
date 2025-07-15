import { useState, useEffect } from 'react'
import { Home, User, Code, Briefcase, FolderOpen, GraduationCap, Mail, ChevronLeft, ChevronRight } from 'lucide-react'

const Header = () => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact']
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
    { name: 'About', href: '#about', icon: User },
    { name: 'Skills', href: '#skills', icon: Code },
    { name: 'Experience', href: '#experience', icon: Briefcase },
    { name: 'Projects', href: '#projects', icon: FolderOpen },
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
    setIsCollapsed(!isCollapsed)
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
                <p className="text-xs text-gray-500 dark:text-gray-400">Software Engineer @ FirstHive</p>
              </div>
            )}
            {/* <div className={`${isCollapsed ? 'mx-auto' : ''}`}>
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                US
              </div>
            </div> */}
          </div>

          {/* Collapse Toggle Icon */}
          <button
            onClick={toggleCollapse}
            className="absolute top-2 right-2 p-1 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4 text-black dark:text-white" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-black dark:text-white" />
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
                    ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 shadow'
                    : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                title={isCollapsed ? item.name : ''}
              >
                <div className={`p-1 rounded-lg transition-all duration-200 ${activeSection === item.href.substring(1)
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 group-hover:bg-primary-100 dark:group-hover:bg-primary-900/30 group-hover:text-primary-600 dark:group-hover:text-primary-400'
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
            <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Available for hire</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 transition-all duration-300"
            style={{ width: `${Math.min(100, (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)}%` }}
          ></div>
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
