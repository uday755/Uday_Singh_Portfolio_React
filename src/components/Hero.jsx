import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react'

const Hero = () => {
  const handleScroll = () => {
    document.querySelector('#about').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary-200 dark:bg-primary-800 rounded-full animate-float opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-secondary-200 dark:bg-secondary-800 rounded-full animate-float opacity-20" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-20 w-12 h-12 bg-primary-300 dark:bg-primary-700 rounded-full animate-float opacity-20" style={{ animationDelay: '4s' }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center animate-fade-in">
          {/* Profile Image */}

          {/* Main Content */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 dark:text-white mb-6">
            Hi, I'm <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">Uday Singh</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4">
            Software Engineer & Full Stack Developer
          </p>
          
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Passionate about creating innovative solutions and building scalable applications. 
            I specialize in modern web technologies and love turning complex problems into simple, beautiful designs.
          </p>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-8">
            <a href="https://github.com/uday755" target="_blank" rel="noopener noreferrer" 
               className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
              <Github className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </a>
            <a href="https://www.linkedin.com/in/uday-singh-69025723a/" target="_blank" rel="noopener noreferrer"
               className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
              <Linkedin className="w-6 h-6 text-blue-600" />
            </a>
            <a href="mailto:udaysinghdev29@gmail.com"
               className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
              <Mail className="w-6 h-6 text-red-500" />
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-full font-semibold hover:from-primary-600 hover:to-secondary-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              Get In Touch
            </button>
            <button className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full font-semibold border-2 border-gray-200 dark:border-gray-600 hover:border-primary-500 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2">
              <Download size={20} />
              Download Resume
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button 
          onClick={handleScroll}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <ArrowDown className="w-6 h-6 text-gray-400" />
        </button>
      </div>
    </section>
  )
}

export default Hero