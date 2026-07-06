import { motion } from 'framer-motion'
import { FiCornerUpLeft } from 'react-icons/fi'
import '../styles/MoveHistory.css'

const COL_LABELS = ['A', 'B', 'C']

/**
 * Shows every move played this round. Clicking an entry time-travels the
 * board to that point (a classic demonstration of lists + state lifting).
 * The Undo button just jumps back one step, which is the more common ask.
 */
function MoveHistory({ moves, currentStep, onJumpTo, onUndo, canUndo }) {
  return (
    <div className="move-history">
      <div className="move-history__header">
        <h3>Move history</h3>
        <button className="move-history__undo" onClick={onUndo} disabled={!canUndo}>
          <FiCornerUpLeft /> Undo
        </button>
      </div>

      <ol className="move-history__list">
        {moves.map((move, step) => {
          const label =
            step === 0
              ? 'Game start'
              : `Move #${step}: ${move.symbol} → ${COL_LABELS[move.index % 3]}${Math.floor(move.index / 3) + 1}`
          return (
            <motion.li key={step} layout>
              <button
                className={`move-history__item ${step === currentStep ? 'move-history__item--active' : ''}`}
                onClick={() => onJumpTo(step)}
              >
                {label}
              </button>
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}

export default MoveHistory
