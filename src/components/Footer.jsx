import { Heart, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-800 dark:bg-gray-900 text-white py-12 relative">
      <div className="container mx-auto px-6">
        <div className="text-center">
          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
                            className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full hover:from-blue-600 hover:from-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110 mb-8"
            aria-label="Back to top"
          >
            <ArrowUp className="w-6 h-6" />
          </button>

          {/* Name */}
          <h3 className="text-2xl font-bold mb-4">Uday Singh</h3>
          
          {/* Tagline */}
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Building the future, one line of code at a time. Let's create something amazing together.
          </p>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  const element = document.querySelector(`#${item.toLowerCase()}`)
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              {/* Copyright */}
              <p className="text-gray-400 text-sm mb-4 md:mb-0">
                © {currentYear} Uday Singh. All rights reserved.
              </p>

              {/* Made with Love */}
              <p className="text-gray-400 text-sm flex items-center gap-1">
                Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> using React & Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer