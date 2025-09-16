import { Github, ExternalLink, Star, Code, Database, Globe, Award, Calendar, Users } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'SmartNoteVault',
      description:
        'A full-stack note-taking application with robust user authentication, CRUD functionality, and secure data persistence. Features include JWT-based authentication, password hashing with bcrypt, and a modular API design.',
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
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
      image: 'https://images.pexels.com/photos/6476802/pexels-photo-6476802.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React.js', 'JavaScript', 'Bootstrap', 'useState', 'useEffect'],
      features: ['Dark Mode Toggle', 'Text Transformations', 'Live Preview', 'Real-time Character Count', 'Reading Time Estimation', 'Copy to Clipboard'],
      github: 'https://github.com/uday755/TextUtils',
      demo: 'https://uday755.github.io/TextUtils/',
      featured: true,
      highlights: ['Interactive UI', 'Performance optimization', 'User experience']
    }
  ]

  const additionalProjects = [
    {
      title: 'DSA Practice Platform',
      description: 'Personal platform for practicing Data Structures and Algorithms with 250+ solved problems on LeetCode and GeeksForGeeks',
      technologies: ['C++', 'Java', 'Python', 'Algorithms', 'Data Structures'],
      github: 'https://github.com/uday755',
      type: 'Competitive Programming'
    },
    {
      title: 'Portfolio Website',
      description: 'Modern, responsive portfolio website built with React and Tailwind CSS, featuring dark mode and smooth animations',
      technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'Responsive Design'],
      github: 'https://github.com/uday755/UdaySingh-Portfolio-React',
      type: 'Web Development'
    }
  ]

  const featuredProjects = projects.filter(project => project.featured)
  const otherProjects = projects.filter(project => !project.featured)

  return (
    <section id="projects" className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
            Featured Projects
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-2xl mx-auto">
            A showcase of my recent work and side projects that demonstrate my skills and creativity in full-stack development.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-8">
          <div className="grid lg:grid-cols-2 gap-6">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-slide-up border border-gray-200 dark:border-gray-700"
              >
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      Featured
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="flex gap-2">
                      {project.highlights.map((highlight, idx) => (
                        <span key={idx} className="bg-black/70 text-white px-2 py-1 rounded text-xs">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 mb-3 leading-relaxed text-sm">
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
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-900 dark:hover:bg-gray-600 transition-colors duration-200 text-sm"
                    >
                      <Github className="w-3 h-3" />
                      Source Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200 text-sm"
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

        {/* Additional Projects */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 text-center">
            Other Notable Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {additionalProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 animate-slide-up border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg">
                    <Code className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                    {project.type}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
                  {project.title}
                </h4>

                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded text-xs">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                <div className="flex space-x-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors duration-200"
                  >
                    <Github className="w-4 h-4" />
                    <span className="text-sm">Source Code</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Statistics */}
        <div className="text-center">
          <div className="inline-flex items-center gap-8 bg-white dark:bg-gray-800 px-8 py-4 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="font-medium text-gray-600 dark:text-gray-300">4+ Projects</span>
            </div>
            <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-medium text-gray-600 dark:text-gray-300">Full Stack</span>
            </div>
            <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="font-medium text-gray-600 dark:text-gray-300">Modern Tech</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
