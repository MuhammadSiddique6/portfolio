import { motion } from 'framer-motion'
import { SiReact, SiNodedotjs, SiPython, SiTensorflow, SiMongodb, SiGit } from 'react-icons/si'
import { FaDatabase } from 'react-icons/fa'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React.js', 'Next.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
      icon: SiReact,
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'Sequelize ORM'],
      icon: SiNodedotjs,
    },
    {
      title: 'Databases',
      skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQLite'],
      icon: FaDatabase,
    },
    {
      title: 'AI & Data Science',
      skills: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning'],
      icon: SiTensorflow,
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'Figma', 'VS Code', 'Jupyter Notebook'],
      icon: SiGit,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="skills" className="py-20 px-4 bg-dark-blue">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
            <div className="h-1 w-20 bg-red-accent mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(255, 59, 59, 0.2)' }}
                  className="glass-effect p-6 rounded-xl text-center cursor-pointer group transition duration-300"
                >
                  <IconComponent className="text-5xl text-red-accent mx-auto mb-4 group-hover:animate-spin" />
                  <h3 className="text-xl font-semibold mb-4 text-white">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.skills.map((skill, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-gray-300 hover:text-red-accent transition duration-300"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
