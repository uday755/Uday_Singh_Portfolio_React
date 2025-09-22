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
    { icon: Award, label: 'Hands on Projects', value: '10+', color: 'from-purple-500 to-purple-600' },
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
        {/* Hero Section - Mobile Layout (unchanged) */}
        <div className="flex items-center min-h-[50vh] sm:min-h-[45vh] py-6 sm:py-8 lg:hidden">
          <div className="text-left animate-fade-in space-y-4 sm:space-y-6 max-w-4xl w-full">
            {/* Greeting */}
            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 dark:text-white leading-tight">
                <span className="text-blue-600 dark:text-blue-400">Hi</span>
                <span className="text-gray-600 dark:text-gray-400">, I'm </span>
                <span className="text-green-600 dark:text-green-400">Uday</span>
                <span className="text-gray-600 dark:text-gray-400"> here</span>
                <span className="text-yellow-600 dark:text-yellow-400">:</span>
              </h1>
              
              {/* Typewriter effect with backspacing */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                <span className="bg-gradient-to-tl from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent">
                  {displayText}
                </span>
                <span className="inline-block w-1 h-6 sm:h-8 bg-white ml-1 animate-pulse"></span>
              </h2>
            </div>
            
            {/* Title & Description */}
            <div className="space-y-3 sm:space-y-4">
              <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-500 dark:text-gray-300 font-semibold">
                Software Engineer & Full Stack Developer
              </h2>
              
              <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl">
                Passionate about creating innovative solutions and building scalable applications. 
                I specialize in modern web technologies and love turning complex problems into simple, beautiful designs.
              </p>
            </div>
          </div>
        </div>

        {/* Desktop Hero Section */}
        <div className="hidden lg:flex flex-col min-h-[50vh] py-6 sm:py-8 lg:py-12">
          <div className="text-left animate-fade-in space-y-4 sm:space-y-6 lg:space-y-8 mb-8 lg:mb-12">
            {/* Greeting */}
            <div className="space-y-3 sm:space-y-4 lg:space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold text-gray-900 dark:text-white leading-tight">
                <span className="text-blue-600 dark:text-blue-400">Hi</span>
                <span className="text-gray-600 dark:text-gray-400">, I'm </span>
                <span className="text-green-600 dark:text-green-400">Uday</span>
                <span className="text-gray-600 dark:text-gray-400"> here</span>
                <span className="text-yellow-600 dark:text-yellow-400">:</span>
              </h1>
              
              {/* Typewriter effect with backspacing */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                <span className="bg-gradient-to-tl from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent">
                  {displayText}
                </span>
                <span className="inline-block w-1 h-6 sm:h-8 lg:h-10 bg-white ml-1 animate-pulse"></span>
              </h2>
            </div>
            
            {/* Title & Description */}
            <div className="space-y-3 sm:space-y-4 lg:space-y-6">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-500 dark:text-gray-300 font-semibold">
                Software Engineer & Full Stack Developer
              </h2>
              
              <p className="text-sm sm:text-base lg:text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl lg:max-w-3xl">
                Passionate about creating innovative solutions and building scalable applications. 
                I specialize in modern web technologies and love turning complex problems into simple, beautiful designs.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Professional Journey Card */}
        <div className="lg:hidden max-w-6xl mx-auto mt-4 sm:mt-6">
          <div className="flex justify-end">
            <div className="w-full max-w-md lg:max-w-lg animate-slide-up">
              <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                    Professional Journey
                  </h3>
                </div>
                
                <div className="space-y-3 sm:space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-xs sm:text-sm">
                      I'm a passionate Software Engineer currently working at <span className="font-semibold text-blue-600 dark:text-blue-400">FirstHive</span>, 
                      specializing in <span className="font-semibold text-purple-600 dark:text-purple-400">CDP+AI Data Platform</span> development. 
                      With over 1 year of experience, I've developed expertise in creating innovative web applications and software solutions.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-xs sm:text-sm">
                      My journey in technology began with a strong foundation in Computer Science from <span className="font-semibold text-green-600 dark:text-green-400">IIT Guwahati</span>, 
                      where I developed a deep understanding of data structures, algorithms, and software engineering principles. 
                      I've completed <span className="font-semibold text-orange-600 dark:text-orange-400">250+ DSA problems</span> on competitive programming platforms.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-xs sm:text-sm">
                      I believe in writing clean, efficient code and creating user experiences that are both functional and beautiful. 
                      My approach combines technical expertise with creative problem-solving to deliver solutions that exceed expectations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* About Section - Desktop Layout */}
        <div className="max-w-7xl mx-auto mt-6 sm:mt-8 lg:mt-16">
          {/* Desktop Layout - Professional Journey + Stats Horizontal */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-6 lg:gap-8 xl:gap-12 items-start mb-8 lg:mb-12">
            {/* Professional Journey Card - Desktop */}
            <div className="animate-slide-up">
              <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 lg:p-8 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
                    Professional Journey
                  </h3>
                </div>
                
                <div className="space-y-4 lg:space-y-5 text-gray-600 dark:text-gray-300 leading-relaxed">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm lg:text-base">
                      I'm a passionate Software Engineer currently working at <span className="font-semibold text-blue-600 dark:text-blue-400">FirstHive</span>, 
                      specializing in <span className="font-semibold text-purple-600 dark:text-purple-400">CDP+AI Data Platform</span> development. 
                      With over 1 year of experience, I've developed expertise in creating innovative web applications and software solutions.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm lg:text-base">
                      My journey in technology began with a strong foundation in Computer Science from <span className="font-semibold text-green-600 dark:text-green-400">IIT Guwahati</span>, 
                      where I developed a deep understanding of data structures, algorithms, and software engineering principles. 
                      I've completed <span className="font-semibold text-orange-600 dark:text-orange-400">250+ DSA problems</span> on competitive programming platforms.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm lg:text-base">
                      I believe in writing clean, efficient code and creating user experiences that are both functional and beautiful. 
                      My approach combines technical expertise with creative problem-solving to deliver solutions that exceed expectations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid - Desktop */}
            <div className="animate-slide-up">
              <div className="grid grid-cols-2 gap-4 lg:gap-6 h-full">
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className="bg-transparent p-6 lg:p-8 rounded-xl text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-600 flex flex-col justify-center"
                  >
                    <div className={`inline-flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-r ${stat.color} rounded-lg mb-3 lg:mb-4`}>
                      <stat.icon className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                    </div>
                    <div className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 font-medium text-sm">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Layout - Core Competencies + Key Achievements Horizontal */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-6 lg:gap-8 xl:gap-12 items-start">
            {/* Core Competencies - Desktop */}
            <div className="animate-slide-up">
              <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 lg:p-8 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
                    <Code className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <h4 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-white">
                    Core Competencies
                  </h4>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
                  {[
                    { skill: 'Full Stack Development', color: 'from-blue-500 to-blue-600' },
                    { skill: 'React.js & Redux', color: 'from-cyan-500 to-cyan-600' },
                    { skill: 'Spring Boot & Java', color: 'from-orange-500 to-orange-600' },
                    { skill: 'Database Design', color: 'from-purple-500 to-purple-600' },
                    { skill: 'RESTful APIs', color: 'from-green-500 to-green-600' },
                    { skill: 'Agile Development', color: 'from-pink-500 to-pink-600' }
                  ].map((item, index) => (
                    <div key={item.skill} className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200">
                      <div className={`w-3 h-3 bg-gradient-to-r ${item.color} rounded-full`}></div>
                      <span className="text-sm lg:text-base font-medium text-gray-700 dark:text-gray-300">{item.skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Key Achievements - Desktop */}
            <div className="animate-slide-up">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-6 lg:p-8 rounded-xl border border-blue-200 dark:border-blue-800 h-full">
                <h4 className="text-lg lg:text-xl font-semibold text-gray-900 dark:text-white mb-4 lg:mb-6 flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 lg:w-6 lg:h-6 text-blue-600" />
                  Key Achievements
                </h4>
                <div className="space-y-3 lg:space-y-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start gap-3 text-sm lg:text-base text-gray-700 dark:text-gray-300">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Layout - Unchanged */}
          <div className="lg:hidden grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
            {/* Content */}
            <div className="animate-slide-up order-2 lg:order-1">
              {/* Core Competencies Card */}
              <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
                    <Code className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                    Core Competencies
                  </h4>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  {[
                    { skill: 'Full Stack Development', color: 'from-blue-500 to-blue-600' },
                    { skill: 'React.js & Redux', color: 'from-cyan-500 to-cyan-600' },
                    { skill: 'Spring Boot & Java', color: 'from-orange-500 to-orange-600' },
                    { skill: 'Database Design', color: 'from-purple-500 to-purple-600' },
                    { skill: 'RESTful APIs', color: 'from-green-500 to-green-600' },
                    { skill: 'Agile Development', color: 'from-pink-500 to-pink-600' }
                  ].map((item, index) => (
                    <div key={item.skill} className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200">
                      <div className={`w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r ${item.color} rounded-full`}></div>
                      <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">{item.skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats & Achievements */}
            <div className="space-y-4 animate-slide-up order-1 lg:order-2">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className="bg-transparent p-4 sm:p-6 rounded-xl text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-600"
                  >
                    <div className={`inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r ${stat.color} rounded-lg mb-2 sm:mb-3`}>
                      <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 font-medium text-xs">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Achievements */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-3 sm:p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <h4 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-2 sm:mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  Key Achievements
                </h4>
                <div className="space-y-1 sm:space-y-2">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero