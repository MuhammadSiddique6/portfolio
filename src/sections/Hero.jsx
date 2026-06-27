import { motion } from 'framer-motion'
import ThreeDScene from '../components/3D/ThreeDScene'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-red-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto px-4">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.p
            variants={itemVariants}
            className="text-red-accent font-mono text-sm tracking-widest uppercase"
          >
            Welcome to my portfolio
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-5xl lg:text-6xl font-bold leading-tight"
          >
            Hi, I'm <span className="gradient-text">Muhammad Siddique</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 leading-relaxed"
          >
            AI Engineer | Data Scientist | MERN Stack Developer
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-lg leading-relaxed max-w-lg"
          >
            Building intelligent applications with AI, Machine Learning, and Full Stack Development. 
            Passionate about solving complex problems and creating impactful digital solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 59, 59, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-red-accent text-white font-semibold rounded-lg hover:bg-red-accent/80 transition duration-300 text-center red-glow"
            >
              Contact Me
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, borderColor: '#FF3B3B' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border-2 border-gray-500 text-white font-semibold rounded-lg hover:border-red-accent transition duration-300 text-center glass-effect"
            >
              View Projects
            </motion.a>

            <motion.a
              href={`${import.meta.env.BASE_URL}Muhammad Siddique Khan.pdf`}
              download="Muhammad_Siddique_Khan.pdf"
              whileHover={{ scale: 1.05, borderColor: '#FF3B3B' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border-2 border-gray-500 text-white font-semibold rounded-lg hover:border-red-accent transition duration-300 text-center glass-effect"
            >
              Download Resume
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right 3D Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="h-96 lg:h-full min-h-96 relative"
        >
          <ThreeDScene />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-red-accent rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-red-accent rounded-full animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  )
}
