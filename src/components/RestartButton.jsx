import { motion } from 'framer-motion'
import '../styles/Button.css'

/**
 * A generic pill-shaped action button reused for Restart, New Game,
 * Reset Scoreboard, Undo, etc. Kept generic + prop-driven instead of
 * duplicating button markup/styles across the app (DRY).
 */
function RestartButton({ onClick, children, icon: Icon, variant = 'primary', disabled = false }) {
  return (
    <motion.button
      className={`action-btn action-btn--${variant}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.045, y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.96 } : {}}
    >
      {Icon && <Icon className="action-btn__icon" />}
      <span>{children}</span>
    </motion.button>
  )
}

export default RestartButton
