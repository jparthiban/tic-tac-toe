import { AnimatePresence, motion } from 'framer-motion'
import '../styles/GameStatus.css'

/**
 * Announces game state above the board: whose turn it is, or the outcome.
 * AnimatePresence + a `key` that changes with the message lets Framer Motion
 * crossfade between states instead of an abrupt text swap.
 */
function GameStatus({ status, activeColorVar }) {
  return (
    <div className="game-status">
      <AnimatePresence mode="wait">
        <motion.p
          key={status}
          className="game-status__text"
          style={{ '--active-color': `var(${activeColorVar})` }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {status}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

export default GameStatus
