import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiCpu, FiUsers, FiPlay } from 'react-icons/fi'
import '../styles/SetupScreen.css'

const EMOJI_CHOICES = ['❌', '⭕', '😏', '💅', '🤷', '👑', '🐱', '👻']

/**
 * Collects player names, mark/emoji preference, and whether player 2
 * should be the AI, before the match begins. Fully controlled inputs
 * demonstrate two-way binding via useState + onChange.
 */
function SetupScreen({ onStart }) {
  const [nameX, setNameX] = useState('Player 1')
  const [nameO, setNameO] = useState('Player 2')
  const [emojiX, setEmojiX] = useState('❌')
  const [emojiO, setEmojiO] = useState('⭕')
  const [vsAI, setVsAI] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    onStart({
      players: {
        X: { name: nameX.trim() || 'Player 1', emoji: emojiX },
        O: { name: vsAI ? 'CPU' : nameO.trim() || 'Player 2', emoji: emojiO },
      },
      vsAI,
    })
  }

  return (
    <motion.form
      className="setup"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <h1 className="setup__title">Tic&nbsp;Tac&nbsp;Toe</h1>
      <p className="setup__subtitle">Set your names, pick your marks, start playing.</p>

      <div className="setup__mode">
        <button
          type="button"
          className={`setup__mode-btn ${!vsAI ? 'setup__mode-btn--active' : ''}`}
          onClick={() => setVsAI(false)}
        >
          <FiUsers /> 2 Players
        </button>
        <button
          type="button"
          className={`setup__mode-btn ${vsAI ? 'setup__mode-btn--active' : ''}`}
          onClick={() => setVsAI(true)}
        >
          <FiCpu /> Vs CPU (Easy)
        </button>
      </div>

      <div className="setup__players">
        <div className="setup__player" style={{ '--player-color': 'var(--x-color)' }}>
          <label htmlFor="nameX">Player X</label>
          <input
            id="nameX"
            value={nameX}
            maxLength={14}
            onChange={(e) => setNameX(e.target.value)}
            placeholder="Enter name"
          />
          <div className="setup__emoji-row">
            {EMOJI_CHOICES.map((em) => (
              <button
                type="button"
                key={em}
                className={`setup__emoji ${emojiX === em ? 'setup__emoji--active' : ''}`}
                onClick={() => setEmojiX(em)}
                aria-label={`Choose ${em} as mark`}
              >
                {em}
              </button>
            ))}
          </div>
        </div>

        <div className="setup__player" style={{ '--player-color': 'var(--o-color)' }}>
          <label htmlFor="nameO">{vsAI ? 'CPU' : 'Player O'}</label>
          <input
            id="nameO"
            value={vsAI ? 'CPU' : nameO}
            maxLength={14}
            disabled={vsAI}
            onChange={(e) => setNameO(e.target.value)}
            placeholder="Enter name"
          />
          <div className="setup__emoji-row">
            {EMOJI_CHOICES.map((em) => (
              <button
                type="button"
                key={em}
                className={`setup__emoji ${emojiO === em ? 'setup__emoji--active' : ''}`}
                onClick={() => setEmojiO(em)}
                disabled={em === emojiX}
                aria-label={`Choose ${em} as mark`}
              >
                {em}
              </button>
            ))}
          </div>
        </div>
      </div>

      <motion.button
        type="submit"
        className="setup__start"
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        <FiPlay /> Start game
      </motion.button>
    </motion.form>
  )
}

export default SetupScreen
