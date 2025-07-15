import { Code, Database, Server, Smartphone, Globe, Settings } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: 'Frontend Development',
      skills: [
        'React.js',
        'Redux',
        'Redux Toolkit',
        'Tailwind CSS',
        'React Bootstrap',
        'Bootstrap',
        'JavaScript (ES6+)',
        'HTML5 & CSS3',
      ]
    },
    {
      icon: Server,
      title: 'Backend Development',
      skills: [
        'Spring Boot',
        'Java',
        'Node.js',
        'Express.js',
        'Spring MVC',
        'REST APIs',
      ]
    },
    {
      icon: Database,
      title: 'Database & Cloud',
      skills: [
        'MongoDB',
        'MySQL',
        'AWS',
        'Firebase',
      ]
    },
    {
      icon: Settings,
      title: 'Tools & Others',
      skills: [
        'Git & GitHub',
        'Webpack',
        'Jest',
        'Figma',
        'Agile/Scrum',
        'CI/CD',
        'Linux',
        'Postman'
      ]
    }
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and areas of expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg mr-4">
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="bg-gray-50 dark:bg-gray-700 px-4 py-3 rounded-lg text-center hover:bg-gradient-to-r hover:from-primary-50 hover:to-secondary-50 dark:hover:from-primary-900/20 dark:hover:to-secondary-900/20 transition-all duration-300 transform hover:scale-105"
                  >
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 text-center">
            Additional Technologies
          </h3>
          
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {[
              'Sass/SCSS', 'Bootstrap', 'Material-UI', 'Styled Components',
              'Socket.io', 'JWT', 'OAuth', 'Stripe API', 'PayPal API',
              'Elasticsearch', 'RabbitMQ', 'Nginx', 'Apache', 'Vercel',
              'Netlify', 'Heroku', 'DigitalOcean'
            ].map((tech, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills