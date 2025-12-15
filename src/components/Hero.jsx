import { motion } from 'framer-motion'
import { ArrowRight, PlayCircle } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

const Hero = ({ onStartLearning, onLearnMore }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const handleWatchVideo = () => {
    // В реальном проекте здесь можно открыть видео
    alert('Открывается видео о платформе')
  }

  return (
    <section ref={ref} className="pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-600 font-medium mb-6"
            >
              Более 50 000 студентов уже учатся
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            >
              Освойте новую
              <span className="text-gradient block">профессию онлайн</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-600 mb-8"
            >
              Практические курсы от экспертов индустрии. Учитесь в
              удобном темпе, получайте диплом и трудоустраивайтесь с
              нашей помощью.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center justify-center space-x-2"
                onClick={onStartLearning}
              >
                <span>Начать обучение</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center justify-center space-x-2"
                onClick={handleWatchVideo}
              >
                <PlayCircle className="w-5 h-5" />
                <span>Смотреть видео</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Animated Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { 
                value: '335+', 
                label: 'Курсов', 
                color: 'from-blue-500 to-blue-600',
                onClick: () => window.open('#courses', '_self')
              },
              { 
                value: '4.8', 
                label: 'Средний рейтинг', 
                color: 'from-green-500 to-green-600',
                onClick: () => window.open('#reviews', '_self')
              },
              { 
                value: '92%', 
                label: 'Трудоустройство', 
                color: 'from-purple-500 to-purple-600',
                onClick: () => alert('Статистика трудоустройства')
              },
              { 
                value: '50k+', 
                label: 'Студентов', 
                color: 'from-orange-500 to-orange-600',
                onClick: () => alert('Наша студенческая база')
              },
            ].map((stat, index) => (
              <motion.button
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
                onClick={stat.onClick}
                className="bg-white p-6 rounded-2xl shadow-lg card-hover text-left"
              >
                <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero