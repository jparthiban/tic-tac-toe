import { useEffect, useState } from 'react'
import '../styles/TurnTimer.css'

/**
 * A light-weight "time spent on this turn" indicator. It resets every time
 * `resetKey` changes (App passes the move count, so a new move restarts it).
 * Demonstrates useEffect with cleanup (clearing the interval).
 */
function TurnTimer({ resetKey, colorVar, paused }) {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    setSeconds(0)
    if (paused) return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id) // cleanup avoids leaked intervals on unmount/reset
  }, [resetKey, paused])

  const widthPct = Math.min((seconds / 30) * 100, 100)

  return (
    <div className="turn-timer">
      <div className="turn-timer__track">
        <div
          className="turn-timer__bar"
          style={{ width: `${widthPct}%`, background: `var(${colorVar})` }}
        />
      </div>
      <span className="turn-timer__label">{seconds}s this turn</span>
    </div>
  )
}

export default TurnTimer
