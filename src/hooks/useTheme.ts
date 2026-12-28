import { useCallback, useEffect, useState } from 'react'
import { readString, writeString } from '@/lib'

const KEY = 'interview-prep-theme'
type Theme = 'light' | 'dark' | null

/** null = follow the OS; an explicit choice overrides it both ways. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const t = readString(KEY)
    return t === 'light' || t === 'dark' ? t : null
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme) root.setAttribute('data-theme', theme)
    else root.removeAttribute('data-theme')
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const prefersDark =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      const next: Theme =
        prev === 'dark' ? 'light' : prev === 'light' ? 'dark' : prefersDark ? 'light' : 'dark'
      writeString(KEY, next)
      return next
    })
  }, [])

  return { theme, toggle }
}
