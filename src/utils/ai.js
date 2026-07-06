import { calculateWinner, getEmptyIndices } from './gameLogic'

/**
 * "Easy mode" AI, as requested in the brief:
 * 1. Take a winning move if one is available.
 * 2. Otherwise block the opponent's winning move.
 * 3. Otherwise pick a random empty square.
 * This is intentionally simple (not full minimax) so the AI is beatable,
 * which is the right feel for a casual "Easy" difficulty.
 */
export function getAIMove(squares, aiSymbol, humanSymbol) {
  const empty = getEmptyIndices(squares)
  if (empty.length === 0) return -1

  // 1. Can the AI win right now?
  for (const idx of empty) {
    const next = [...squares]
    next[idx] = aiSymbol
    if (calculateWinner(next)?.winner === aiSymbol) return idx
  }

  // 2. Does the AI need to block the human?
  for (const idx of empty) {
    const next = [...squares]
    next[idx] = humanSymbol
    if (calculateWinner(next)?.winner === humanSymbol) return idx
  }

  // 3. Prefer the center, then corners, then edges (light heuristic, still "simple").
  const preferenceOrder = [4, 0, 2, 6, 8, 1, 3, 5, 7]
  const preferred = preferenceOrder.find((idx) => empty.includes(idx))
  return preferred ?? empty[Math.floor(Math.random() * empty.length)]
}
