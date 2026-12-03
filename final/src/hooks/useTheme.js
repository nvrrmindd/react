import { useCallback, useEffect, useState } from 'react'
import { readJSON, writeJSON } from '../services/storage'

/**
 * Light / dark theme.
 * The choice is saved in localStorage (through the storage service) and put on <html data-theme="...">.
 * All colors in styles.css are CSS variables, and [data-theme='dark'] gives them other values.
 */
export default function useTheme() {
  const [theme, setTheme] = useState(() => readJSON('theme', 'light'))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    writeJSON('theme', theme)
  }, [theme])

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'light' ? 'dark' : 'light')), [])

  return { theme, toggleTheme }
}
