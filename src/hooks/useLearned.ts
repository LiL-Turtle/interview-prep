import { useCallback, useState } from 'react'
import { readJSON, writeJSON } from '@/lib'

const KEY = 'interview-prep-learned-v1'

/** Set of learned question ids, persisted per-browser. */
export function useLearned() {
  const [learned, setLearned] = useState<Set<string>>(() => new Set(readJSON<string[]>(KEY, [])))

  const toggle = useCallback((id: string) => {
    setLearned((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      writeJSON(KEY, [...next])
      return next
    })
  }, [])

  const reset = useCallback(() => {
    setLearned(new Set())
    writeJSON(KEY, [])
  }, [])

  return { learned, toggle, reset }
}
