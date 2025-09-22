import React from 'react'
import { useState, useEffect } from 'react'

const Skills = () => {
  const [visibleCards, setVisibleCards] = useState(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCards(prev => new Set([...prev, entry.target.dataset.index]))
          }
        })
      },
      { threshold: 0.1 }
    )

    const cards = document.querySelectorAll('[data-index]')
    cards.forEach(card => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["JavaScript (ES6+)", "TypeScript", "Java", "C/C++", "SQL"]
    },
    {
      title: "Frontend Development",
      skills: ["React.js", "TanStack Query (React Query)", "JavaScript/TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Shadcn", "Redux", "Zustand", "Context API", "React Router", "React Hook Form", "Recharts", "Bootstrap"]
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "RESTful APIs", "Java", "Spring Boot", "Spring MVC"]
    },
    {
      title: "Database Technologies",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "H2 Database"]
    },
    {
      title: "Development Tools & AI",
      skills: ["Git/GitHub", "Vite", "NPM", "Yarn", "Figma", "ESLint", "Prettier", "Husky", "Webpack", "Babel", "Postman", "VS Code", "Cursor", "IntelliJ IDEA", "Claude", "GitHub Copilot", "AWS (Basics)", "Jira", "GitLab CI/CD"]
    },
    {
      title: "Cloud & Deployment",
      skills: ["AWS (Basics)", "GitLab CI/CD", "Netlify", "Render", "Agile/Scrum"]
    }
  ]

  return (
    <section id="skills" className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Skills
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I work with
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 sm:p-8 transition-all duration-300 hover:shadow-lg">
            <div className="space-y-4 sm:space-y-6">
              {skillCategories.map((category, categoryIndex) => {
                const isVisible = visibleCards.has(String(categoryIndex))
                
                return (
                  <div 
                    key={categoryIndex}
                    data-index={categoryIndex}
                    className={`flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 ${
                      isVisible ? 'animate-slide-up opacity-100' : 'opacity-0'
                    }`}
                    style={{ animationDelay: `${categoryIndex * 100}ms` }}
                  >
                    <div className="sm:w-48 flex-shrink-0">
                      <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
                        {category.title}:
                      </h3>
                    </div>
                    
                    <div className="flex-1">
                      <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                        {category.skills.join(', ')}
                      </p>
                    </div>
                  </div>
                )
              })}

              {/* Core Computer Science Skills */}
              <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="sm:w-48 flex-shrink-0">
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
                    Core CS Knowledge:
                  </h3>
                </div>
                
                <div className="flex-1">
                  <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                    Object Oriented Programming, Data Structures & Algorithms, Computer Networks, Operating Systems, Computer Architecture, Software Engineering, Agile/Scrum Methodologies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills