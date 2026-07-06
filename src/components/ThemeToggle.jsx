import { motion } from 'framer-motion'
import { FiMoon, FiSun } from 'react-icons/fi'
import '../styles/ThemeToggle.css'

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  return (
    <button
      className="theme-toggle"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <motion.div
        className="theme-toggle__thumb"
        layout
        animate={{ x: isDark ? 0 : 26 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        {isDark ? <FiMoon /> : <FiSun />}
      </motion.div>
    </button>
  )
}

export default ThemeToggle
