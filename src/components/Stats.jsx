import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Users, Star, Briefcase, BookOpen } from 'lucide-react'

const Stats = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const stats = [
    {
      icon: BookOpen,
      value: '335+',
      label: 'Курсов',
      color: 'from-blue-500 to-cyan-500',
      delay: 0.1,
    },
    {
      icon: Star,
      value: '4.8',
      label: 'Средний рейтинг',
      color: 'from-yellow-500 to-orange-500',
      delay: 0.2,
    },
    {
      icon: Briefcase,
      value: '92%',
      label: 'Трудоустройство',
      color: 'from-green-500 to-emerald-500',
      delay: 0.3,
    },
    {
      icon: Users,
      value: '50k+',
      label: 'Студентов',
      color: 'from-purple-500 to-pink-500',
      delay: 0.4,
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              ref={index === 0 ? ref : null}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: stat.delay }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                   style={{ background: `linear-gradient(135deg, ${stat.color.split(' ')[1]}, ${stat.color.split(' ')[3]})` }}
              />
              
              {/* Stat card */}
              <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-6 card-hover">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center"
                     style={{ background: `linear-gradient(135deg, ${stat.color.split(' ')[1]}, ${stat.color.split(' ')[3]})` }}>
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <stat.icon className="w-6 h-6 text-white" />
                  </motion.div>
                </div>

                {/* Value */}
                <motion.div
                  initial={{ scale: 0.5 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: stat.delay + 0.1 }}
                  className="text-3xl font-bold mb-2"
                  style={{ 
                    background: `linear-gradient(135deg, ${stat.color.split(' ')[1]}, ${stat.color.split(' ')[3]})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  {stat.value}
                </motion.div>

                {/* Label */}
                <div className="text-gray-600">{stat.label}</div>

                {/* Animated progress bar */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: '100%' } : {}}
                  transition={{ delay: stat.delay + 0.2, duration: 1 }}
                  className="h-1 mt-4 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${stat.color.split(' ')[1]}, ${stat.color.split(' ')[3]})` }}
                />
              </div>

              {/* Floating particles */}
              <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="absolute w-1 h-1 rounded-full"
                    style={{
                      background: `linear-gradient(135deg, ${stat.color.split(' ')[1]}, ${stat.color.split(' ')[3]})`,
                      top: `${i * 4}px`,
                      right: `${i * 4}px`,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Animated divider */}
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: '100%' } : {}}
          transition={{ delay: 0.5, duration: 1 }}
          className="h-1 mt-12 mx-auto max-w-md bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full"
        />
      </div>
    </section>
  )
}

export default Stats