import { GraduationCap, Award, Calendar, MapPin, BookOpen, Trophy, Target, Users } from 'lucide-react'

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

  const certifications = [
    {
      title: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023',
      badge: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'Active'
    },
    {
      title: 'Google Cloud Professional Developer',
      issuer: 'Google Cloud',
      date: '2022',
      badge: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'Active'
    },
    {
      title: 'React Developer Certification',
      issuer: 'Meta',
      date: '2022',
      badge: 'https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'Active'
    },
    {
      title: 'MongoDB Certified Developer',
      issuer: 'MongoDB University',
      date: '2021',
      badge: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'Active'
    }
  ]

  const skills = [
    { icon: Target, label: 'DSA Problems Solved', value: '250+', color: 'from-blue-500 to-blue-600' },
    { icon: Trophy, label: 'JEE Mains Percentile', value: '97.225', color: 'from-green-500 to-green-600' },
    { icon: Users, label: 'Competition Rank', value: '1.15M+', color: 'from-purple-500 to-purple-600' },
    { icon: BookOpen, label: 'Core Subjects', value: '6+', color: 'from-orange-500 to-orange-600' }
  ]

  return (
    <section id="education" className="py-12 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
            Education & Achievements
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-2xl mx-auto">
            My academic background and achievements that have shaped my expertise in computer science.
          </p>
        </div>

        {/* Education */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-blue-500" />
            Academic Education
          </h3>
          
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6 hover:shadow-lg transition-all duration-300 animate-slide-up border border-blue-200 dark:border-blue-800"
              >
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {edu.degree}
                    </h4>
                    <p className="text-blue-600 dark:text-blue-400 font-semibold mb-3 text-base">
                      {edu.institution}
                    </p>
                    
                    <div className="flex flex-wrap gap-6 mb-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {edu.period}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {edu.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4" />
                        GPA: {edu.gpa}
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                      {edu.description}
                    </p>

                    <div className="mb-6">
                      <h5 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-blue-500" />
                        Core Coursework:
                      </h5>
                      <div className="grid grid-cols-2 gap-2">
                        {edu.coursework.map((course, courseIndex) => (
                          <div key={courseIndex} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span>{course}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h5 className="font-semibold text-gray-800 dark:text-white mb-4">
                      Key Achievements:
                    </h5>
                    <div className="space-y-3">
                      {edu.achievements.map((achievement, achievementIndex) => (
                        <div 
                          key={achievementIndex}
                          className="bg-white/70 dark:bg-gray-700/70 p-3 rounded-lg border border-blue-200 dark:border-blue-800"
                        >
                          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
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

        {/* Skills & Achievements Summary */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 text-center">
            Academic Excellence
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={index}
                className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-gray-200 dark:border-gray-600"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${skill.color} rounded-xl mb-4`}>
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {skill.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium text-sm">
                  {skill.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 flex items-center gap-3">
            <Award className="w-8 h-8 text-green-500" />
            Professional Certifications
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 animate-slide-up transform hover:scale-105 border border-gray-200 dark:border-gray-600"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" />
                </div>
                
                <h4 className="font-bold text-gray-800 dark:text-white mb-2 text-sm">
                  {cert.title}
                </h4>
                
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-2 text-xs">
                  {cert.issuer}
                </p>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500 dark:text-gray-400">
                    Issued: {cert.date}
                  </span>
                  <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full text-xs">
                    {cert.status}
                  </span>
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