import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Анна Соколова',
    course: 'UX/UI дизайн',
    initials: 'АС',
    text: 'Прошла курс за 8 месяцев, нашла работу дизайнером в IT-компании. Преподаватели — действующие специалисты, дают актуальные знания.',
    rating: 5,
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 2,
    name: 'Дмитрий Волков',
    course: 'Full-Stack разработка',
    initials: 'ДВ',
    text: 'Отличная структура программы, много практики. Сейчас работаю разработчиком, курс полностью окупился.',
    rating: 5,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 3,
    name: 'Мария Петрова',
    course: 'Digital-маркетинг',
    initials: 'МП',
    text: 'Курс дал понимание всех каналов продвижения. Уже через 3 месяца обучения начала работать над реальными проектами.',
    rating: 4,
    color: 'from-green-500 to-emerald-500',
  },
]

const Reviews = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % reviews.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  const prevSlide = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

  return (
    <section id="reviews" ref={ref} className="py-16 bg-white/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Отзывы студентов
          </h2>
          <p className="text-gray-600 text-lg">
            Истории успеха наших выпускников
          </p>
        </motion.div>

        {/* Slider Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-8 z-10 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow duration-300"
          >
            <ChevronLeft className="w-6 h-6 text-blue-600" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-8 z-10 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow duration-300"
          >
            <ChevronRight className="w-6 h-6 text-blue-600" />
          </motion.button>

          {/* Slider */}
          <div className="relative h-96 overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute inset-0"
              >
                <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 h-full">
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6 opacity-10">
                    <Quote className="w-24 h-24 text-blue-600" />
                  </div>

                  {/* Review Content */}
                  <div className="flex flex-col h-full">
                    {/* Avatar and Info */}
                    <div className="flex items-center space-x-4 mb-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${reviews[currentIndex].color} flex items-center justify-center`}>
                        <span className="text-white text-xl font-bold">{reviews[currentIndex].initials}</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {reviews[currentIndex].name}
                        </h3>
                        <p className="text-blue-600 font-medium">{reviews[currentIndex].course}</p>
                        <div className="flex items-center mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < reviews[currentIndex].rating
                                  ? 'text-yellow-500 fill-yellow-500'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Review Text */}
                    <div className="flex-grow flex items-center">
                      <p className="text-lg text-gray-700 italic">
                        "{reviews[currentIndex].text}"
                      </p>
                    </div>

                    {/* Course Link */}
                    <motion.button
                      whileHover={{ x: 10 }}
                      className="self-start mt-6 flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors duration-300"
                    >
                      <span>Перейти к курсу</span>
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {reviews.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1)
                  setCurrentIndex(index)
                }}
                className="w-3 h-3 rounded-full focus:outline-none"
              >
                <div
                  className={`w-full h-full rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-blue-600 scale-125'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mt-12"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">4.8</div>
            <div className="text-gray-600">Средняя оценка</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">92%</div>
            <div className="text-gray-600">Трудоустройство</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">50k+</div>
            <div className="text-gray-600">Выпускников</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Reviews