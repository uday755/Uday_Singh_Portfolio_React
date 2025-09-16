import { GraduationCap, Award, Calendar, MapPin, BookOpen } from 'lucide-react'

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      institution: 'Indian Institute of Technology Guwahati - IIT Guwahati',
      location: 'Guwahati, Assam, INDIA',
      period: '2019 - 2024',
      description: 'Focused on software engineering, data structures, algorithms, and web development. Participated in various coding competitions and hackathons.',
      achievements: [
        'Secured 97.225 percentile out of 1.15 Million candidates in JEE Mains 2019',
        'Completed 250+ Data Structures and Algorithms coding questions on LeetCode and GeeksForGeeks',
        'Relevant Coursework: Data Structures and Algorithms, Computer Networks, Operating Systems, Database Management Systems, Computer Architecture, Software Engineering'
      ],
      gpa: '8.5/10',
      coursework: [
        'Data Structures and Algorithms',
        'Computer Networks', 
        'Operating Systems',
        'Database Management Systems',
        'Computer Architecture',
        'Software Engineering'
      ]
    }
  ]



  return (
    <section id="education" className="py-6 sm:py-8 lg:py-12 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">
            Education & Achievements
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto px-4">
            My academic background and achievements that have shaped my expertise in computer science.
          </p>
        </div>

        {/* Education */}
        <div className="mb-8 sm:mb-12">
          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8 flex items-center gap-2 sm:gap-3">
            <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
            Academic Education
          </h3>
          
          <div className="space-y-4 sm:space-y-6">
            {education.map((edu, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-4 sm:p-6 hover:shadow-lg transition-all duration-300 animate-slide-up border border-blue-200 dark:border-blue-800"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                  <div className="lg:col-span-2">
                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {edu.degree}
                    </h4>
                    <p className="text-blue-600 dark:text-blue-400 font-semibold mb-3 text-sm sm:text-base">
                      {edu.institution}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-6 mb-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        {edu.period}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                        {edu.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-3 h-3 sm:w-4 sm:h-4" />
                        GPA: {edu.gpa}
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4 sm:mb-6 text-xs sm:text-sm">
                      {edu.description}
                    </p>

                    <div className="mb-4 sm:mb-6">
                      <h5 className="font-semibold text-gray-800 dark:text-white mb-2 sm:mb-3 flex items-center gap-2 text-sm sm:text-base">
                        <BookOpen className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                        Core Coursework:
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {edu.coursework.map((course, courseIndex) => (
                          <div key={courseIndex} className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full"></div>
                            <span>{course}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 sm:space-y-6">
                    <h5 className="font-semibold text-gray-800 dark:text-white mb-3 sm:mb-4 text-sm sm:text-base">
                      Key Achievements:
                    </h5>
                    <div className="space-y-2 sm:space-y-3">
                      {edu.achievements.map((achievement, achievementIndex) => (
                        <div 
                          key={achievementIndex}
                          className="bg-white/70 dark:bg-gray-700/70 p-2 sm:p-3 rounded-lg border border-blue-200 dark:border-blue-800"
                        >
                          <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                            {achievement}
                          </p>
                        </div>
                      ))}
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

export default Education