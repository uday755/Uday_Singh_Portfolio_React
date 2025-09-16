import { Code, Database, Server, Smartphone, Globe, Settings, Star, TrendingUp, FileCode, Monitor, Cloud, Wrench } from 'lucide-react'

const Skills = () => {
  return (
    <section id="skills" className="py-6 sm:py-8 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Technical Skills & Expertise
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto px-4">
            A comprehensive overview of my technical skills across multiple domains of software development.
          </p>
        </div>

        {/* Main Skills Grid - Responsive Layout */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
            {/* Programming Languages */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <FileCode className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span className="truncate">Programming Languages</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                Java, JavaScript, TypeScript, C/C++, SQL
              </p>
            </div>

            {/* Frontend Development */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <Monitor className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span className="truncate">Frontend Development</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                React.js, Redux & Redux Toolkit, HTML5 & CSS3, Tailwind CSS, Bootstrap, Webpack & Vite
              </p>
            </div>

            {/* Backend Development */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <Server className="w-4 h-4 text-purple-500 flex-shrink-0" />
                <span className="truncate">Backend Development</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                Spring Boot, Spring MVC, Node.js, Express.js, RESTful APIs
              </p>
            </div>

            {/* Database & Cloud */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <Database className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span className="truncate">Database & Cloud</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                MongoDB, MySQL, PostgreSQL, AWS (Basics)
              </p>
            </div>

            {/* Development Tools */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                <span className="truncate">Development Tools</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                Git & GitHub, Postman, VS Code & Cursor, IntelliJ IDEA, Jira
              </p>
            </div>

            {/* Deployment & Others */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <Cloud className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <span className="truncate">Deployment & Others</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                Netlify, Render, CI/CD, Agile/Scrum
              </p>
            </div>
          </div>

          {/* Additional Skills - Compact */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
            <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500 flex-shrink-0" />
              <span className="truncate">Additional Skills & Knowledge</span>
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
              Context API, Axios, Redux, Bootstrap, Git, Jira, Agile, OOP, DSA, Object Oriented Programming, Data Structures, Algorithms, Computer Networks, Operating Systems, Computer Architecture, Software Engineering
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills