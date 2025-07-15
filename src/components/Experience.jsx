import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'FirstHive | CDP+AI Data Platform',
      location: 'Bengaluru, Karnataka',
      period: 'May 2024 — Present',
      duration: 'Current',
      description: [
        'Developed a secure and scalable YES Bank DSA onboarding platform front-end using React.js, Redux Toolkit, Tailwind CSS, JavaScript, and React Bootstrap, reducing development time by 30%',
        'Implemented robust security measures including React Router-based page authorization, session management, SSO integration, OTP verification, and resolved privilege escalation vulnerabilities',
        'Integrated complex verification workflows including Aadhaar (VID), PAN, GST checks, as well as Experian, Hunter, and AMLOCK verifications for DSAs and partners',
        'Built advanced DSA application flows with dynamic forms, document uploads with strict validations, and automated PDF generation using jsPDF',
        'Collaborated in an Agile setup using JIRA and Figma, managed complex data flows with Axios and fetch, and enhanced UX through smooth document handling and conditional rendering'
      ],
      technologies: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'JavaScript', 'React Bootstrap', 'Axios', 'jsPDF'],
      current: true
    },
    {
      title: 'Web Development Intern',
      company: 'Propel Mentorship',
      location: 'Remote',
      period: 'April 2024 — May 2024',
      duration: '2 months',
      description: [
        'Worked as a Full Stack Developer intern, developing the core company page application using React.js, Node.js, Express, MongoDB, and Tailwind CSS',
        'Showcased courses and enhanced user experience through modern UI and backend integration'
      ],
      technologies: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      current: false
    }
  ]

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Work Experience
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey and the roles that have shaped my career.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-primary-400 to-secondary-500"></div>

            {experiences.map((exp, index) => (
              <div 
                key={index}
                className="relative flex items-start mb-8 last:mb-0"
              >
                <div className="absolute left-6 transform -translate-x-1/2 z-10">
                  <div className={`w-6 h-6 rounded-full border-4 border-white dark:border-gray-800 ${
                    exp.current 
                      ? 'bg-gradient-to-r from-green-400 to-green-500 animate-pulse' 
                      : 'bg-gradient-to-r from-primary-500 to-secondary-500'
                  }`}></div>
                </div>

                <div className="w-full ml-16">
                  <div className="bg-gray-50 dark:bg-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up group">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-2xl font-bold text-gray-800 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                            {exp.title}
                          </h3>
                          {exp.current && (
                            <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-sm font-medium rounded-full animate-pulse">
                              Current Position
                            </span>
                          )}
                        </div>
                        <p className="text-primary-600 dark:text-primary-400 font-semibold text-lg mb-4 flex items-center gap-2">
                          <Briefcase className="w-5 h-5" />
                          {exp.company}
                        </p>
                      </div>

                      <div className="lg:ml-6">
                        <div className="inline-flex items-center bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-md border border-gray-200 dark:border-gray-600">
                          <span className="text-primary-600 dark:text-primary-400 font-semibold">
                            {exp.period}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-6 mb-6 text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5" />
                        <span className="font-medium">{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5" />
                        <span className="font-medium">{exp.location}</span>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                        Key Responsibilities & Achievements:
                      </h4>
                      <ul className="grid md:grid-cols-2 gap-3">
                        {exp.description.map((item, itemIndex) => (
                          <li 
                            key={itemIndex}
                            className="text-gray-600 dark:text-gray-300 leading-relaxed flex items-start gap-3 p-3 bg-white dark:bg-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-500 transition-colors duration-200"
                          >
                            <ChevronRight className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                        Technologies & Tools:
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {exp.technologies.map((tech) => (
                          <span 
                            key={tech}
                            className="px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full font-medium hover:bg-primary-200 dark:hover:bg-primary-800 transition-all duration-200 transform hover:scale-105 shadow-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-6 bg-gray-50 dark:bg-gray-700 px-8 py-4 rounded-xl shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-green-500 rounded-full animate-pulse"></div>
                <span className="font-medium text-gray-600 dark:text-gray-300">Current Position</span>
              </div>
              <div className="w-px h-8 bg-gray-300 dark:bg-gray-600"></div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></div>
                <span className="font-medium text-gray-600 dark:text-gray-300">Previous Roles</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
