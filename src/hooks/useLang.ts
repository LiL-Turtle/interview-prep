import { useCallback, useEffect, useState } from 'react'
import { readString, writeString } from '@/lib'
import type { Lang } from '@/i18n'

const KEY = 'interview-prep-lang'

/** Viewer's language choice, persisted in localStorage (default Vietnamese). */
export function useLang() {
  const [lang, setLang] = useState<Lang>(() => (readString(KEY) === 'en' ? 'en' : 'vi'))

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const toggle = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === 'vi' ? 'en' : 'vi'
      writeString(KEY, next)
      return next
    })
  }, [])

  return { lang, toggle, setLang }
}
