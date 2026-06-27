import { useState } from 'react'
import { motion } from 'framer-motion'

const sizeClasses = {
  sm: 'w-10 h-10 text-xs',
  md: 'w-12 h-12 text-sm',
  lg: 'w-14 h-14 text-base',
}

export default function CompanyLogo({
  logo,
  company,
  initials,
  website,
  size = 'md',
}) {
  const [imageError, setImageError] = useState(false)
  const showImage = logo && !imageError

  const logoContent = (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={website ? { scale: 0.98 } : undefined}
      title={company}
      className={`${sizeClasses[size]} group relative rounded-full overflow-hidden flex items-center justify-center shrink-0 border-2 border-red-accent/40 bg-dark-blue shadow-lg transition-all duration-300 hover:border-red-accent hover:shadow-[0_0_20px_rgba(255,59,59,0.35)]`}
    >
      {showImage ? (
        <img
          src={logo}
          alt={`${company} logo`}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <span className="font-bold text-red-accent tracking-tight">{initials}</span>
      )}
      <div className="absolute inset-0 rounded-full bg-red-accent/0 group-hover:bg-red-accent/10 transition-colors duration-300" />
    </motion.div>
  )

  if (website) {
    return (
      <a
        href={website}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${company}`}
        className="inline-flex"
      >
        {logoContent}
      </a>
    )
  }

  return logoContent
}
