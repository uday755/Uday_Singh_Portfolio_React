import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'

import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'


function App() {
  const [darkMode, setDarkMode] = useState(false) // Default to light mode
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true)

  // Initialize sidebar state based on screen size
  useEffect(() => {
    const isDesktop = window.innerWidth >= 1024 // lg breakpoint
    if (isDesktop) {
      setIsSidebarCollapsed(false) // Open on desktop by default
    } else {
      setIsSidebarCollapsed(true) // Collapsed on mobile by default
    }
  }, [])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleSidebarCollapse = (collapsed) => {
    setIsSidebarCollapsed(collapsed)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        onCollapseChange={handleSidebarCollapse}
      />
      
      {/* Main Content with dynamic spacing for sidebar */}
      <div className={`transition-all duration-300 ${isSidebarCollapsed ? 'ml-0 lg:ml-16' : 'ml-0 lg:ml-72'}`}>
        <main>
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
      </div>
    </div>
  )
}

export default App