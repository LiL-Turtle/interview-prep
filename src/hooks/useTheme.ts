import { useCallback, useEffect, useState } from 'react'
import { readString, writeString } from '@/lib'

const KEY = 'interview-prep-theme'
type Theme = 'light' | 'dark' | null

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> }
}

function systemDark() {
  return (
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches
  )
}

/**
 * null = follow the OS; an explicit choice overrides it both ways.
 * `toggle(origin)` flips the theme; when the browser supports the View
 * Transitions API, the new theme is revealed with a circular wave expanding
 * from `origin` (the toggle button) out across the whole page.
 */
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

  const toggle = useCallback((origin?: { x: number; y: number }) => {
    const root = document.documentElement
    const attr = root.getAttribute('data-theme')
    const resolved: 'light' | 'dark' =
      attr === 'dark' || attr === 'light' ? attr : systemDark() ? 'dark' : 'light'
    const next: 'light' | 'dark' = resolved === 'dark' ? 'light' : 'dark'
    writeString(KEY, next)

    const apply = () => {
      root.setAttribute('data-theme', next)
      setTheme(next)
    }

    const doc = document as ViewTransitionDocument
    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!origin || reduce || typeof doc.startViewTransition !== 'function') {
      apply()
      return
    }

    doc
      .startViewTransition(apply)
      .ready.then(() => {
        const { x, y } = origin
        const end = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y),
        )
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
          {
            duration: 580,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {
        /* transition interrupted — theme already applied */
      })
  }, [])

  return { theme, toggle }
}
