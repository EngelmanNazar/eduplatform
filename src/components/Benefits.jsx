import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, FileText, Briefcase } from 'lucide-react'

const benefits = [
  {
    icon: Award,
    title: 'Сертификаты',
    description: 'Официальный диплом о профессиональной переподготовке',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Users,
    title: 'Менторство',
    description: 'Персональный куратор и помощь экспертов на всех этапах',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: FileText,
    title: 'Портфолио',
    description: 'Реальные проекты для вашего портфолио и резюме',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Briefcase,
    title: 'Трудоустройство',
    description: 'Помощь в поиске работы и подготовка к собеседованиям',
    color: 'from-orange-500 to-red-500',
  },
]

const Benefits = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="py-16 bg-white/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-gray-600 text-lg">
            Преимущества обучения на платформе
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                   style={{ background: `linear-gradient(135deg, ${benefit.color.split(' ')[1]}, ${benefit.color.split(' ')[3]})` }}
              />
              
              {/* Content card */}
              <div className="relative bg-white rounded-2xl shadow-lg p-6 card-hover">
                {/* Icon with gradient */}
                <div className="w-16 h-16 rounded-xl mb-4 flex items-center justify-center"
                     style={{ background: `linear-gradient(135deg, ${benefit.color.split(' ')[1]}, ${benefit.color.split(' ')[3]})` }}>
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <benefit.icon className="w-8 h-8 text-white" />
                  </motion.div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600">
                  {benefit.description}
                </p>

                {/* Animated underline */}
                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                  className="h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mt-4 rounded-full"
                />
              </div>

              {/* Floating dots */}
              <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="absolute w-1 h-1 rounded-full bg-blue-500"
                    style={{
                      top: `${i * 4}px`,
                      right: `${i * 4}px`,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits