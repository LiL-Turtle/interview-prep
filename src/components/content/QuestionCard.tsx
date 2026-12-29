import { useState } from 'react'
import type { Difficulty } from '@/data/questions'
import { DifficultyBadge } from '@/components/ui'
import { useI18n } from '@/i18n'
import { Answer } from './Answer'

interface QuestionCardProps {
  d: Difficulty
  /** question HTML, already resolved to the active language */
  q: string
  /** answer HTML, already resolved to the active language */
  a: string
  /** category code shown in the eyebrow, e.g. JAVA */
  code: string
  /** 1-based number within the category */
  index: number
  subset: string[]
  learned: boolean
  onToggleLearned: () => void
}

export function QuestionCard({ d, q, a, code, index, subset, learned, onToggleLearned }: QuestionCardProps) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  return (
    <article className={`card${open ? ' open' : ''}${learned ? ' learned' : ''}`}>
      <button type="button" className="q-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="q-meta">
          <DifficultyBadge d={d} />
          <span className="qnum">
            {code} · {String(index).padStart(2, '0')}
          </span>
        </span>
        <span className="q-text" dangerouslySetInnerHTML={{ __html: q }} />
        <span className="chev">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </span>
      </button>
      <label className="learn" title={t.learnedTitle}>
        <input type="checkbox" checked={learned} onChange={onToggleLearned} />
        <span>{t.learned}</span>
      </label>
      <div className="answer">{open && <Answer html={a} subset={subset} />}</div>
    </article>
  )
}
