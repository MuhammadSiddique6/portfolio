import { motion } from 'framer-motion'
import CompanyLogo from '../components/CompanyLogo'

export default function Experience() {
  const experiences = [
    {
      title: 'Data Annotation',
      company: 'Motive',
      period: 'Nov 2025 – Present',
      description: 'Working on data annotation and quality assurance for AI models.',
      skills: ['Data Annotation', 'QA', 'Machine Learning', 'Python', 'Data Labeling', 'Data Preprocessing', ],
      logo: '/logos/motive.jpg',
      initials: 'M',
      website: 'https://gomotive.com',
    },
    {
      title: 'Node.js Trainee Developer',
      company: 'TEKHQS',
      period: 'April 2025 – June 2025',
      description: 'Developed backend services using Node.js and Express.js.',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'JavaScript', 'WebSockets', 'Blockchain',, 'Postman', 'Multer', 'Cloudinary', 'Socket.io', 'WebSockets','Redis'],
      logo: '/logos/tekhqs.jpg',
      initials: 'TQ',
      website: 'https://tekhqs.com/',
    },
    {
      title: 'MERN Stack Intern',
      company: 'Al Burraq Technology LLC',
      period: 'Jan 2025 – April 2025',
      description: 'Developed full-stack web applications using React and Node.js.',
      skills: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Swagger', 'REST APIs', 'JWT Authentication', 'Postman', 'Multer', 'Cloudinary', 'Socket.io', 'WebSockets'],
      logo: '/logos/al-burraq.jpg',
      initials: 'AB',
      website: 'https://www.al-burraq.com',
    },
    {
      title: 'Data Analyst',
      company: 'Artificial Intelligence Community of Pakistan',
      period: 'Jan 2024 – Feb 2024',
      description: 'Analyzed datasets and created insights using Python and data science tools.',
      skills: ['Python', 'Data Analysis', 'Pandas', 'Visualization', 'Matplotlib', 'Seaborn', 'Data Cleaning'],
      logo: '/logos/aicp.jpg',
      initials: 'AI',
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="experience" className="py-20 px-4 bg-dark-black/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <div className="h-1 w-20 bg-red-accent mx-auto"></div>
          </motion.div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative pl-14 border-l-2 border-red-accent/30 hover:border-red-accent transition duration-300"
              >
                <div className="absolute -left-6 top-6">
                  <CompanyLogo
                    logo={exp.logo}
                    company={exp.company}
                    initials={exp.initials}
                    website={exp.website}
                  />
                </div>

                <motion.div
                  whileHover={{ x: 10 }}
                  className="glass-effect p-6 rounded-lg transition duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-3">
                    <div className="min-w-0">
                      <h3 className="text-2xl font-bold text-red-accent">{exp.title}</h3>
                      <p className="text-gray-400">{exp.company}</p>
                    </div>
                    <span className="text-sm text-gray-500 shrink-0 md:text-right">{exp.period}</span>
                  </div>

                  <p className="text-gray-300 mb-4">{exp.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-red-accent/20 text-red-accent rounded-full text-xs font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
