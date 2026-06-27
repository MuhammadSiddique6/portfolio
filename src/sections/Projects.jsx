import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const MOBILE_INITIAL_COUNT = 3

export default function Projects() {
  const [showAll, setShowAll] = useState(false)
  const projects = [
    {
      title: 'AI Tourist Recommendation System',
      description: 'AI-powered recommendation system for tourists to explore destinations based on preferences.',
      tech: ['React', 'Node.js', 'TensorFlow', 'SQLite', 'REST APIs'],
      githubFront: 'https://github.com/MuhammadSiddique6',
      githubBack: 'https://github.com/MuhammadSiddique6',
      demo: '#',
    },
    {
      title: 'Plant Species Classification',
      description: 'Deep learning model to classify plant species using images with ResNet50 architecture.',
      tech: ['Python', 'TensorFlow', 'ResNet50', 'Keras', 'OpenCV'],
      githubBack: 'https://github.com/MuhammadSiddique6',
      demo: '#',
    },
    {
      title: 'LearnyMation',
      description: 'Mobile and web learning platform with AI-powered personalized recommendation system.',
      tech: ['React Native', 'Node.js', 'AI Recommendation', 'MongoDB', 'Express.js'],
      githubFront: 'https://github.com/MuhammadSiddique6',
      githubBack: 'https://github.com/MuhammadSiddique6',
      demo: '#',
    },
    {
      title: 'Matrimonial Web & Mobile App',
      description: 'Complete matrimonial platform with face verification for secure profile matching.',
      tech: ['MERN Stack', 'Face Verification', 'Socket.io', 'Redis'],
      githubFront: 'https://github.com/MuhammadSiddique6',
      demo: '#',
    },
    {
      title: 'Movie Uploader Project',
      description: 'Movie sharing platform with role-based access control (RBAC) and user management.',
      tech: ['MERN Stack', 'RBAC', 'JWT', 'Multer', 'MongoDB'],
      githubFront: 'https://github.com/MuhammadSiddique6',
      demo: '#',
    },
    {
      title: 'ScaleLoop',
      description: 'Modern SaaS landing page showcasing scalable solutions with beautiful animations.',
      tech: ['React', 'Tailwind CSS', 'Framer Motion'],
      githubFront: 'https://github.com/MuhammadSiddique6',
      demo: '#',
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
    <section id="projects" className="py-20 px-4 bg-dark-blue">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="h-1 w-20 bg-red-accent mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className={`glass-effect rounded-xl overflow-hidden group cursor-pointer transition duration-300 hover:shadow-2xl hover:shadow-red-accent/30 ${
                  !showAll && index >= MOBILE_INITIAL_COUNT ? 'hidden md:block' : ''
                }`}
              >
                {/* Placeholder Image */}
                <div className="h-48 bg-gradient-to-br from-red-accent/20 to-red-accent/5 flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-blue to-transparent opacity-60"></div>
                  <div className="relative z-10 text-center">
                    <h3 className="text-lg font-bold text-white px-4">{project.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-red-accent/10 text-red-accent text-xs rounded font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    {project.githubFront && (
                      <motion.a
                        href={project.githubFront}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2 }}
                        className="flex items-center gap-2 px-4 py-2 bg-red-accent/20 text-red-accent rounded-lg hover:bg-red-accent/30 transition duration-300 text-sm font-semibold"
                      >
                        <FaGithub /> Frontend
                      </motion.a>
                    )}
                    {project.githubBack && (
                      <motion.a
                        href={project.githubBack}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2 }}
                        className="flex items-center gap-2 px-4 py-2 bg-red-accent/20 text-red-accent rounded-lg hover:bg-red-accent/30 transition duration-300 text-sm font-semibold"
                      >
                        <FaGithub /> Backend
                      </motion.a>
                    )}
                    {project.demo !== '#' && (
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2 }}
                        className="flex items-center gap-2 px-4 py-2 bg-red-accent text-white rounded-lg hover:bg-red-accent/80 transition duration-300 text-sm font-semibold"
                      >
                        <FaExternalLinkAlt /> Demo
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {projects.length > MOBILE_INITIAL_COUNT && (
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
