import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, GraduationCap, User, LogIn, LogOut } from 'lucide-react'

const Header = ({ onLogin, onRegister, isLoggedIn }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [userName, setUserName] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Курсы', href: '#courses', onClick: () => scrollToSection('courses') },
    { label: 'Категории', href: '#categories', onClick: () => scrollToSection('categories') },
    { label: 'Преподаватели', href: '#teachers', onClick: () => scrollToSection('teachers') },
    { label: 'Отзывы', href: '#reviews', onClick: () => scrollToSection('reviews') },
  ]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  const handleLogin = () => {
    onLogin()
    setIsMobileMenuOpen(false)
  }

  const handleRegister = () => {
    onRegister()
    setIsMobileMenuOpen(false)
  }

  const handleLogout = () => {
    if (confirm('Вы уверены, что хотите выйти?')) {
      setUserName('')
      alert('Вы успешно вышли из системы')
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gradient">EduPlatform</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.label}
                onClick={item.onClick}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-300"
              >
                {item.label}
              </motion.button>
            ))}
          </nav>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-all duration-300"
                  onClick={() => alert('Личный кабинет')}
                >
                  <User className="w-5 h-5" />
                  <span>Личный кабинет</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary flex items-center space-x-2"
                  onClick={handleLogout}
                >
                  <LogOut className="w-5 h-5" />
                  <span>Выйти</span>
                </motion.button>
              </>
            ) : (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-all duration-300"
                  onClick={handleLogin}
                >
                  <User className="w-5 h-5" />
                  <span>Войти</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary flex items-center space-x-2"
                  onClick={handleRegister}
                >
                  <LogIn className="w-5 h-5" />
                  <span>Регистрация</span>
                </motion.button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-blue-50 text-blue-600"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-4 bg-white rounded-xl shadow-xl overflow-hidden"
            >
              <div className="p-4 space-y-4">
                {navItems.map((item) => (
                  <motion.button
                    key={item.label}
                    onClick={item.onClick}
                    whileTap={{ scale: 0.95 }}
                    className="block w-full text-left px-4 py-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-colors duration-300"
                  >
                    {item.label}
                  </motion.button>
                ))}
                <div className="pt-4 border-t space-y-3">
                  {isLoggedIn ? (
                    <>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 transition-all duration-300"
                        onClick={() => {
                          setIsMobileMenuOpen(false)
                          alert('Личный кабинет')
                        }}
                      >
                        <User className="w-5 h-5" />
                        <span>Личный кабинет</span>
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        className="w-full btn-primary flex items-center justify-center space-x-2"
                        onClick={() => {
                          setIsMobileMenuOpen(false)
                          handleLogout()
                        }}
                      >
                        <LogOut className="w-5 h-5" />
                        <span>Выйти</span>
                      </motion.button>
                    </>
                  ) : (
                    <>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 transition-all duration-300"
                        onClick={handleLogin}
                      >
                        <User className="w-5 h-5" />
                        <span>Войти</span>
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        className="w-full btn-primary flex items-center justify-center space-x-2"
                        onClick={handleRegister}
                      >
                        <LogIn className="w-5 h-5" />
                        <span>Регистрация</span>
                      </motion.button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

export default Header