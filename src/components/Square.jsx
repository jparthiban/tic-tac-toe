import { motion } from 'framer-motion'
import '../styles/Square.css'

/**
 * A single board cell.
 *
 * Props:
 * - value: 'X' | 'O' | null           -> what's currently placed here
 * - onClick: fn                       -> called when the square is played
 * - isWinning: bool                   -> true if this cell is part of the winning line
 * - disabled: bool                    -> true once the game is over or square is filled
 * - symbolColorVar: string            -> CSS var name to color the mark ('--x-color' | '--o-color')
 * - index: number                     -> board index, used for accessible labeling & keyboard shortcut
 */
function Square({ value, onClick, isWinning, disabled, symbolColorVar, index }) {
  return (
    <motion.button
      className={`square ${isWinning ? 'square--winning' : ''}`}
      style={{ '--mark-color': `var(${symbolColorVar || '--accent'})` }}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.04 } : {}}
      whileTap={!disabled ? { scale: 0.94 } : {}}
      aria-label={value ? `Square ${index + 1}, ${value}` : `Square ${index + 1}, empty`}
    >
      {value && (
        <motion.span
          className="square__mark"
          initial={{ scale: 0, rotate: -45, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 350, damping: 18 }}
        >
          {value}
        </motion.span>
      )}
    </motion.button>
  )
}

export default Square
