import { ArrowDown, User, Award, Coffee, Heart, GraduationCap, Briefcase, Target, Code } from 'lucide-react'
import { useState, useEffect } from 'react'

const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  
  const roles = [
    'software engineer',
    'full stack developer',
    'web app developer',
    'problem solver',
    'modern tech enthusiast'
  ]
  
  // Typewriter effect with backspacing
  useEffect(() => {
    const currentRole = roles[currentRoleIndex]
    
    if (isTyping) {
      if (currentIndex < currentRole.length) {
        const timer = setTimeout(() => {
          setDisplayText(currentRole.slice(0, currentIndex + 1))
          setCurrentIndex(currentIndex + 1)
        }, 60) // Typing speed (faster)
        
        return () => clearTimeout(timer)
      } else {
        // Finished typing, wait then start backspacing
        const waitTimer = setTimeout(() => {
          setIsTyping(false)
        }, 1500) // Wait 1.5 seconds before backspacing
        
        return () => clearTimeout(waitTimer)
      }
    } else {
      if (currentIndex > 0) {
        const timer = setTimeout(() => {
          setDisplayText(currentRole.slice(0, currentIndex - 1))
          setCurrentIndex(currentIndex - 1)
        }, 30) // Backspacing speed (faster than typing)
        
        return () => clearTimeout(timer)
      } else {
        // Finished backspacing, move to next role
        const nextRoleTimer = setTimeout(() => {
          setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length)
          setIsTyping(true)
        }, 500) // Wait 0.5 seconds before next role
        
        return () => clearTimeout(nextRoleTimer)
      }
    }
  }, [currentIndex, isTyping, currentRoleIndex, roles])

  const handleScroll = () => {
    document.querySelector('#skills').scrollIntoView({ behavior: 'smooth' })
  }



  const stats = [
    { icon: Briefcase, label: 'Years Experience', value: '1+', color: 'from-blue-500 to-blue-600' },
    { icon: Code, label: 'Technologies', value: '25+', color: 'from-green-500 to-green-600' },
    { icon: Award, label: 'Projects Completed', value: '10+', color: 'from-purple-500 to-purple-600' },
    { icon: Target, label: 'DSA Problems', value: '250+', color: 'from-orange-500 to-orange-600' }
  ]

  const achievements = [
    'Secured 97.225 percentile out of 1.15 Million candidates in JEE Mains 2019',
    'Completed 250+ Data Structures and Algorithms coding questions on LeetCode and GeeksForGeeks',
    'Bachelor of Technology in Computer Science from IIT Guwahati',
    'Specialized in Full Stack Development and Modern Web Technologies'
  ]

  return (
    <section id="home" className="min-h-screen py-12 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>
      
      {/* Animated Background Shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-200 to-purple-200 dark:from-blue-800 dark:to-purple-800 rounded-full animate-float opacity-20 blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-purple-200 to-pink-200 dark:from-purple-800 dark:to-pink-800 rounded-full animate-float opacity-20 blur-xl" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-20 w-16 h-16 bg-gradient-to-r from-green-200 to-blue-200 dark:from-green-800 dark:to-blue-800 rounded-full animate-float opacity-20 blur-xl" style={{ animationDelay: '4s' }}></div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200/20 to-transparent dark:from-transparent dark:via-gray-700/20 dark:to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Hero Section */}
        <div className="flex items-center min-h-[60vh] mb-16">
          <div className="text-left animate-fade-in space-y-8 max-w-4xl">
                        {/* Greeting */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 dark:text-white leading-tight">
                <span className="text-blue-600 dark:text-blue-400">Hi</span>
                <span className="text-gray-600 dark:text-gray-400">, I'm </span>
                <span className="text-green-600 dark:text-green-400">Uday</span>
                <span className="text-gray-600 dark:text-gray-400"> here</span>
                <span className="text-yellow-600 dark:text-yellow-400">:</span>
              </h1>
              
              {/* Typewriter effect with backspacing */}
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight min-w-max">
                <span className="bg-gradient-to-tl from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent">
                  {displayText}
                </span>
                <span className="inline-block w-1 h-8 bg-white ml-1 animate-pulse"></span>
              </h2>
            </div>
            
            {/* Title & Description */}
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl text-gray-500 dark:text-gray-300 font-semibold">
                Software Engineer & Full Stack Developer
              </h2>
              
              <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl">
                Passionate about creating innovative solutions and building scalable applications. 
                I specialize in modern web technologies and love turning complex problems into simple, beautiful designs.
              </p>
            </div>


          </div>
        </div>

        {/* About Section */}
        <div className="max-w-6xl mx-auto">

          <div className="grid lg:grid-cols-2 gap-6 items-start">
            {/* Content */}
            <div className="animate-slide-up space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Professional Journey
                </h3>
                <div className="space-y-3 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  <p>
                    I'm a passionate Software Engineer currently working at FirstHive, specializing in CDP+AI Data Platform development. 
                    With over 1 year of experience, I've developed expertise in creating innovative web applications and software solutions.
                  </p>
                  <p>
                    My journey in technology began with a strong foundation in Computer Science from IIT Guwahati, where I developed 
                    a deep understanding of data structures, algorithms, and software engineering principles. I've completed 250+ 
                    DSA problems on competitive programming platforms, demonstrating my problem-solving abilities.
                  </p>
                  <p>
                    I believe in writing clean, efficient code and creating user experiences that are both functional and beautiful. 
                    My approach combines technical expertise with creative problem-solving to deliver solutions that exceed expectations.
                  </p>
                </div>
              </div>

              {/* Core Competencies */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Core Competencies
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {['Full Stack Development', 'React.js & Redux', 'Spring Boot & Java', 'Database Design', 'RESTful APIs', 'Agile Development'].map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats & Achievements */}
            <div className="space-y-4 animate-slide-up">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-600"
                  >
                    <div className={`inline-flex items-center justify-center w-10 h-10 bg-gradient-to-r ${stat.color} rounded-lg mb-3`}>
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 font-medium text-xs">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Achievements */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  Key Achievements
                </h4>
                <div className="space-y-2">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="text-center mt-12">
          <button 
            onClick={handleScroll}
            className="p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 group"
          >
            <ArrowDown className="w-6 h-6 text-gray-400 group-hover:text-blue-500" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero