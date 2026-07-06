// All sound effects are synthesized with the Web Audio API so the project
// never needs to ship binary asset files. A single shared AudioContext is
// created lazily (browsers block audio until a user gesture happens).

let audioCtx = null
function getCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') audioCtx.resume()
  return audioCtx
}

function tone({ freq, duration = 0.12, type = 'sine', volume = 0.18, delay = 0 }) {
  const ctx = getCtx()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.value = volume

  osc.connect(gain)
  gain.connect(ctx.destination)

  const start = ctx.currentTime + delay
  gain.gain.setValueAtTime(volume, start)
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration)

  osc.start(start)
  osc.stop(start + duration)
}

export const playSound = {
  moveX: () => tone({ freq: 620, type: 'triangle', duration: 0.1 }),
  moveO: () => tone({ freq: 460, type: 'triangle', duration: 0.1 }),
  click: () => tone({ freq: 350, type: 'sine', duration: 0.06, volume: 0.12 }),
  undo: () => tone({ freq: 260, type: 'sine', duration: 0.08, volume: 0.12 }),
  draw: () => {
    tone({ freq: 300, type: 'sawtooth', duration: 0.2, volume: 0.12 })
    tone({ freq: 220, type: 'sawtooth', duration: 0.25, volume: 0.1, delay: 0.08 })
  },
  win: () => {
    // A quick rising arpeggio to celebrate a win.
    ;[523.25, 659.25, 783.99, 1046.5].forEach((freq, i) =>
      tone({ freq, type: 'triangle', duration: 0.22, volume: 0.16, delay: i * 0.09 })
    )
  },
}
