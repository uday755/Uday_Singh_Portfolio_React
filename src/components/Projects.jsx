import { Github, ExternalLink, Star, Award } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'SmartNoteVault',
      description:
        'A full-stack note-taking application with robust user authentication, CRUD functionality, and secure data persistence. Features include JWT-based authentication, password hashing with bcrypt, and a modular API design.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'bcrypt', 'Bootstrap'],
      features: ['User Authentication (Sign Up/Login)', 'Full CRUD Operations', 'Secure Password Hashing', 'MongoDB Atlas Integration', 'Express Router API Endpoints'],
      github: 'https://github.com/uday755/SmartNoteVault',
      demo: 'https://smart-note-vault.netlify.app',
      featured: true,
      highlights: ['Full-stack development', 'Security implementation', 'Database design']
    },
    {
      title: 'TextUtils',
      description:
        'A comprehensive text manipulation application with advanced features including case conversion, space removal, live preview, and real-time character analysis. Built with modern React practices and responsive design.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      technologies: ['React.js', 'JavaScript', 'Bootstrap', 'useState', 'useEffect'],
      features: ['Dark Mode Toggle', 'Text Transformations', 'Live Preview', 'Real-time Character Count', 'Reading Time Estimation', 'Copy to Clipboard'],
      github: 'https://github.com/uday755/TextUtils',
      demo: 'https://uday755.github.io/TextUtils/',
      featured: true,
      highlights: ['Interactive UI', 'Performance optimization', 'User experience']
    }
  ]

  const featuredProjects = projects.filter(project => project.featured)

  return (
    <section id="projects" className="py-6 sm:py-8 lg:py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">
            Featured Projects
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto px-4">
            A showcase of my recent work and side projects that demonstrate my skills and creativity in full-stack development.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-6 sm:mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up border border-gray-200 dark:border-gray-700"
              >
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-40 sm:h-48 object-cover"
                  />
                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium flex items-center gap-1">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="hidden sm:inline">Featured</span>
                    </span>
                  </div>
                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4">
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {project.highlights.map((highlight, idx) => (
                        <span key={idx} className="bg-black/70 text-white px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 mb-3 leading-relaxed text-xs sm:text-sm">
                    {project.description}
                  </p>

                  <div className="mb-3">
                    <h4 className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                      <Award className="w-3 h-3 text-blue-500" />
                      Key Features:
                    </h4>
                    <div className="space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2"
                        >
                          <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                          <span className="line-clamp-1">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-transparent text-gray-700 dark:text-gray-300 rounded-full text-xs border border-gray-200 dark:border-gray-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-row gap-2 sm:gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-3 py-1.5 bg-transparent text-green-600 dark:text-green-400 rounded-lg border border-green-500 dark:border-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all duration-200 text-xs sm:text-sm"
                    >
                      <Github className="w-3 h-3" />
                      Source Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-3 py-1.5 bg-transparent text-blue-600 dark:text-blue-400 rounded-lg border border-blue-500 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 text-xs sm:text-sm"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Projects
