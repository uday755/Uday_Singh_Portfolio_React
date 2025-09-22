import { Briefcase, Calendar, MapPin, ChevronRight, Building, Award, Users, Shield, Code, Zap } from 'lucide-react'

const Experience = () => {
  // Function to parse markdown-style bold formatting
  const parseDescription = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g)
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const boldText = part.slice(2, -2)
        return <strong key={index} className="font-semibold text-gray-800 dark:text-gray-200">{boldText}</strong>
      }
      return part
    })
  }
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'FirstHive | CDP+AI Data Platform',
      location: 'Bengaluru, Karnataka',
      period: 'May 2024 — Present',
      duration: 'Current',
      description: [
        'Collaborated on scalable **React.js Customer Data Platform** featuring campaign management, customer journey builder, audience segmentation, email template creation, analytics dashboards with **Recharts** data visualization, and data unification using modular-based architecture and state management using **Zustand**, designed using **ShadCN** and **Tailwind CSS**',
        'Designed **RESTful API architecture** with **OpenAPI/Swagger** integration, automated API Clients using **OpenAPI generator**, **TypeScript interfaces**, **TanStack Query / React Query** for data fetching, and **reduced development time by 30%**',
        'Contributed to **cross-platform customer data integration system** connecting **Meta/Facebook APIs**, **Google Ads API**, **Amazon S3**, **Azure Cloud services** with **React Hook Form**, real-time validation, and **REST API consumption**',
        'Developed a secure and scalable **Direct Selling Agents (DSA) onboarding platform** using **React.js**, **Redux Toolkit**, **Tailwind CSS**, JavaScript, and React Bootstrap, **reducing development time by 30%**',
        'Implemented **robust security measures** including **React Router-based page authorization**, **Session management**, **HttpOnly cookies**, **Microsoft SSO integration**, **OTP verification** (Karix, Hag APIs), and resolved **vertical privilege escalation vulnerabilities**',
        'Integrated **complex verification workflows** (Aadhaar, PAN, GST, Experian, Hunter, AMLOCK) for **regulatory compliance** and user onboarding',
        'Built advanced **DSA application flows** with **dynamic forms**, preview/edit features, document uploads, and **automated PDF generation** using **jsPDF**',
        'Collaborated in an **Agile setup** using **JIRA** and **Figma**, managing complex data flows with **Axios** and fetch, and improving UX through smooth document handling and conditional rendering'
      ],
      technologies: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'JavaScript', 'React Bootstrap', 'TypeScript', 'Zustand', 'ShadCN', 'Recharts', 'TanStack Query', 'React Hook Form', 'OpenAPI/Swagger', 'Axios', 'jsPDF', 'Spring Boot', 'Java'],
      achievements: ['30% development time reduction', 'Enhanced security measures', 'Regulatory compliance integration', 'Customer Data Platform development', 'API architecture design', 'Cross-platform integration'],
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
        'Showcased courses and enhanced user experience through modern UI and backend integration',
        'Implemented responsive design and optimized performance for better user engagement'
      ],
      technologies: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JavaScript'],
      achievements: ['Full-stack development experience', 'Modern UI implementation', 'Performance optimization'],
      current: false
    }
  ]

  const skills = [
    { icon: Code, label: 'Frontend Development', count: 'React.js, Redux, Tailwind CSS' },
    { icon: Shield, label: 'Security Implementation', count: 'SSO, OTP, Authorization' },
    { icon: Users, label: 'User Experience', count: 'Dynamic Forms, Document Handling' },
    { icon: Zap, label: 'Performance', count: '30% Time Reduction, Optimization' }
  ]

  return (
    <section id="experience" className="py-6 sm:py-8 lg:py-12 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">
            Professional Experience
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto px-4">
            My professional journey and the roles that have shaped my career in software development.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="relative">
            <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500"></div>

            {experiences.map((exp, index) => (
              <div 
                key={index}
                className="relative flex items-start mb-6 sm:mb-8 last:mb-0"
              >
                <div className="absolute left-4 sm:left-6 transform -translate-x-1/2 z-10">
                  <div className={`w-4 h-4 sm:w-6 sm:h-6 rounded-full border-2 sm:border-4 border-white dark:border-gray-800 ${
                    exp.current 
                      ? 'bg-gradient-to-r from-green-400 to-green-500 animate-pulse' 
                      : 'bg-gradient-to-r from-blue-500 to-purple-500'
                  }`}></div>
                </div>

                <div className="w-full ml-8 sm:ml-16">
                  <div className="bg-transparent p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up group border border-gray-200 dark:border-gray-600">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-3 sm:mb-4">
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                            {exp.title}
                          </h3>
                          {exp.current && (
                            <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-medium rounded-full animate-pulse w-fit">
                              Current Position
                            </span>
                          )}
                        </div>
                        <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm sm:text-base mb-3 flex items-center gap-2">
                          <Building className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="break-words">{exp.company}</span>
                        </p>
                      </div>

                      <div className="lg:ml-6 mt-2 lg:mt-0">
                        <span className="text-gray-600 dark:text-gray-400 font-medium text-xs sm:text-sm">
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 mb-3 sm:mb-4 text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="font-medium text-xs sm:text-sm">{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="font-medium text-xs sm:text-sm">{exp.location}</span>
                      </div>
                    </div>

                    <div className="mb-3 sm:mb-4">
                      <h4 className="text-sm sm:text-base font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3 flex items-center gap-2">
                        <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                        Key Responsibilities & Achievements:
                      </h4>
                      <ul className="grid gap-2">
                        {exp.description.map((item, itemIndex) => (
                          <li 
                            key={itemIndex}
                            className="text-gray-600 dark:text-gray-300 leading-relaxed flex items-start gap-2 sm:gap-3 text-xs sm:text-sm"
                          >
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                            <span className="leading-relaxed">{parseDescription(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-3 sm:mb-4">
                      <h4 className="text-sm sm:text-base font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3 flex items-center gap-2">
                        <Award className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
                        Key Achievements:
                      </h4>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {exp.achievements.map((achievement, index) => (
                          <span 
                            key={index}
                            className="px-2 sm:px-3 py-1 sm:py-1.5 bg-transparent text-green-700 dark:text-green-300 rounded-full font-normal text-xs sm:text-sm border border-green-200 dark:border-green-800 shadow-sm"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3 flex items-center gap-2">
                        <Code className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
                        Technologies & Tools:
                      </h4>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {exp.technologies.map((tech) => (
                          <span 
                            key={tech}
                            className="px-2 sm:px-3 py-1 sm:py-1.5 bg-transparent text-purple-700 dark:text-purple-300 rounded-full font-medium text-xs sm:text-sm border border-purple-200 dark:border-purple-800 shadow-sm"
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




        </div>
      </div>
    </section>
  )
}

export default Experience
