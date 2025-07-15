import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react'

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Technology in Computer Science',
      institution: 'Indian Institute of Technology Guwahati',
      location: 'Guwahati , Assam',
      period: '2019 - 2024',
      description: 'Focused on software engineering, data structures, algorithms, and web development. Participated in various coding competitions and hackathons.',
      achievements: [
        'Magna Cum Laude',
        'Dean\'s List (6 semesters)',
        'Outstanding Student in Computer Science',
        'President of Computer Science Society'
      ]
    }
  ]

  const certifications = [
    {
      title: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023',
      badge: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      title: 'Google Cloud Professional Developer',
      issuer: 'Google Cloud',
      date: '2022',
      badge: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      title: 'React Developer Certification',
      issuer: 'Meta',
      date: '2022',
      badge: 'https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      title: 'MongoDB Certified Developer',
      issuer: 'MongoDB University',
      date: '2021',
      badge: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=100'
    }
  ]

  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Education 
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            My academic background that have shaped my expertise.
          </p>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-primary-500" />
            Academic Education
          </h3>
          
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div 
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 animate-slide-up"
              >
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                      {edu.degree}
                    </h4>
                    <p className="text-primary-600 dark:text-primary-400 font-semibold mb-3">
                      {edu.institution}
                    </p>
                    
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {edu.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {edu.location}
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                      {edu.description}
                    </p>
                  </div>
{/* 
                  <div>
                    <h5 className="font-semibold text-gray-800 dark:text-white mb-3">
                      Achievements:
                    </h5>
                    <ul className="space-y-2">
                      {edu.achievements.map((achievement, achievementIndex) => (
                        <li 
                          key={achievementIndex}
                          className="text-sm text-gray-600 dark:text-gray-300 flex items-start"
                        >
                          <span className="w-2 h-2 bg-primary-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div> */}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        {/* <div>
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 flex items-center gap-3">
            <Award className="w-8 h-8 text-secondary-500" />
            Professional Certifications
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 animate-slide-up transform hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" />
                </div>
                
                <h4 className="font-bold text-gray-800 dark:text-white mb-2">
                  {cert.title}
                </h4>
                
                <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                  {cert.issuer}
                </p>
                
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Issued: {cert.date}
                </p>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  )
}

export default Education