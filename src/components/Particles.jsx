import { useMemo } from 'react'
import { motion } from 'framer-motion'
import '../styles/Particles.css'

/**
 * Slow-drifting ambient glow orbs behind the game card. Purely decorative,
 * memoized so their random paths are stable across re-renders (e.g. when
 * a square is clicked and App re-renders).
 */
function Particles({ count = 5 }) {
  const orbs = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        size: 180 + Math.random() * 220,
        top: Math.random() * 100,
        left: Math.random() * 100,
        duration: 18 + Math.random() * 14,
        colorClass: i % 2 === 0 ? 'particle--cyan' : 'particle--magenta',
      })),
    [count]
  )

  return (
    <div className="particles" aria-hidden="true">
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className={`particle ${orb.colorClass}`}
          style={{ width: orb.size, height: orb.size, top: `${orb.top}%`, left: `${orb.left}%` }}
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -30, 20, 0],
          }}
          transition={{ duration: orb.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

export default Particles
