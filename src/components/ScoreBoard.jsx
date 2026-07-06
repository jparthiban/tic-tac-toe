import { motion } from 'framer-motion'
import { FiRotateCcw } from 'react-icons/fi'
import '../styles/ScoreBoard.css'

/**
 * Displays running Wins / Draws / Losses for both players plus the
 * best win streak, and offers a reset. Purely presentational — all the
 * numbers live in App's state and are passed down as props (state lifting).
 */
function ScoreBoard({ players, scores, bestStreak, onReset }) {
  const cards = [
    { key: 'X', label: players.X.name, emoji: players.X.emoji, value: scores.X, colorVar: '--x-color' },
    { key: 'draws', label: 'Draws', emoji: '🤝', value: scores.draws, colorVar: '--text-muted' },
    { key: 'O', label: players.O.name, emoji: players.O.emoji, value: scores.O, colorVar: '--o-color' },
  ]

  return (
    <div className="scoreboard">
      <div className="scoreboard__row">
        {cards.map((card) => (
          <motion.div
            className="scoreboard__card"
            key={card.key}
            style={{ '--card-color': `var(${card.colorVar})` }}
            layout
          >
            <span className="scoreboard__emoji">{card.emoji}</span>
            <span className="scoreboard__label">{card.label}</span>
            <motion.span
              className="scoreboard__value"
              key={card.value}
              initial={{ scale: 1.4, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              {card.value}
            </motion.span>
          </motion.div>
        ))}
      </div>

      <div className="scoreboard__footer">
        <span className="scoreboard__streak">🔥 Best streak: {bestStreak.count} ({bestStreak.symbol ?? '—'})</span>
        <button className="scoreboard__reset" onClick={onReset}>
          <FiRotateCcw /> Reset scoreboard
        </button>
      </div>
    </div>
  )
}

export default ScoreBoard
