import { useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

const THEME_COLORS: Record<Theme, string> = {
  dark: '#08080c',
  light: '#ece8e2',
}

/** Only set when the visitor picks a theme with the toggle (the old "theme" key was saved automatically). */
const STORAGE_KEY = 'theme-choice'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = localStorage.getItem(STORAGE_KEY) as Theme | null
    return stored === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(theme)

    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', THEME_COLORS[theme])
    }
  }, [theme])

  const toggleTheme = () =>
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      localStorage.setItem(STORAGE_KEY, next)
      return next
    })

  return { theme, toggleTheme }
}
