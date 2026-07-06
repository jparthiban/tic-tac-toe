import { AnimatePresence, motion } from 'framer-motion'
import { FiRefreshCw, FiX } from 'react-icons/fi'
import Confetti from './Confetti'
import '../styles/WinnerModal.css'

/**
 * Modal shown when a round ends, either with a winner or a draw.
 * `result` is null while the round is ongoing, so this component
 * renders nothing (via AnimatePresence) until there's something to show.
 */
function WinnerModal({ result, players, onPlayAgain, onClose }) {
  return (
    <AnimatePresence>
      {result && (
        <motion.div
          className="winner-modal__overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {result.winner && <Confetti />}
          <motion.div
            className="winner-modal"
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button className="winner-modal__close" onClick={onClose} aria-label="Close">
              <FiX />
            </button>

            <div className="winner-modal__emoji">
              {result.winner ? players[result.winner].emoji : '🤝'}
            </div>

            <h2 className="winner-modal__title">
              {result.winner ? `${players[result.winner].name} wins!` : "It's a draw!"}
            </h2>
            <p className="winner-modal__subtitle">
              {result.winner
                ? 'Three in a row — victory secured.'
                : 'Every square is full. Nobody cracked it this time.'}
            </p>

            <button className="winner-modal__cta" onClick={onPlayAgain}>
              <FiRefreshCw /> Play again
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default WinnerModal
