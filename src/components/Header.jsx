import { useState, useEffect } from 'react'
import { Home, Code, Briefcase, FolderOpen, GraduationCap, Mail, ChevronLeft, ChevronRight, Moon, Sun, Github, Linkedin, Globe, Twitter, Instagram } from 'lucide-react'

const Header = ({ darkMode, toggleDarkMode, onCollapseChange }) => {
  const [isCollapsed, setIsCollapsed] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isDesktop, setIsDesktop] = useState(false)
  const [hasUserInteracted, setHasUserInteracted] = useState(false)

  // Handle screen size changes
  useEffect(() => {
    const checkScreenSize = () => {
      const desktop = window.innerWidth >= 1024 // lg breakpoint
      setIsDesktop(desktop)
    }

    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  // Set initial state based on screen size (only once on mount)
  useEffect(() => {
    const isDesktop = window.innerWidth >= 1024
    if (isDesktop && !hasUserInteracted) {
      setIsCollapsed(false)
      if (onCollapseChange) {
        onCollapseChange(false)
      }
    }
  }, [hasUserInteracted, onCollapseChange])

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

         const codingLinks = [
           {
             icon: Github,
             label: 'GitHub',
             url: 'https://github.com/uday755',
             color: 'hover:text-gray-800 dark:hover:text-white'
           },
           {
             icon: Code,
             label: 'LeetCode',
             url: 'https://leetcode.com/uday755/',
             color: 'hover:text-orange-600'
           },
           {
             icon: Globe,
             label: 'GeeksforGeeks',
             url: 'https://auth.geeksforgeeks.org/user/uday755',
             color: 'hover:text-green-600'
           }
         ]

         const socialLinks = [
           {
             icon: Linkedin,
             label: 'LinkedIn',
             url: 'https://linkedin.com/in/uday-singh-69025723a',
             color: 'hover:text-blue-600',
             showOnMobile: true,
             showOnDesktop: true
           },
           {
             icon: Twitter,
             label: 'Twitter/X',
             url: 'https://twitter.com/udaysingh755',
             color: 'hover:text-blue-400',
             showOnMobile: true,
             showOnDesktop: true
           },
           {
             icon: Instagram,
             label: 'Instagram',
             url: 'https://instagram.com/udaysingh755',
             color: 'hover:text-pink-500',
             showOnMobile: true,
             showOnDesktop: false
           }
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
    setHasUserInteracted(true) // Mark that user has manually interacted
    // Notify parent component of collapse state change
    if (onCollapseChange) {
      onCollapseChange(newCollapsedState)
    }
  }

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {!isCollapsed && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      {/* Sidebar - Hidden on mobile, visible on lg+ screens */}
      <div className={`hidden lg:block fixed top-0 left-0 h-full bg-white dark:bg-gray-900 shadow-2xl transition-all duration-300 ease-in-out z-40 border-r border-gray-200 dark:border-gray-700 ${
        isCollapsed ? 'w-16' : 'w-72'
      } flex flex-col`}>
        {/* Sidebar Header */}
        <div className={`border-b border-gray-200 dark:border-gray-700 relative ${isCollapsed ? 'p-2' : 'p-4'}`}>
          <div className="flex items-center justify-center">
            <div className="w-10 h-10 bg-gradient-to-tl from-blue-700 to-blue-900 rounded-full flex items-center justify-center text-white font-bold text-sm">
              US
            </div>
            {!isCollapsed && (
              <div className="ml-3">
                <h3 className="text-base font-bold text-gray-800 dark:text-white">Uday Singh</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Software Engineer @ <span className="font-semibold">FirstHive</span></p>
                <p className="text-xs text-gray-500 dark:text-gray-400">B.Tech CSE @ <span className="font-semibold">IIT Guwahati</span></p>
              </div>
            )}
          </div>

          {/* Collapse Toggle Icon - Hidden on mobile */}
          <button
            onClick={toggleCollapse}
            className="hidden lg:flex absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-gray-900 rounded-full border-2 border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 items-center justify-center hover:scale-110"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <ChevronRight className="w-3 h-3 text-white" />
            ) : (
              <ChevronLeft className="w-3 h-3 text-white" />
            )}
          </button>
        </div>

        {/* Main Content Area with Navigation and Social Links */}
        <div className={`flex-1 flex flex-col justify-between min-h-0 ${isCollapsed ? 'p-2' : 'p-3'}`}>
          {/* Navigation Items */}
          <nav className="space-y-1 overflow-y-auto">
            {navItems.map(item => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className={`w-full flex items-center rounded-lg text-sm transition-all duration-200 group relative ${
                  isCollapsed ? 'justify-center px-2 py-3' : 'gap-3 px-3 py-3'
                } ${
                  activeSection === item.href.substring(1)
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
                title={isCollapsed ? item.name : ''}
              >
                <div className={`p-1 rounded-lg transition-all duration-200 ${
                  activeSection === item.href.substring(1)
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                }`}>
                  <item.icon className="w-4 h-4" />
                </div>
                {!isCollapsed && <span className="text-sm">{item.name}</span>}
              </button>
            ))}
          </nav>

          {/* Coding and Social Links - Pushed to Bottom */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6 space-y-6">
            {/* Coding Platforms */}
            <div>
              {!isCollapsed && (
                <p className="text-sm font-medium text-black dark:text-white mb-3">Coding Platforms</p>
              )}
              <div className={`${isCollapsed ? 'flex flex-col items-center space-y-3' : 'flex flex-col space-y-2'}`}>
                {codingLinks.map((coding, index) => (
                  <a
                    key={index}
                    href={coding.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-500 dark:text-gray-400 ${coding.color} transition-colors duration-200 ${
                      isCollapsed ? '' : 'flex items-center gap-2'
                    }`}
                    title={coding.label}
                  >
                    <coding.icon className="w-5 h-5" />
                    {!isCollapsed && <span className="text-sm">{coding.label}</span>}
                  </a>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div>
              {!isCollapsed && (
                <p className="text-sm font-medium text-black dark:text-white mb-3">Social Media</p>
              )}
              <div className={`${isCollapsed ? 'flex flex-col items-center space-y-3' : 'flex flex-col space-y-2'}`}>
                {socialLinks.filter(social => social.showOnDesktop).map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-500 dark:text-gray-400 ${social.color} transition-colors duration-200 ${
                      isCollapsed ? '' : 'flex items-center gap-2'
                    }`}
                    title={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                    {!isCollapsed && <span className="text-sm">{social.label}</span>}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu - Only visible on mobile */}
      <div className={`lg:hidden fixed top-0 left-0 h-full bg-white dark:bg-gray-900 shadow-2xl transition-all duration-300 ease-in-out z-40 border-r border-gray-200 dark:border-gray-700 ${
        isCollapsed ? '-translate-x-full' : 'translate-x-0 w-64'
      } flex flex-col`}>
        {/* Mobile Sidebar Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 relative">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-gray-800 dark:text-white">Uday Singh</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Software Engineer @ <span className="font-semibold">FirstHive</span></p>
              <p className="text-xs text-gray-500 dark:text-gray-400">B.Tech CSE @ <span className="font-semibold">IIT Guwahati</span></p>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setIsCollapsed(true)}
            className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-gray-900 rounded-full border-2 border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-110"
            aria-label="Close menu"
          >
            <ChevronLeft className="w-3 h-3 text-white" />
          </button>
        </div>

        {/* Mobile Main Content Area with Navigation and Social Links */}
        <div className="p-3 flex-1 flex flex-col justify-between min-h-0">
          {/* Mobile Navigation Items */}
          <nav className="space-y-1 overflow-y-auto">
            {navItems.map(item => (
              <button
                key={item.name}
                onClick={() => {
                  handleNavClick(item.href)
                  setIsCollapsed(true) // Close mobile menu after navigation
                }}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all duration-200 group relative ${
                  activeSection === item.href.substring(1)
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <div className={`p-1 rounded-lg transition-all duration-200 ${
                  activeSection === item.href.substring(1)
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                }`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <span className="text-sm">{item.name}</span>
              </button>
            ))}
          </nav>
          
          {/* Mobile Coding and Social Links - Pushed to Bottom */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6 space-y-6">
            {/* Mobile Coding Platforms */}
            <div>
              <p className="text-sm font-medium text-black dark:text-white mb-3">Coding Platforms</p>
              <div className="flex flex-col space-y-2">
                {codingLinks.map((coding, index) => (
                  <a
                    key={index}
                    href={coding.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 text-gray-500 dark:text-gray-400 ${coding.color} transition-colors duration-200`}
                  >
                    <coding.icon className="w-5 h-5" />
                    <span className="text-sm">{coding.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Mobile Social Media */}
            <div>
              <p className="text-sm font-medium text-black dark:text-white mb-3">Social Media</p>
              <div className="flex flex-col space-y-2">
                {socialLinks.filter(social => social.showOnMobile).map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 text-gray-500 dark:text-gray-400 ${social.color} transition-colors duration-200`}
                  >
                    <social.icon className="w-5 h-5" />
                    <span className="text-sm">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Header Bar - Full width on mobile, offset on desktop */}
      <header className={`fixed top-0 right-0 z-30 transition-all duration-300 ${
        isCollapsed ? 'left-0 lg:left-16' : 'left-0 lg:left-72'
      } ${scrolled ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-200/20 dark:border-gray-700/20' : 'bg-transparent'}`}>
        <div className="px-4 lg:px-6">
          <div className="flex items-center justify-between h-12 lg:h-14">
            <h1 className="text-sm lg:text-base font-semibold text-gray-800 dark:text-white capitalize">
              {activeSection === 'home' ? 'Portfolio' : activeSection}
            </h1>
            <div className="flex items-center gap-2 lg:gap-4">
              {/* Mobile Menu Button - Only visible on mobile */}
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="lg:hidden p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700"
                aria-label="Toggle menu"
              >
                <div className="w-4 h-4 flex flex-col justify-center space-y-1">
                  <div className="w-full h-0.5 bg-gray-600 dark:bg-gray-300"></div>
                  <div className="w-full h-0.5 bg-gray-600 dark:bg-gray-300"></div>
                  <div className="w-full h-0.5 bg-gray-600 dark:bg-gray-300"></div>
                </div>
              </button>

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

      {/* Content Wrapper - No offset on mobile, offset on desktop */}
      <div className={`transition-all duration-300 ${isCollapsed ? 'ml-0' : 'ml-0 lg:ml-72'}`}>
        {/* This space offsets the content */}
      </div>
    </>
  )
}

export default Header

