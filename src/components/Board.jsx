import { motion } from 'framer-motion'
import Square from './Square'
import '../styles/Board.css'

// Pixel coordinates (on a 0-300 viewBox) for the center of each of the 9 cells.
// Used to draw the animated "laser strike" line through the winning combo.
const CENTERS = [
  [50, 50], [150, 50], [250, 50],
  [50, 150], [150, 150], [250, 150],
  [50, 250], [150, 250], [250, 250],
]

function Board({ squares, onSquareClick, winLine, disabled, players }) {
  const lineCoords = winLine
    ? { from: CENTERS[winLine[0]], to: CENTERS[winLine[2]] }
    : null

  return (
    <motion.div
      className="board"
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="board__grid">
        {squares.map((symbol, idx) => (
          <Square
            key={idx}
            index={idx}
            value={symbol ? players[symbol].emoji : null}
            isWinning={winLine?.includes(idx)}
            disabled={disabled || symbol !== null}
            onClick={() => onSquareClick(idx)}
            symbolColorVar={symbol ? (symbol === 'X' ? '--x-color' : '--o-color') : null}
          />
        ))}
      </div>

      {/* Signature touch: a glowing neon line strikes through the winning combo */}
      {lineCoords && (
        <svg className="board__win-line" viewBox="0 0 300 300" aria-hidden="true">
          <motion.line
            x1={lineCoords.from[0]}
            y1={lineCoords.from[1]}
            x2={lineCoords.from[0]}
            y2={lineCoords.from[1]}
            animate={{ x2: lineCoords.to[0], y2: lineCoords.to[1] }}
            transition={{ duration: 0.45, ease: 'easeOut', delay: 0.15 }}
            className="board__win-line-path"
          />
        </svg>
      )}
    </motion.div>
  )
}

export default Board
