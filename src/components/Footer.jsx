import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/MuhammadSiddique6', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/msiddique6', label: 'LinkedIn' },
    { icon: FaEnvelope, href: 'mailto:muhammadsiddiquekhan5@gmail.com', label: 'Email' },
  ]

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative bg-dark-black border-t border-red-accent/20"
    >
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center md:text-left"
          >
            <h3 className="text-2xl font-bold gradient-text mb-2">Muhammad Siddique</h3>
            <p className="text-gray-400">AI Engineer | Data Scientist | MERN Developer</p>
          </motion.div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#about" className="hover:text-red-accent transition duration-300">About</a></li>
              <li><a href="#skills" className="hover:text-red-accent transition duration-300">Skills</a></li>
              <li><a href="#projects" className="hover:text-red-accent transition duration-300">Projects</a></li>
              <li><a href="#contact" className="hover:text-red-accent transition duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-semibold mb-4">Connect With Me</h4>
            <div className="flex justify-center md:justify-end gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  className="text-gray-400 hover:text-red-accent transition duration-300 text-2xl"
                >
                  <social.icon />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-600/30 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
            <p>© 2026 Muhammad Siddique. All rights reserved.</p>
            <p>Designed and Developed with <span className="text-red-accent">❤</span> using React & Three.js</p>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1, y: -5 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-8 right-8 p-3 bg-red-accent text-white rounded-full shadow-lg hover:shadow-2xl hover:shadow-red-accent/50 transition duration-300 z-40"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <FaArrowUp className="text-xl" />
        </motion.button>
      </div>
    </motion.footer>
  )
}
