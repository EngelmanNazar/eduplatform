import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Users, BookOpen, ExternalLink } from 'lucide-react'

const teachers = [
  {
    id: 1,
    name: 'Алексей Михайлов',
    position: 'Senior Full-Stack Developer',
    company: 'Яндекс',
    initials: 'АМ',
    experience: '12 лет в разработке',
    students: '3 200 студентов',
    courses: '5 курсов',
    rating: 4.9,
    color: 'from-yellow-400 to-red-500',
  },
  {
    id: 2,
    name: 'Екатерина Смирнова',
    position: 'Lead UX/UI Designer',
    company: 'VK',
    initials: 'ЕС',
    experience: '9 лет в дизайне',
    students: '2 100 студентов',
    courses: '4 курса',
    rating: 4.8,
    color: 'from-blue-500 to-purple-500',
  },
  {
    id: 3,
    name: 'Игорь Петров',
    position: 'Product Manager',
    company: 'Сбер',
    initials: 'ИП',
    experience: '15 лет в продукте',
    students: '1 800 студентов',
    courses: '3 курса',
    rating: 4.9,
    color: 'from-green-500 to-teal-500',
  },
  {
    id: 4,
    name: 'Мария Новикова',
    position: 'Head of Marketing',
    company: 'Ozon',
    initials: 'МН',
    experience: '11 лет в маркетинге',
    students: '2 500 студентов',
    courses: '6 курсов',
    rating: 4.7,
    color: 'from-orange-500 to-pink-500',
  },
]

const Teachers = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [hoveredTeacher, setHoveredTeacher] = useState(null)

  return (
    <section id="teachers" ref={ref} className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Наши преподаватели
          </h2>
          <p className="text-gray-600 text-lg">
            Эксперты из ведущих компаний
          </p>
        </motion.div>

        {/* Teachers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teachers.map((teacher, index) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onMouseEnter={() => setHoveredTeacher(teacher.id)}
              onMouseLeave={() => setHoveredTeacher(null)}
              className="relative group"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${teacher.color} rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

              {/* Card */}
              <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
                {/* Avatar */}
                <div className="p-6 pb-0">
                  <div className="flex items-center space-x-4">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="relative"
                    >
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${teacher.color} flex items-center justify-center`}>
                        <span className="text-white text-xl font-bold">{teacher.initials}</span>
                      </div>
                      {hoveredTeacher === teacher.id && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center"
                        >
                          <Star className="w-3 h-3 text-white" />
                        </motion.div>
                      )}
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{teacher.name}</h3>
                      <p className="text-sm text-gray-600">{teacher.position}</p>
                      <div className="flex items-center mt-1">
                        <div className="text-xs font-medium px-2 py-1 bg-gray-100 rounded">
                          {teacher.company}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{teacher.experience}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{teacher.students}</span>
                    </div>
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                      <span className="font-bold text-gray-900">{teacher.rating}</span>
                      <span className="text-sm text-gray-500">рейтинг</span>
                    </div>
                    <div className="text-sm text-gray-600">{teacher.courses}</div>
                  </div>

                  {/* View Courses Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full btn-secondary flex items-center justify-center space-x-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Смотреть курсы</span>
                  </motion.button>
                </div>

                {/* Floating elements */}
                {hoveredTeacher === teacher.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 pointer-events-none"
                  >
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="absolute w-1 h-1 rounded-full bg-blue-500"
                        style={{
                          top: `${20 + (i % 4) * 15}%`,
                          left: `${20 + Math.floor(i / 4) * 30}%`,
                        }}
                      />
                    ))}
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Teachers