import { useState, useEffect } from 'react'

/**
 * Behaves exactly like useState, but reads its initial value from
 * localStorage and writes every update back to it. This is what lets
 * scores / best streak / theme survive a page refresh with zero backend.
 */
export function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : defaultValue
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // localStorage can fail in private browsing / storage-full states.
      // Failing silently keeps the game playable either way.
    }
  }, [key, value])

  return [value, setValue]
}
