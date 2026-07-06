// All 8 possible winning combinations on a 3x3 board (rows, columns, diagonals)
export const WIN_LINES = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal ↘
  [2, 4, 6], // diagonal ↙
]

/**
 * Inspects the board and returns winner info if one exists.
 * @param {Array<string|null>} squares - length-9 board state
 * @returns {{ winner: string, line: number[] } | null}
 */
export function calculateWinner(squares) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line }
    }
  }
  return null
}

/** A draw is when every square is filled and nobody has won. */
export function isDraw(squares) {
  return squares.every((sq) => sq !== null) && !calculateWinner(squares)
}

/** Returns the indices of empty squares. */
export function getEmptyIndices(squares) {
  return squares.reduce((acc, sq, idx) => {
    if (sq === null) acc.push(idx)
    return acc
  }, [])
}
