import { User, Award, Coffee, Heart } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: Award, label: 'Years Experience', value: '1+' },
    { icon: Coffee, label: 'Projects Completed', value: '10+' },
    { icon: User, label: 'Technologies', value: '15+' }
  ]

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Get to know more about my journey, skills, and what drives me as a developer.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              My Story
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p>
                I'm a passionate Full Stack Developer with over 1 year of experience creating 
                innovative web applications and software solutions. My journey in technology 
                began with a curiosity about how things work, which led me to pursue computer 
                science and eventually specialize in web development.
              </p>
              <p>
                I believe in writing clean, efficient code and creating user experiences that 
                are both functional and beautiful. My approach combines technical expertise 
                with creative problem-solving to deliver solutions that exceed expectations.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing 
                to open-source projects, or sharing knowledge with the developer community. 
                I'm always eager to take on new challenges and collaborate on exciting projects.
              </p>
            </div>

            {/* Skills Overview */}
            <div className="mt-8">
              <h4 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                Core Competencies
              </h4>
              <div className="flex flex-wrap gap-3">
                {['JavaScript', 'React.js', 'Java' , 'Spring Boot', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Tailwind CSS', 'React Bootstrap'].map((skill) => (
                  <span 
                    key={skill}
                    className="px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 animate-slide-up">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-gray-50 dark:bg-gray-700 p-6 rounded-2xl text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mb-4">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About