import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiRefreshCw, FiHome } from 'react-icons/fi'

import Board from './components/Board'
import GameStatus from './components/GameStatus'
import ScoreBoard from './components/ScoreBoard'
import RestartButton from './components/RestartButton'
import MoveHistory from './components/MoveHistory'
import WinnerModal from './components/WinnerModal'
import SetupScreen from './components/SetupScreen'
import ThemeToggle from './components/ThemeToggle'
import Particles from './components/Particles'
import TurnTimer from './components/TurnTimer'

import { calculateWinner, isDraw } from './utils/gameLogic'
import { getAIMove } from './utils/ai'
import { playSound } from './utils/sound'
import { useLocalStorage } from './hooks/useLocalStorage'

import './styles/App.css'

const EMPTY_BOARD = Array(9).fill(null)
const otherSymbol = (s) => (s === 'X' ? 'O' : 'X')

function App() {
  // ---------- Persisted state (survives refresh, no backend needed) ----------
  const [theme, setTheme] = useLocalStorage('ttt-theme', 'dark')
  const [scores, setScores] = useLocalStorage('ttt-scores', { X: 0, O: 0, draws: 0 })
  const [bestStreak, setBestStreak] = useLocalStorage('ttt-best-streak', { symbol: null, count: 0 })

  // ---------- Session state ----------
  const [screen, setScreen] = useState('setup') // 'setup' | 'game'
  const [players, setPlayers] = useState({
    X: { name: 'Player 1', emoji: '❌' },
    O: { name: 'Player 2', emoji: '⭕' },
  })
  const [vsAI, setVsAI] = useState(false)
  const [startingSymbol, setStartingSymbol] = useState('X')

  // ---------- Round state (board + history) ----------
  const [history, setHistory] = useState([EMPTY_BOARD])
  const [moveMeta, setMoveMeta] = useState([]) // [{symbol, index}, ...]
  const [currentStep, setCurrentStep] = useState(0)
  const [roundResult, setRoundResult] = useState(null) // { winner: 'X'|'O'|null }
  const [currentStreak, setCurrentStreak] = useState({ symbol: null, count: 0 })

  const scoredRef = useRef(false) // guards against double-counting a finished round
  const aiTimeoutRef = useRef(null)

  const squares = history[currentStep]
  const isLatestStep = currentStep === history.length - 1
  const winnerInfo = useMemo(() => calculateWinner(squares), [squares])
  const draw = useMemo(() => isDraw(squares), [squares])
  const gameOver = Boolean(winnerInfo) || draw

  const currentSymbol = currentStep % 2 === 0 ? startingSymbol : otherSymbol(startingSymbol)

  // ---------- Derived display helpers ----------
  const statusColorVar = winnerInfo
    ? winnerInfo.winner === 'X' ? '--x-color' : '--o-color'
    : draw
    ? '--text-muted'
    : currentSymbol === 'X' ? '--x-color' : '--o-color'

  const statusText = !isLatestStep
    ? 'Viewing a past move — jump to the latest move to keep playing'
    : winnerInfo
    ? `${players[winnerInfo.winner].emoji} ${players[winnerInfo.winner].name} wins!`
    : draw
    ? "🤝 It's a draw!"
    : `${players[currentSymbol].emoji} ${players[currentSymbol].name}'s turn`

  // =========================================================
  // Round / game lifecycle
  // =========================================================
  function startNewRound() {
    clearTimeout(aiTimeoutRef.current)
    setHistory([EMPTY_BOARD])
    setMoveMeta([])
    setCurrentStep(0)
    setRoundResult(null)
    setStartingSymbol(Math.random() < 0.5 ? 'X' : 'O') // randomly choose starting player
    scoredRef.current = false
  }

  function handleStartGame({ players: newPlayers, vsAI: newVsAI }) {
    setPlayers(newPlayers)
    setVsAI(newVsAI)
    setScreen('game')
    startNewRound()
  }

  function handleBackToSetup() {
    clearTimeout(aiTimeoutRef.current)
    setScreen('setup')
  }

  function handleResetScoreboard() {
    setScores({ X: 0, O: 0, draws: 0 })
    setBestStreak({ symbol: null, count: 0 })
    setCurrentStreak({ symbol: null, count: 0 })
  }

  // =========================================================
  // Making a move (shared by human clicks and the AI)
  // =========================================================
  function makeMove(idx) {
    if (squares[idx] || gameOver || !isLatestStep) return

    const symbol = currentSymbol
    const nextSquares = [...squares]
    nextSquares[idx] = symbol

    setHistory((h) => [...h.slice(0, currentStep + 1), nextSquares])
    setMoveMeta((m) => [...m.slice(0, currentStep), { symbol, index: idx }])
    setCurrentStep((s) => s + 1)

    symbol === 'X' ? playSound.moveX() : playSound.moveO()
  }

  function handleSquareClick(idx) {
    if (vsAI && currentSymbol === 'O') return // block manual clicks during the AI's turn
    makeMove(idx)
  }

  function handleUndo() {
    if (currentStep === 0) return
    clearTimeout(aiTimeoutRef.current)
    playSound.undo()
    // In vs-AI mode, undo a full human+AI round trip so the human always lands back on their own turn.
    const stepsBack = vsAI && currentStep >= 2 ? 2 : 1
    setCurrentStep((s) => Math.max(0, s - stepsBack))
    setRoundResult(null)
  }

  function handleJumpTo(step) {
    clearTimeout(aiTimeoutRef.current)
    setCurrentStep(step)
    setRoundResult(null)
  }

  // =========================================================
  // Effects
  // =========================================================

  // AI's turn: after a brief "thinking" delay, play a move.
  useEffect(() => {
    if (!vsAI || screen !== 'game') return
    if (gameOver || !isLatestStep) return
    if (currentSymbol !== 'O') return

    aiTimeoutRef.current = setTimeout(() => {
      const idx = getAIMove(squares, 'O', 'X')
      if (idx !== -1) makeMove(idx)
    }, 550)

    return () => clearTimeout(aiTimeoutRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [squares, vsAI, screen, currentSymbol, gameOver, isLatestStep])

  // Round finished: update scores, streaks, and open the celebration modal (once per round).
  useEffect(() => {
    if (!gameOver || !isLatestStep || scoredRef.current) return
    scoredRef.current = true

    if (winnerInfo) {
      const winner = winnerInfo.winner
      setScores((s) => ({ ...s, [winner]: s[winner] + 1 }))
      setCurrentStreak((prev) => {
        const next = prev.symbol === winner ? { symbol: winner, count: prev.count + 1 } : { symbol: winner, count: 1 }
        setBestStreak((best) => (next.count > best.count ? next : best))
        return next
      })
      playSound.win()
    } else {
      setScores((s) => ({ ...s, draws: s.draws + 1 }))
      setCurrentStreak({ symbol: null, count: 0 })
      playSound.draw()
    }

    setRoundResult({ winner: winnerInfo ? winnerInfo.winner : null })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameOver, isLatestStep])

  // Theme is reflected on the <html> element so plain CSS variables can react to it.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Keyboard accessibility: number keys 1-9 play a square, R restarts, U undoes.
  useEffect(() => {
    function onKeyDown(e) {
      if (screen !== 'game') return
      if (e.key >= '1' && e.key <= '9') {
        handleSquareClick(Number(e.key) - 1)
      } else if (e.key.toLowerCase() === 'r') {
        startNewRound()
      } else if (e.key.toLowerCase() === 'u') {
        handleUndo()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, squares, currentSymbol, gameOver, isLatestStep, vsAI])

  const moveCount = history.length - 1

  return (
    <div className="app">
      <Particles />

      <AnimatePresence mode="wait">
        {screen === 'setup' ? (
          <motion.div key="setup" className="app__setup-wrap" style={{ position: 'relative', zIndex: 1 }}>
            <SetupScreen onStart={handleStartGame} />
          </motion.div>
        ) : (
          <motion.div
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}
          >
            <div className="app__topbar">
              <div className="app__brand">
                <span className="app__brand-dot" />
                Tic Tac Toe
              </div>
              <ThemeToggle theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
            </div>

            <div className="app__game-wrap">
              <div className="app__board-col">
                <GameStatus status={statusText} activeColorVar={statusColorVar} />

                <Board
                  squares={squares}
                  onSquareClick={handleSquareClick}
                  winLine={winnerInfo?.line}
                  disabled={gameOver || !isLatestStep || (vsAI && currentSymbol === 'O')}
                  players={players}
                />

                <TurnTimer
                  resetKey={currentStep}
                  colorVar={currentSymbol === 'X' ? '--x-color' : '--o-color'}
                  paused={gameOver || !isLatestStep}
                />

                <div className="app__meta-row">
                  <span>Move {moveCount} / 9</span>
                  <span>Starting player: {players[startingSymbol].emoji} {players[startingSymbol].name}</span>
                </div>

                <div className="app__actions">
                  <RestartButton onClick={startNewRound} icon={FiRefreshCw} variant="primary">
                    Restart
                  </RestartButton>
                  <RestartButton onClick={handleBackToSetup} icon={FiHome} variant="ghost">
                    New game
                  </RestartButton>
                </div>
              </div>

              <div className="app__side-col">
                <ScoreBoard players={players} scores={scores} bestStreak={bestStreak} onReset={handleResetScoreboard} />
                <MoveHistory
                  moves={moveMeta}
                  currentStep={currentStep}
                  onJumpTo={handleJumpTo}
                  onUndo={handleUndo}
                  canUndo={currentStep > 0}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <WinnerModal
        result={screen === 'game' ? roundResult : null}
        players={players}
        onPlayAgain={startNewRound}
        onClose={() => setRoundResult(null)}
      />

      <footer className="app__footer">Built by PARTHI · Press 1-9 to play, R to restart</footer>
    </div>
  )
}

export default App
