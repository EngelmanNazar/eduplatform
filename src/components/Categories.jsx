import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code, Palette, Briefcase, TrendingUp, ChevronRight } from 'lucide-react'

const categories = [
  { icon: Code, title: 'IT и программирование', count: '127 курсов', color: 'from-blue-500 to-cyan-500' },
  { icon: Palette, title: 'Дизайн', count: '89 курсов', color: 'from-purple-500 to-pink-500' },
  { icon: Briefcase, title: 'Бизнес', count: '65 курсов', color: 'from-green-500 to-emerald-500' },
  { icon: TrendingUp, title: 'Маркетинг', count: '54 курсов', color: 'from-orange-500 to-red-500' },
]

const Categories = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="categories" ref={ref} className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Категории курсов
          </h2>
          <p className="text-gray-600 text-lg">
            Найдите свое направление
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl" 
                   style={{ background: `linear-gradient(135deg, ${category.color.split(' ')[1]}, ${category.color.split(' ')[3]})` }}
              />
              <div className="relative bg-white rounded-2xl shadow-lg p-6 card-hover">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 rounded-xl mb-4 flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${category.color.split(' ')[1]}, ${category.color.split(' ')[3]})` }}
                >
                  <category.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-gray-600 mb-4">{category.count}</p>

                {/* Explore Button */}
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors duration-300"
                >
                  <span>Исследовать</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </motion.button>

                {/* Floating particles */}
                <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="absolute w-2 h-2 rounded-full bg-blue-500"
                      style={{
                        top: `${10 + i * 15}px`,
                        right: `${10 + i * 10}px`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories