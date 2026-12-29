import type { Category, Difficulty } from '@/data/questions'
import { useI18n } from '@/i18n'
import { QuestionCard } from './QuestionCard'

export interface VisibleItem {
  d: Difficulty
  /** question HTML, resolved to the active language */
  q: string
  /** answer HTML, resolved to the active language */
  a: string
  /** 1-based number within the category (original order) */
  index: number
}

interface CategorySectionProps {
  cat: Category
  /** display title, resolved to the active language */
  title: string
  items: VisibleItem[]
  subset: string[]
  learnedCount: number
  totalInCat: number
  isLearned: (id: string) => boolean
  onToggleLearned: (id: string) => void
}

export function CategorySection({
  cat,
  title,
  items,
  subset,
  learnedCount,
  totalInCat,
  isLearned,
  onToggleLearned,
}: CategorySectionProps) {
  const { t } = useI18n()
  return (
    <section className="cat" id={`cat-${cat.id}`}>
      <div className="cat-head">
        <span className="cat-code">{cat.code}</span>
        <h2 className="cat-title">{title}</h2>
        <span className="cat-prog">
          {learnedCount}/{totalInCat} {t.progLearned}
        </span>
      </div>
      <div className="cards">
        {items.map(({ d, q, a, index }) => {
          const id = `${cat.id}-${index - 1}`
          return (
            <QuestionCard
              key={id}
              d={d}
              q={q}
              a={a}
              code={cat.code}
              index={index}
              subset={subset}
              learned={isLearned(id)}
              onToggleLearned={() => onToggleLearned(id)}
            />
          )
        })}
      </div>
    </section>
  )
}
