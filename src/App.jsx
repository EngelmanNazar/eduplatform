import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Courses from './components/Courses'
import Categories from './components/Categories'
import Benefits from './components/Benefits'
import Teachers from './components/Teachers'
import Reviews from './components/Reviews'
import Footer from './components/Footer'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState({})
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userData, setUserData] = useState(null)

  // Модальные окна для разных типов контента
  const [activeModalType, setActiveModalType] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  // Функции для работы с модальными окнами
  const openModal = (type, content = {}) => {
    setActiveModalType(type)
    setModalContent(content)
    setIsModalOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setActiveModalType('')
    setModalContent({})
    document.body.style.overflow = 'auto'
  }

  // Обработчики для кнопок
  const handleLogin = () => {
    openModal('login')
  }

  const handleRegister = () => {
    openModal('register')
  }

  const handleStartLearning = () => {
    openModal('startLearning')
  }

  const handleCourseDetails = (course) => {
    openModal('courseDetails', { course })
  }

  const handleTeacherDetails = (teacher) => {
    openModal('teacherDetails', { teacher })
  }

  const handleCategorySelect = (category) => {
    openModal('categoryInfo', { category })
  }

  const handleSubscribeNewsletter = (email) => {
    // Здесь будет API запрос
    alert(`Подписка оформлена на email: ${email}`)
  }

  // Форматирование цены
  const formatPrice = (price) => {
    return price.replace(/\s/g, '')
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-gradient relative"
      >
        <Header 
          onLogin={handleLogin}
          onRegister={handleRegister}
          isLoggedIn={isLoggedIn}
        />
        
        <main>
          <Hero 
            onStartLearning={handleStartLearning}
            onLearnMore={() => window.open('#courses', '_self')}
          />
          
          <Stats />
          
          <Courses 
            onCourseDetails={handleCourseDetails}
            onEnrollCourse={(course) => openModal('enroll', { course })}
          />
          
          <Categories 
            onCategorySelect={handleCategorySelect}
          />
          
          <Benefits />
          
          <Teachers 
            onTeacherDetails={handleTeacherDetails}
            onViewCourses={(teacher) => openModal('teacherCourses', { teacher })}
          />
          
          <Reviews 
            onViewCourse={(review) => openModal('reviewCourse', { review })}
          />
        </main>
        
        <Footer 
          onSubscribe={handleSubscribeNewsletter}
        />

        {/* Модальные окна */}
        <AnimatePresence>
          {isModalOpen && (
            <Modal 
              type={activeModalType}
              content={modalContent}
              onClose={closeModal}
              onLogin={handleLogin}
              onRegister={handleRegister}
            />
          )}
        </AnimatePresence>

        {/* Кнопка "Наверх" */}
        <ScrollToTop />
      </motion.div>
    </AnimatePresence>
  )
}

// Компонент модального окна
const Modal = ({ type, content, onClose, onLogin, onRegister }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    course: '',
    message: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    switch(type) {
      case 'login':
        alert(`Вход выполнен для: ${formData.email}`)
        onClose()
        break
      case 'register':
        alert(`Регистрация выполнена для: ${formData.email}`)
        onClose()
        break
      case 'enroll':
        alert(`Запись на курс: ${content.course?.title || formData.course}`)
        onClose()
        break
      default:
        onClose()
    }
  }

  const modalContent = {
    login: {
      title: 'Вход в аккаунт',
      content: (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="input-field"
              placeholder="your@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Пароль
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="input-field"
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="w-full btn-primary py-3">
            Войти
          </button>
          <p className="text-center text-sm text-gray-600">
            Нет аккаунта?{' '}
            <button 
              type="button"
              onClick={() => {
                onClose()
                setTimeout(() => onRegister(), 100)
              }}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Зарегистрироваться
            </button>
          </p>
        </form>
      )
    },
    register: {
      title: 'Регистрация',
      content: (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Имя
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="input-field"
              placeholder="Иван Иванов"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="input-field"
              placeholder="your@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Телефон
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="input-field"
              placeholder="+7 (999) 123-45-67"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Пароль
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="input-field"
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="w-full btn-primary py-3">
            Зарегистрироваться
          </button>
          <p className="text-center text-sm text-gray-600">
            Уже есть аккаунт?{' '}
            <button 
              type="button"
              onClick={() => {
                onClose()
                setTimeout(() => onLogin(), 100)
              }}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Войти
            </button>
          </p>
        </form>
      )
    },
    courseDetails: {
      title: content.course?.title || 'Детали курса',
      content: content.course ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
              {content.course.category}
            </span>
            <span className="text-gray-500">{content.course.level}</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <span className="text-yellow-500">★</span>
              <span className="font-medium">{content.course.rating}</span>
              <span className="text-gray-500">({content.course.reviews} отзывов)</span>
            </div>
            <div className="text-gray-500">{content.course.duration}</div>
          </div>

          <div className="text-2xl font-bold text-gray-900">
            {content.course.price ? content.course.price : content.course.originalPrice}
          </div>
          
          <p className="text-gray-600">
            Практический курс с реальными проектами. Подходит для {content.course.level.toLowerCase()} уровня.
          </p>

          <button 
            onClick={() => alert(`Вы записались на курс: ${content.course.title}`)}
            className="w-full btn-primary py-3"
          >
            Записаться на курс
          </button>
        </div>
      ) : null
    },
    // Добавьте другие типы модальных окон по аналогии
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">
              {modalContent[type]?.title || 'Модальное окно'}
            </h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              ✕
            </button>
          </div>
          
          <div className="mt-4">
            {modalContent[type]?.content || (
              <p className="text-gray-600">Контент модального окна</p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Компонент кнопки "Наверх"
const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300)
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0 }}
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-40 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors"
    >
      ↑
    </motion.button>
  )
}

export default App