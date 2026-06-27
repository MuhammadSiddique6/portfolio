import { useState } from 'react'
import { motion } from 'framer-motion'

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'muhammadsiddiquekhan5@gmail.com'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: `Portfolio Contact: ${formData.subject}`,
          _captcha: false,
          _template: 'table',
        }),
      })

      const data = await response.json()

      if (response.ok && data.success === 'true') {
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setStatus(null), 5000)
      } else {
        throw new Error(data.message || 'Failed to send message')
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus(null), 5000)
    } finally {
      setLoading(false)
    }
  }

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
    <section id="contact" className="py-20 px-4 bg-dark-blue">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <div className="h-1 w-20 bg-red-accent mx-auto"></div>
            <p className="text-gray-400 text-lg mt-6">
              Have a project in mind or want to collaborate? Feel free to reach out!
            </p>
          </motion.div>

          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            className="glass-effect p-8 rounded-xl space-y-6"
          >
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-300 text-center font-semibold"
              >
                ✓ Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-300 text-center font-semibold"
              >
                ✗ Error sending message. Please try again or email me directly.
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div variants={itemVariants}>
                <label className="block text-gray-300 font-semibold mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-black/50 border border-gray-600 rounded-lg focus:border-red-accent focus:outline-none transition duration-300 text-white placeholder-gray-500"
                  placeholder="Your Name"
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-gray-300 font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-black/50 border border-gray-600 rounded-lg focus:border-red-accent focus:outline-none transition duration-300 text-white placeholder-gray-500"
                  placeholder="your@email.com"
                />
              </motion.div>
            </div>

            <motion.div variants={itemVariants}>
              <label className="block text-gray-300 font-semibold mb-2">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-black/50 border border-gray-600 rounded-lg focus:border-red-accent focus:outline-none transition duration-300 text-white placeholder-gray-500"
                placeholder="Project Subject"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-gray-300 font-semibold mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                className="w-full px-4 py-3 bg-dark-black/50 border border-gray-600 rounded-lg focus:border-red-accent focus:outline-none transition duration-300 text-white placeholder-gray-500 resize-none"
                placeholder="Tell me about your project..."
              />
            </motion.div>

            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 59, 59, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className="w-full px-8 py-3 bg-red-accent text-white font-bold rounded-lg hover:bg-red-accent/80 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed red-glow"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </motion.button>

            <p className="text-center text-gray-500 text-sm">
              Or email me directly at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-red-accent hover:underline">
                {CONTACT_EMAIL}
              </a>
            </p>
          </motion.form>
        </motion.div>
      </div>
    </section>
  )
}
