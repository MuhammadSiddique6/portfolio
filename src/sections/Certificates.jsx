import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaAward } from 'react-icons/fa'

const MOBILE_INITIAL_COUNT = 3

export default function Certificates() {
  const [showAll, setShowAll] = useState(false)
  const certificates = [
   {
  title: 'Data Science & Analytics',
  issuer: 'HP Life',
  date: '2025',
  description: 'Comprehensive course covering data analysis, data visualization, statistical concepts, and data-driven decision-making techniques.',
},
    {
      title: 'Top 25% Global Talent',
      issuer: 'The Talent Games',
      date: '2024',
      description: 'Awarded for ranking among the top 25% of participants globally in the C-Factor Gamified Assessment, recognizing exceptional performance, problem-solving abilities, and overall achievement on an international scale.',
    },
    {
      title: 'Rookie Game Jam Participating',
      issuer: 'Mindstorm Studios',
      date: '2023 & 2024',
      description: 'Participated in the Rookie Game Jam, showcasing creativity and game development skills in a collaborative environment.',
    },
    {
      title: 'AI Course',
      issuer: 'Corvit Systems',
      date: '2024',
      description: 'Comprehensive course on Artificial Intelligence and Machine Learning principles.',
    },
    {
      title: 'Data Analyst Internship',
      issuer: 'Artificial Intelligence Community of Pakistan (AICP)',
      date: '2024',
      description: 'Hands-on internship focusing on data analysis, visualization, and insights generation.',
    },
    {
      title: 'Certified Python Elementary Programmer',
      issuer: 'Python Institute',
      date: '2023',
      description: 'Professional certification validating Python programming skills and best practices.',
    },

  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="certificates" className="py-20 px-4 bg-dark-black/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Certificates</span> & Achievements
            </h2>
            <div className="h-1 w-20 bg-red-accent mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(255, 59, 59, 0.2)' }}
                className={`glass-effect p-8 rounded-xl text-center cursor-pointer transition duration-300 group ${
                  !showAll && index >= MOBILE_INITIAL_COUNT ? 'hidden md:block' : ''
                }`}
              >
                <FaAward className="text-5xl text-red-accent mx-auto mb-4 group-hover:scale-110 transition duration-300" />

                <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                <p className="text-red-accent font-semibold mb-2">{cert.issuer}</p>
                <p className="text-gray-500 text-sm mb-4">{cert.date}</p>

                <p className="text-gray-300 text-sm leading-relaxed">
                  {cert.description}
                </p>
              </motion.div>
            ))}
          </div>

          {certificates.length > MOBILE_INITIAL_COUNT && (
            <motion.div variants={itemVariants} className="mt-8 text-center md:hidden">
              {!showAll ? (
                <motion.button
                  type="button"
                  onClick={() => setShowAll(true)}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 59, 59, 0.6)' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-red-accent text-white font-semibold rounded-lg hover:bg-red-accent/80 transition duration-300 red-glow"
                >
                  Show More
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  onClick={() => setShowAll(false)}
                  whileHover={{ scale: 1.05, borderColor: '#FF3B3B' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border-2 border-gray-500 text-white font-semibold rounded-lg hover:border-red-accent transition duration-300 glass-effect"
                >
                  Show Less
                </motion.button>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
