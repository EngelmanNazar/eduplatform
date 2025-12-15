import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Clock, TrendingUp, Sparkles, ShoppingCart } from 'lucide-react'

const courses = [
  {
    id: 1,
    title: 'Full-Stack разработка на React и Node.js',
    category: 'IT',
    level: 'Продвинутый',
    duration: '12 месяцев',
    rating: 4.9,
    reviews: 1240,
    originalPrice: '120 000 ₽',
    price: '89 900 ₽',
    badge: 'Хит',
    badgeColor: 'bg-red-500',
  },
  // ... остальные курсы из вашего кода
]

const categoryFilters = ['Все курсы', 'IT', 'Дизайн', 'Маркетинг', 'Бизнес']

const Courses = ({ onCourseDetails, onEnrollCourse }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [activeCategory, setActiveCategory] = useState('Все курсы')
  const [hoveredCard, setHoveredCard] = useState(null)
  const [cart, setCart] = useState([])

  const filteredCourses = activeCategory === 'Все курсы' 
    ? courses 
    : courses.filter(course => course.category === activeCategory)

  const handleAddToCart = (course, e) => {
    e.stopPropagation()
    setCart(prev => [...prev, course])
    alert(`Курс "${course.title}" добавлен в корзину`)
  }

  const handleViewDetails = (course) => {
    onCourseDetails(course)
  }

  return (
    <section id="courses" ref={ref} className="py-16 bg-white/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Популярные курсы
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Выберите направление и начните карьеру мечты
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 justify-center mb-8"
        >
          {categoryFilters.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Cart indicator */}
        {cart.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-24 right-4 z-40"
          >
            <button
              onClick={() => alert(`В корзине ${cart.length} курс(ов)`)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>{cart.length}</span>
            </button>
          </motion.div>
        )}

        {/* Courses Grid */}
        <AnimatePresence>
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onMouseEnter={() => setHoveredCard(course.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover cursor-pointer"
                onClick={() => handleViewDetails(course)}
              >
                {/* Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className={`${course.badgeColor} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                    {course.badge}
                  </span>
                </div>

                {/* Course Image/Placeholder */}
                <div className="h-48 bg-gradient-to-r from-blue-50 to-purple-50 relative overflow-hidden">
                  {hoveredCard === course.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-blue-600/10 flex items-center justify-center"
                    >
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => handleAddToCart(course, e)}
                        className="px-4 py-2 bg-white rounded-lg shadow-lg flex items-center space-x-2"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        <span>В корзину</span>
                      </motion.button>
                    </motion.div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                      <TrendingUp className="w-10 h-10 text-blue-600" />
                    </div>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {course.category}
                      </span>
                      <span className="text-sm text-gray-500 ml-2">• {course.level}</span>
                    </div>
                    <motion.div
                      whileHover={{ rotate: 180 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Sparkles className="w-5 h-5 text-yellow-500" />
                    </motion.div>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {course.title}
                  </h3>

                  {/* Course Info */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium">{course.rating}</span>
                        <span className="text-sm text-gray-500">({course.reviews})</span>
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div>
                      {course.price ? (
                        <>
                          <div className="text-2xl font-bold text-gray-900">{course.price}</div>
                          <div className="text-sm text-gray-500 line-through">{course.originalPrice}</div>
                        </>
                      ) : (
                        <div className="text-2xl font-bold text-gray-900">{course.originalPrice}</div>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleViewDetails(course)
                        }}
                        className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium hover:bg-blue-100 transition-colors duration-300"
                      >
                        Подробнее
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleAddToCart(course, e)
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300"
                      >
                        Купить
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Courses