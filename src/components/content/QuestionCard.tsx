import { useState } from 'react'
import type { QA } from '@/data/questions'
import { DifficultyBadge } from '@/components/ui'
import { Answer } from './Answer'

interface QuestionCardProps {
  qa: QA
  /** category code shown in the eyebrow, e.g. JAVA */
  code: string
  /** 1-based number within the category */
  index: number
  subset: string[]
  learned: boolean
  onToggleLearned: () => void
}

export function QuestionCard({ qa, code, index, subset, learned, onToggleLearned }: QuestionCardProps) {
  const [open, setOpen] = useState(false)
  return (
    <article className={`card${open ? ' open' : ''}${learned ? ' learned' : ''}`}>
      <button type="button" className="q-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="q-meta">
          <DifficultyBadge d={qa.d} />
          <span className="qnum">
            {code} · {String(index).padStart(2, '0')}
          </span>
        </span>
        <span className="q-text" dangerouslySetInnerHTML={{ __html: qa.q }} />
        <span className="chev">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </span>
      </button>
      <label className="learn" title="Đánh dấu đã thuộc">
        <input type="checkbox" checked={learned} onChange={onToggleLearned} />
        <span>Thuộc</span>
      </label>
      <div className="answer">{open && <Answer html={qa.a} subset={subset} />}</div>
    </article>
  )
}
