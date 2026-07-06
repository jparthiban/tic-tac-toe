import { useMemo } from 'react'
import { motion } from 'framer-motion'
import '../styles/Confetti.css'

const COLORS = ['#00f0ff', '#ff2e9a', '#ffd166', '#7b5cff', '#37e59a']

/**
 * A pure-CSS/Framer-Motion confetti burst — no canvas or external library
 * needed. Each piece gets a random horizontal drift, rotation and color,
 * memoized once per mount so it doesn't re-randomize on re-render.
 */
function Confetti({ pieceCount = 60 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: pieceCount }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        delay: Math.random() * 0.4,
        duration: 1.8 + Math.random() * 1.2,
        rotate: Math.random() * 360,
        drift: (Math.random() - 0.5) * 200,
        size: 6 + Math.random() * 6,
      })),
    [pieceCount]
  )

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="confetti__piece"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.4,
            background: p.color,
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{ y: '110vh', opacity: 0, rotate: p.rotate, x: p.drift }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  )
}

export default Confetti
