import { motion } from 'framer-motion'

export default function About() {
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
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="about" className="py-20 px-4 bg-dark-black/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="space-y-2">
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold"
              >
                About <span className="gradient-text">Me</span>
              </motion.h2>
              <div className="h-1 w-20 bg-red-accent"></div>
            </div>

            <motion.p 
  variants={itemVariants} 
  className="text-gray-300 text-lg leading-relaxed"
>
  Hi! I'm Muhammad Siddique, a passionate AI Engineer and Data Scientist with a strong foundation in Full Stack Development. I graduated with a Bachelor of Computer Science from the University of Central Punjab (UCP) in 2024 with a CGPA of 3.26 and specialize in building intelligent applications that leverage AI and machine learning.
</motion.p>

            <motion.div variants={itemVariants} className="glass-effect p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-red-accent">Bachelor of Computer Science</h3>
              <p className="text-gray-400">Focused on AI/ML, Data Science and Web Development</p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-3">
              <h3 className="text-xl font-semibold">Passionate About:</h3>
              <ul className="grid grid-cols-2 gap-2 text-gray-300">
                {['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Generative AI', 'MERN Stack', 'Data Science'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-accent rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Right - Stats or More Info */}
          <motion.div variants={containerVariants} className="space-y-4">
            {[
              { number: '10+', label: 'Projects Completed' },
              { number: '1.5+', label: 'Years Experience' },
              { number: '5+', label: 'Technologies Mastered' },
              { number: '100%', label: 'Dedication' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 59, 59, 0.3)' }}
                className="glass-effect p-6 rounded-lg cursor-pointer transition duration-300"
              >
                <h3 className="text-3xl font-bold gradient-text mb-2">{stat.number}</h3>
                <p className="text-gray-300">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
