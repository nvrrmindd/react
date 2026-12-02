import { useCallback, useState } from 'react'

/** useState that is also saved in localStorage (safe if storage is blocked). */
export default function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch {
      return initial
    }
  })

  const update = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next
        try {
          localStorage.setItem(key, JSON.stringify(resolved))
        } catch {
          /* private mode — keep in memory only */
        }
        return resolved
      })
    },
    [key]
  )

  return [value, update]
}
